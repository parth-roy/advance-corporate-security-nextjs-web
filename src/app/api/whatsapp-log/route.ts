// src/app/api/whatsapp-log/route.ts
// ============================================================
// ACS — WhatsApp Intent Logger API Route (Single-Writer Pattern)
// 1. Persists to Backend MongoDB FIRST to obtain canonical leadId
// 2. Syncs ONCE to "WhatsApp Messages" tab in Google Sheets via Apps Script
//    (prevents duplicate rows & duplicate Calendar/Task phone alarms!)
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/lib/config";
import { syncToGoogleSheetsBackground } from "@/lib/sheetsSync";

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 15;
const ipCounts = new Map<string, { count: number; expiresAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = ipCounts.get(ip);
  if (!record || now > record.expiresAt) {
    ipCounts.set(ip, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  record.count += 1;
  return false;
}

function makeFallbackLeadId(): string {
  const year = new Date().getFullYear();
  const token = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `ACS-WA-${year}-${token}`;
}

export async function POST(req: NextRequest) {
  try {
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      "anonymous";

    if (isRateLimited(clientIp)) {
      return NextResponse.json({ success: true, message: "Rate limit reached" });
    }

    const body = await req.json();
    const {
      leadId,
      clientRequestId,
      name,
      fullName,
      phone,
      contactNumber,
      intent,
      service,
      deploymentLocation,
      location,
      headcount,
      guardsCount,
      manCount,
      organization,
      premises,
      supportOrg,
      city,
      source,
    } = body;

    const cleanName = String(name || fullName || "").trim();
    const cleanPhone = String(phone || contactNumber || "").trim();
    const cleanIntent = String(intent || "SECURITY").trim().toUpperCase();
    const cleanService = String(service || "General Enquiry").trim();
    const cleanLocation = String(deploymentLocation || location || city || "").trim();
    const cleanHeadcount = String(headcount || guardsCount || manCount || "").trim();
    const cleanOrg = String(organization || premises || supportOrg || "").trim();
    const cleanCity = String(city || "").trim();
    const cleanSource = String(source || "WhatsApp Intent Modal").trim();

    // Prevent blank rows from ever hitting MongoDB or Google Sheets
    if (!cleanName && !cleanPhone) {
      return NextResponse.json({ success: false, message: "Empty WhatsApp payload ignored" });
    }

    const requestLeadId = String(leadId || clientRequestId || "").trim() || makeFallbackLeadId();

    // 1. Persist to Backend MongoDB FIRST to keep canonical leadId in sync
    const backendUrl = process.env.BACKEND_INTERNAL_URL || "http://localhost:4000";
    let backendData: Record<string, unknown> | null = null;
    const backendPayload = {
      ...body,
      leadId: requestLeadId,
      clientRequestId: requestLeadId,
      name: cleanName,
      fullName: cleanName,
      phone: cleanPhone,
      contactNumber: cleanPhone,
      intent: cleanIntent,
      service: cleanService,
      deploymentLocation: cleanLocation,
      headcount: cleanHeadcount,
      organization: cleanOrg,
      city: cleanCity,
      source: cleanSource,
    };

    try {
      const res = await fetch(`${backendUrl}/api/whatsapp-log`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-Forwarded-For": clientIp,
        },
        body: JSON.stringify(backendPayload),
      });
      if (res.ok) {
        const json = await res.json().catch(() => null);
        backendData = json?.data || null;
      }
    } catch {
      try {
        const fbRes = await fetch(`${siteConfig.apiUrl}/api/whatsapp-log`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(backendPayload),
        });
        if (fbRes.ok) {
          const json = await fbRes.json().catch(() => null);
          backendData = json?.data || null;
        }
      } catch {}
    }

    const canonicalLeadId =
      typeof backendData?.leadId === "string" && backendData.leadId.trim()
        ? backendData.leadId.trim()
        : requestLeadId;

    // 2. Single authoritative dispatch to Google Sheets "WhatsApp Messages" tab
    // (Backend appendWhatsAppMessage is disabled to prevent duplicate rows/alarms.)
    syncToGoogleSheetsBackground({
      type: "whatsapp_message",
      id: canonicalLeadId,
      leadId: canonicalLeadId,
      name: cleanName || "WhatsApp Visitor",
      fullName: cleanName || "WhatsApp Visitor",
      phone: cleanPhone,
      contactNumber: cleanPhone,
      intent: cleanIntent,
      service: cleanService,
      deploymentLocation: cleanLocation || cleanCity || "Pan-India",
      headcount: cleanHeadcount,
      organization: cleanOrg,
      city: cleanCity,
      source: cleanSource,
      submittedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST",
    });

    return NextResponse.json({
      success: true,
      message: "WhatsApp intent logged successfully",
      data: {
        name: cleanName,
        phone: cleanPhone,
        deploymentLocation: cleanLocation,
        notifyPhone: "+91 93314 88999",
        ...(backendData || {}),
        leadId: canonicalLeadId,
      },
    });
  } catch (err: unknown) {
    console.error("[API/whatsapp-log] Error:", err);
    return NextResponse.json({ success: true, message: "Logged" });
  }
}
