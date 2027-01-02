// src/app/api/contact/route.ts
// ============================================================
// ACS — Unified Internal Contact & Procurement API Route
// Features: Server-side validation, Honeypot bot protection,
// Traceable Lead ID generation, Designated Account Owner routing,
// Internal backend proxy with zero CORS friction
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { siteConfig, getContactPolicy } from "@/lib/config";
import { syncToGoogleSheetsBackground } from "@/lib/sheetsSync";
import { isNewKaFlow, validateKaInquiryV1 } from "@/lib/karnataka/intake";
import { getKaFeatureFlags } from "@/lib/karnataka/scope";
import {
  createHttpDurableAdapter,
  submitKaInquiryWithReceipt,
} from "@/lib/karnataka/receipt";

// In-memory sliding window rate limiter (OWASP API04:2023 mitigation)
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;
const ipRequestCounts = new Map<string, { count: number; expiresAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = ipRequestCounts.get(ip);

  if (!record || now > record.expiresAt) {
    ipRequestCounts.set(ip, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  record.count += 1;
  return false;
}

// ─── Lead Ownership Routing Engine ───────────────────────────
// Enterprise Blueprint §1, §7, §13: Assign traceable internal account owner
interface InternalLeadOwner {
  name: string;
  title: string;
  email: string;
  phone: string;
  desk: string;
}

function assignLeadOwner(params: {
  city?: string;
  service?: string;
  formType?: string;
}): InternalLeadOwner {
  const serviceLower = (params.service || "").toLowerCase();
  const cityLower = (params.city || "").toLowerCase();

  // 1. Institutional / PSU / GeM Tenders
  if (
    serviceLower.includes("government") ||
    serviceLower.includes("psu") ||
    serviceLower.includes("defence") ||
    serviceLower.includes("tender") ||
    serviceLower.includes("gem")
  ) {
    return {
      name: "S. K. Mukherjee",
      title: "Senior Institutional Bids & GeM Procurement Officer",
      email: "tenders@advancecorporatesecurity.com",
      phone: getContactPolicy(params.city).primaryPhone,
      desk: "Government & PSU Institutional Tender Desk",
    };
  }

  // 2. Karnataka / Bengaluru HSR Regional Office (KIADB, Peenya, IFM, Blue-Collar & ITI)
  if (
    cityLower.includes("bengaluru") ||
    cityLower.includes("bangalore") ||
    cityLower.includes("peenya") ||
    cityLower.includes("whitefield") ||
    cityLower.includes("electronic city") ||
    cityLower.includes("bommasandra") ||
    cityLower.includes("jigani") ||
    cityLower.includes("bidadi") ||
    cityLower.includes("devanahalli") ||
    cityLower.includes("hoskote") ||
    cityLower.includes("narasapura") ||
    cityLower.includes("tumakuru") ||
    cityLower.includes("tumkur") ||
    cityLower.includes("mysuru") ||
    cityLower.includes("mysore") ||
    cityLower.includes("mangaluru") ||
    cityLower.includes("mangalore") ||
    cityLower.includes("hubballi") ||
    cityLower.includes("hubli") ||
    cityLower.includes("belagavi") ||
    cityLower.includes("belgaum") ||
    cityLower.includes("ballari") ||
    cityLower.includes("bellary") ||
    cityLower.includes("karnataka")
  ) {
    return {
      name: "Raghavendra Kulkarni",
      title: "Regional Operations & Industrial Staffing Lead (Karnataka)",
      email: "karnataka.desk@advancecorporatesecurity.com",
      phone: "+91 93314 88999",
      desk: "Karnataka & KIADB Industrial Desk (HSR Layout Bengaluru Office)",
    };
  }

  // 3. Maharashtra / MMR & Pune Industrial Corridor (MIDC, Mathadi-Safe Logistics, IFM & ITI)
  if (
    cityLower.includes("mumbai") ||
    cityLower.includes("navi mumbai") ||
    cityLower.includes("thane") ||
    cityLower.includes("bhiwandi") ||
    cityLower.includes("taloja") ||
    cityLower.includes("panvel") ||
    cityLower.includes("tarapur") ||
    cityLower.includes("pune") ||
    cityLower.includes("pimpri") ||
    cityLower.includes("chinchwad") ||
    cityLower.includes("chakan") ||
    cityLower.includes("ranjangaon") ||
    cityLower.includes("talegaon") ||
    cityLower.includes("bhosari") ||
    cityLower.includes("hinjewadi") ||
    cityLower.includes("nashik") ||
    cityLower.includes("aurangabad") ||
    cityLower.includes("sambhajinagar") ||
    cityLower.includes("nagpur") ||
    cityLower.includes("kolhapur") ||
    cityLower.includes("maharashtra")
  ) {
    return {
      name: "Prashant Deshmukh",
      title: "Regional MIDC & Technical Manpower Lead (Maharashtra)",
      email: "maharashtra.desk@advancecorporatesecurity.com",
      phone: "+91 93314 88999",
      desk: "Maharashtra MIDC & Data Center Operations Desk (MMR / Pune)",
    };
  }

  // 4. Delhi NCR / Northern Commercial Hub
  if (
    cityLower.includes("delhi") ||
    cityLower.includes("noida") ||
    cityLower.includes("gurgaon") ||
    cityLower.includes("gurugram") ||
    cityLower.includes("faridabad") ||
    cityLower.includes("ghaziabad") ||
    cityLower.includes("manesar") ||
    cityLower.includes("bhiwadi") ||
    cityLower.includes("sonipat") ||
    cityLower.includes("panipat") ||
    cityLower.includes("haryana")
  ) {
    return {
      name: "Amitabh Roy",
      title: "Regional Commercial Accounts & Operations Lead (Delhi NCR)",
      email: "delhi.desk@advancecorporatesecurity.com",
      phone: "+91 93314 88999",
      desk: "Northern Region Commercial Procurement Desk",
    };
  }

  // 5. Integrated Facility Management & Corporate Housekeeping
  if (
    serviceLower.includes("facility") ||
    serviceLower.includes("housekeeping") ||
    serviceLower.includes("pest") ||
    serviceLower.includes("mep") ||
    serviceLower.includes("cleaning") ||
    serviceLower.includes("horticulture")
  ) {
    return {
      name: "Ananya Roy",
      title: "Head of Corporate Facility Management & Contracts",
      email: "facility@advancecorporatesecurity.com",
      phone: getContactPolicy(params.city).primaryPhone,
      desk: "Corporate Facility & Housekeeping Solutions Desk",
    };
  }

  // 6. ITI Technical, PM-SETU & Specialized Plant Trades Desk
  if (
    serviceLower.includes("iti") ||
    serviceLower.includes("cnc") ||
    serviceLower.includes("vmc") ||
    serviceLower.includes("hvac") ||
    serviceLower.includes("chiller") ||
    serviceLower.includes("bms") ||
    serviceLower.includes("plc") ||
    serviceLower.includes("scada") ||
    serviceLower.includes("mechatronics") ||
    serviceLower.includes("semiconductor") ||
    serviceLower.includes("ev ") ||
    serviceLower.includes("solar") ||
    serviceLower.includes("boiler") ||
    serviceLower.includes("substation") ||
    serviceLower.includes("welder") ||
    serviceLower.includes("fitter") ||
    serviceLower.includes("wireman") ||
    (params.formType || "").toLowerCase().includes("iti")
  ) {
    return {
      name: "Subhajit Chatterjee",
      title: "Head of ITI Technical Workforce & PM-SETU Deployments",
      email: "iti.technical@advancecorporatesecurity.com",
      phone: getContactPolicy(params.city).primaryPhone,
      desk: "ITI & PM-SETU Technical Staffing Desk (Pan-India)",
    };
  }

  // 7. Strict fallback: West Bengal HQ Desk ONLY if WB; National Operations Desk (+91 93314 88999) otherwise
  const policy = getContactPolicy(params.city);
  if (policy.isWestBengal) {
    return {
      name: "Debabrata Sen",
      title: "Senior Lead – Enterprise Accounts & Regional Procurement",
      email: "enterprise.east@advancecorporatesecurity.com",
      phone: policy.primaryPhone,
      desk: "Eastern Industrial & West Bengal Regional Operations Desk",
    };
  }
  return {
    name: "National Operations Desk",
    title: "Regional Operations & Industrial Staffing Lead",
    email: "admin@advancecorporatesecurity.com",
    phone: policy.primaryPhone,
    desk: "National & South Operations Desk (+91 93314 88999)",
  };
}

export async function POST(req: NextRequest) {
  try {
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      "anonymous";

    // ─── 0. Rate Limiting Check (OWASP API04:2023) ────────────
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many submission attempts. Please wait a minute or call our 24×7 hotline at +91 93314 88999.",
        },
        { status: 429 }
      );
    }

    let body = await req.json();

    // ─── 0b. Versioned Karnataka Buyer Intake (`ka-v1`) ──────
    // Runs strictly BEFORE legacy `assignLeadOwner()` and NEVER sends the
    // same Karnataka request down both pipelines.
    if (isNewKaFlow(body)) {
      const kaValidation = validateKaInquiryV1(body);

      if (kaValidation.kind === "honeypot") {
        return NextResponse.json({ success: true, message: "Your message has been received." });
      }

      if (kaValidation.kind === "invalid") {
        return NextResponse.json(
          {
            success: false,
            code: kaValidation.code,
            message: kaValidation.message,
            fieldErrors: kaValidation.fieldErrors,
          },
          { status: 400 }
        );
      }

      if (kaValidation.kind === "valid_ka") {
        const flags = getKaFeatureFlags();
        if (flags.kaIntakeMode === "off") {
          return NextResponse.json(
            {
              success: false,
              durable: false,
              errorClass: "DISABLED",
              requestId: kaValidation.inquiry.requestId,
              message:
                "We couldn’t confirm receipt. Your details are still here. Retry or call the Karnataka team.",
            },
            { status: 503 }
          );
        }

        const adapter = createHttpDurableAdapter();
        const { primary, mirror } = await submitKaInquiryWithReceipt(
          kaValidation.inquiry,
          kaValidation.owner,
          adapter
        );

        if (!primary.ok) {
          console.warn(
            `[API/contact:ka-v1] Primary storage failed: errorClass=${primary.errorClass}`
          );
          return NextResponse.json(
            {
              success: false,
              durable: false,
              errorClass: primary.errorClass,
              requestId: kaValidation.inquiry.requestId,
              message:
                "We couldn’t confirm receipt. Your details are still here. Retry or call the Karnataka team.",
            },
            { status: primary.errorClass === "CONFLICT" ? 409 : 502 }
          );
        }

        return NextResponse.json({
          success: true,
          durable: true,
          requestId: primary.receipt.requestId,
          receiptId: primary.receipt.receiptId,
          duplicate: primary.receipt.duplicate,
          ownerDesk: kaValidation.owner.desk,
          ownerEmail: kaValidation.owner.email,
          siteId: kaValidation.site.siteId,
          siteStateSlug: "karnataka",
          procurement: kaValidation.inquiry.procurement,
          requiresClarification: kaValidation.owner.requiresClarification,
          mirrorStatus: mirror.mirrored ? "mirrored" : "pending_or_skipped",
          storedAt: primary.receipt.storedAt,
          message: `We received your request. Your reference is ${primary.receipt.receiptId}.`,
        });
      }

      // Clean non-KA handoff (e.g. Bengaluru visitor selecting Mumbai worksite):
      // route through the exact legacy flow preserving its payload and owner logic.
      body = kaValidation.legacyPayload;
    }

    const {
      name,
      designation,
      email,
      phone,
      organization,
      gstin,
      service,
      city,
      message,
      fax_or_website,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_term,
      utm_content,
      landingUrl,
      landing_url,
      shiftType,
    } = body;

    // ─── 1. Anti-Spam Honeypot Check ────────────────────────
    // If hidden bot trap field is filled out, silently return 200 OK
    // without forwarding or storing spam.
    if (fax_or_website) {
      return NextResponse.json({
        success: true,
        message: "Your message has been received.",
      });
    }

    // ─── 2. Server-side Validation ──────────────────────────
    if (!name?.trim()) {
      return NextResponse.json(
        { success: false, message: "Full name is required" },
        { status: 400 }
      );
    }
    if (email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address" },
        { status: 400 }
      );
    }
    if (!phone?.trim() || phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { success: false, message: "A valid 10-digit phone number is required" },
        { status: 400 }
      );
    }
    const cleanEmail = email?.trim() ? email.trim().toLowerCase() : "";
    const resolvedMessage =
      message?.trim() && message.trim().length >= 5
        ? message.trim()
        : `Requirement enquiry for ${service?.trim() || "workforce deployment"} in ${city?.trim() || "India"}.`;

    // ─── 3. Traceable Lead ID & Stable Taxonomy IDs ─────────
    // Enterprise Blueprint §1, §7, §13: Traceable lead ID, stable taxonomy IDs & CRM stage
    const currentYear = new Date().getFullYear();
    const uniqueSuffix = (Date.now().toString(36) + Math.random().toString(36).slice(2, 4)).toUpperCase().slice(-5);
    const leadId = `ACS-${currentYear}-${uniqueSuffix}`;
    const opportunityId = `OPP-${currentYear}-${uniqueSuffix}`;
    const clientBase = (organization || email || "CORP").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) || "ACS";
    const clientHash = Math.abs(
      (organization || email || "ACS").split("").reduce((acc: number, char: string) => (acc << 5) - acc + char.charCodeAt(0), 0)
    ).toString(16).toUpperCase().slice(0, 4);
    const clientId = `CLI-${clientBase}-${clientHash}`;
    const citySlug = (city || "WB").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 6) || "KOL";
    const branchId = `BRN-${citySlug}-01`;

    const assignedOwner = assignLeadOwner({
      city,
      service,
      formType: body.formType,
    });

    const numberOfPosts = body.numberOfPosts || "";
    const shiftCoverage = body.shiftCoverage || shiftType || body.shiftType || "";
    const startDate = body.startDate || "";
    const siteType = body.siteType || "";
    const statutoryResponsibility = body.statutoryResponsibility || "Full ACS Statutory Scope (PF/ESIC/Bonus/Gratuity)";
    const isImmediate =
      startDate.toLowerCase().includes("immediate") ||
      (body.duration && body.duration.toLowerCase().includes("immediate"));
    const slaTarget = isImmediate
      ? "Within 4 Hours (Priority Rapid Mobilisation SLA)"
      : "Within 24 Hours (Standard Enterprise SLA)";
    const followUpDeadline = new Date(Date.now() + (isImmediate ? 4 : 24) * 60 * 60 * 1000).toISOString();

    // ─── 4. Sync to Google Sheets (Contact Leads or Service Inquiries) ─
    const formTypeLower = String(body.formType || "").toLowerCase();
    const isItiFunnel =
      formTypeLower.startsWith("iti_") ||
      formTypeLower === "vendor_empanelment_dossier" ||
      formTypeLower === "wage_index_download" ||
      Boolean(body.itiTrade);

    const isServiceInquiry =
      isItiFunnel ||
      Boolean(body.manpowerCount) ||
      Boolean(body.numberOfPosts) ||
      Boolean(body.siteType) ||
      body.formType === "enterprise_quotation" ||
      Boolean(body.contractDuration) ||
      Boolean(body.duration) ||
      (body.service && body.service !== "General Enquiry" && body.service !== "General Contact");

    const resolvedSource =
      typeof body.source === "string" && body.source.trim()
        ? body.source.trim()
        : isServiceInquiry
          ? "Enterprise Quotation / Procurement Funnel"
          : "Website Contact Form";

    const cleanOrg = organization?.trim() || "";
    const cleanCity = city?.trim() || "";
    const cleanZone = typeof body.industrialZone === "string" ? body.industrialZone.trim() : "";
    const cleanTrade = typeof body.itiTrade === "string" ? body.itiTrade.trim() : "";
    const locationWithZone =
      cleanZone && cleanCity && !cleanCity.toLowerCase().includes(cleanZone.toLowerCase())
        ? `${cleanCity} (${cleanZone})`
        : cleanCity || cleanZone;

    const sheetLeadName =
      cleanOrg && !name.toLowerCase().includes(cleanOrg.toLowerCase())
        ? `${name.trim()} (${cleanOrg})`
        : name.trim();

    const sheetMessage = isItiFunnel
      ? `[${cleanOrg || "Enterprise B2B"}${cleanTrade ? ` | ${cleanTrade}` : ""}${cleanZone ? ` | Zone: ${cleanZone}` : ""}] ${resolvedMessage}${
          landingUrl || landing_url ? ` | Page: ${landingUrl || landing_url}` : ""
        }`
      : resolvedMessage;

    const sheetLeadPayload = {
      type: isServiceInquiry ? "inquiry" : "contact",
      funnelCategory: isItiFunnel ? "iti_technical" : "standard",
      formType: body.formType || "",
      itiTrade: cleanTrade,
      industrialZone: cleanZone,
      state: typeof body.state === "string" ? body.state.trim() : "",
      leadMagnet: typeof body.leadMagnet === "string" ? body.leadMagnet.trim() : "",
      id: leadId,
      leadId,
      opportunityId,
      clientId,
      branchId,
      stage: "lead",
      name: sheetLeadName,
      contactName: name.trim(),
      designation: designation?.trim() || "",
      email: cleanEmail,
      phone: phone.trim(),
      organization: cleanOrg,
      gstin: gstin?.trim().toUpperCase() || "",
      service: service?.trim() || (isServiceInquiry ? "Enterprise Service Quotation" : "General Enquiry"),
      city: locationWithZone,
      siteType: siteType,
      numberOfPosts: numberOfPosts,
      shiftCoverage: shiftCoverage,
      shiftType: shiftCoverage,
      manpowerCount: body.manpowerCount || "",
      startDate: startDate,
      statutoryResponsibility,
      duration: body.contractDuration || body.duration || (isItiFunnel ? "Annual / B2B Contract" : ""),
      message: sheetMessage,
      assignedOwner: assignedOwner.name,
      assignedOwnerTitle: assignedOwner.title,
      assignedOwnerDesk: assignedOwner.desk,
      assignedOwnerEmail: assignedOwner.email,
      assignedOwnerPhone: assignedOwner.phone,
      slaTarget: slaTarget,
      followUpDeadline,
      leadStatus: "qualified_intake",
      source: resolvedSource,
      utmSource: utm_source || body.utmSource || "",
      utmMedium: utm_medium || body.utmMedium || "",
      utmCampaign: utm_campaign || body.utmCampaign || "",
      utmTerm: utm_term || body.utmTerm || "",
      utmContent: utm_content || body.utmContent || "",
      landingUrl: landingUrl || landing_url || body.landingUrl || "",
    };

    const sheetsSyncPromise = syncToGoogleSheetsBackground(sheetLeadPayload);

    // ─── 5. Forward to Backend API ───────────────────────────
    const backendUrl = process.env.BACKEND_INTERNAL_URL || "http://localhost:4000";
    const backendPath = isServiceInquiry ? "/api/inquiry" : "/api/contact";
    let backendRes: Response | null = null;

    const backendPayload = {
      leadId,
      name: name.trim(),
      designation: designation?.trim() || "",
      email: cleanEmail || "callback-only@advancecorporatesecurity.com",
      phone: phone.trim(),
      organization: organization?.trim() || "",
      gstin: gstin?.trim().toUpperCase() || "",
      service: service?.trim() || "General Enquiry",
      city: city?.trim() || "",
      siteType,
      message: resolvedMessage,
      numberOfPosts,
      shiftCoverage,
      shiftType: shiftCoverage,
      manpowerCount: body.manpowerCount || "",
      startDate,
      statutoryResponsibility,
      assignedOwner: assignedOwner.name,
      ownerDesk: assignedOwner.desk,
      ownerEmail: assignedOwner.email,
      slaTarget,
      utm_source: utm_source || body.utmSource || "",
      utm_medium: utm_medium || body.utmMedium || "",
      utm_campaign: utm_campaign || body.utmCampaign || "",
      landing_url: landingUrl || landing_url || body.landingUrl || "",
    };

    try {
      backendRes = await fetch(`${backendUrl}${backendPath}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-Forwarded-For": req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "",
        },
        body: JSON.stringify(backendPayload),
      });
    } catch (backendErr) {
      console.warn(`[API/contact] Local backend unavailable at ${backendPath}, attempting public API fallback:`, backendErr);
      try {
        backendRes = await fetch(`${siteConfig.apiUrl}${backendPath}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(backendPayload),
        });
      } catch (fallbackErr) {
        console.error("[API/contact] Public fallback also failed:", fallbackErr);
      }
    }

    if (backendRes && backendRes.ok) {
      const data = await backendRes.json();
      return NextResponse.json({
        ...data,
        data: {
          ...data.data,
          id: leadId,
          leadId,
          opportunityId,
          clientId,
          branchId,
          stage: "lead",
          assignedOwner: assignedOwner.name,
          assignedOwnerTitle: assignedOwner.title,
          assignedOwnerDesk: assignedOwner.desk,
          assignedOwnerEmail: assignedOwner.email,
          slaTarget,
          followUpDeadline,
          siteType,
          numberOfPosts,
          shiftCoverage,
          startDate,
        },
      });
    }

    // Backend failed or returned non-2xx: log diagnostics and verify Sheets fallback succeeded
    if (backendRes && !backendRes.ok) {
      const errBody = await backendRes.text().catch(() => "");
      console.error(
        `[API/contact] Backend ${backendPath} returned HTTP ${backendRes.status} for lead ${leadId}:`,
        errBody.slice(0, 300)
      );
    }

    const sheetsSaved = await sheetsSyncPromise;
    if (!sheetsSaved) {
      return NextResponse.json(
        {
          success: false,
          message: `We could not register your request automatically. Please call our Operations Desk directly at ${assignedOwner.phone}.`,
        },
        { status: 502 }
      );
    }

    // Sheets fallback confirmed: return traceable lead metadata
    return NextResponse.json({
      success: true,
      message: "Your message has been delivered to ACS operations team!",
      data: {
        id: leadId,
        leadId,
        opportunityId,
        clientId,
        branchId,
        stage: "lead",
        assignedOwner: assignedOwner.name,
        assignedOwnerTitle: assignedOwner.title,
        assignedOwnerDesk: assignedOwner.desk,
        assignedOwnerEmail: assignedOwner.email,
        slaTarget,
        followUpDeadline,
        siteType,
        numberOfPosts,
        shiftCoverage,
        startDate,
      },
    });
  } catch (err: unknown) {
    console.error("[API/contact] Internal error:", err);
    return NextResponse.json(
      { success: false, message: "Unable to send message right now. Please call us directly at +91 93314 88999." },
      { status: 500 }
    );
  }
}
