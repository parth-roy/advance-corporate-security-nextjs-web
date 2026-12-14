// src/lib/sheetsSync.ts
// ============================================================
// ACS Next.js — Unified Google Sheets Webhook Dispatcher
// Syncs to ACS-leads Spreadsheet Tabs:
//   1. "Contact Leads" (General contact queries)
//   2. "Service Inquiries" (Client quotation & booking requests)
//   3. "Posted Jobs" (Jobs posted via /post-job)
//   4. "job applications" (Candidate applications from /careers)
// ============================================================

export const DEFAULT_SHEETS_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbwqvCAdwMy-eJDymjoJJh1nLyzueTY5g-CxLNddBFUAA073FXji5BLqGoXdMkhzR2Vi-Q/exec";

export function getGoogleSheetsWebhookUrl(): string {
  const url =
    process.env.GOOGLE_SHEETS_WEBHOOK_URL ||
    process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL;

  if (url && !url.includes("YOUR_APPS_SCRIPT_DEPLOYMENT_ID")) {
    return url.trim();
  }

  // Fallback: Check local .env files if not yet loaded in process.env
  try {
    const fs = require("fs");
    const path = require("path");
    const envPaths = [
      path.resolve(process.cwd(), ".env.local"),
      path.resolve(process.cwd(), ".env"),
      path.resolve(process.cwd(), "advance-corporate-security-nextjs-web/.env.local"),
      path.resolve(process.cwd(), "../advance-corporate-security-nodejs-backend/.env"),
    ];
    for (const p of envPaths) {
      if (fs.existsSync(/*turbopackIgnore: true*/ p)) {
        const raw = fs.readFileSync(/*turbopackIgnore: true*/ p, "utf-8");
        const match = raw.match(/GOOGLE_SHEETS_WEBHOOK_URL\s*=\s*["']?([^"'\r\n]+)/);
        if (match && match[1] && !match[1].includes("YOUR_APPS_SCRIPT_DEPLOYMENT_ID")) {
          return match[1].trim();
        }
      }
    }
  } catch {}

  return DEFAULT_SHEETS_WEBHOOK_URL;
}

/**
 * Dispatches payload to Google Sheets webhook in background (non-blocking when unawaited,
 * or awaitable to verify fallback delivery when backend persistence fails).
 * Uses child_process curl for reliable 302 redirect following on servers,
 * with graceful fallback to fetch.
 */
export async function syncToGoogleSheetsBackground(payload: Record<string, unknown>): Promise<boolean> {
  const webhookUrl = getGoogleSheetsWebhookUrl();
  if (!webhookUrl) return false;

  const dataToSend = {
    ...payload,
    submittedAt:
      (typeof payload.submittedAt === "string" && payload.submittedAt) ||
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST",
  };

  const jsonStr = JSON.stringify(dataToSend);

  // 1. Try background curl (ideal for Node servers as it follows Google 302 redirects natively)
  try {
    const { execFile } = await import("child_process");
    return await new Promise<boolean>((resolve) => {
      execFile("curl", ["-s", "-L", "-d", jsonStr, webhookUrl], { timeout: 8000 }, (err, stdout) => {
        if (err) {
          console.warn(`[GoogleSheets] Background curl notice (${payload.type}):`, err.message);
          resolve(false);
        } else {
          console.log(`[GoogleSheets] ✅ Sheet sync success (${payload.type}):`, stdout.slice(0, 120));
          resolve(true);
        }
      });
    });
  } catch {
    // 2. Fallback to fetch
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: jsonStr,
      });
      return res.ok;
    } catch (fetchErr) {
      console.warn(`[GoogleSheets] Fallback fetch notice (${payload.type}):`, (fetchErr as Error)?.message);
      return false;
    }
  }
}
