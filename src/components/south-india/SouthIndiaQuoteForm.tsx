"use client";

import { useState } from "react";
import { ShieldCheck, CheckCircle2, Send, Download } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { GLOBAL_WHATSAPP_DIGITS } from "@/lib/contactPolicy";

interface SouthIndiaQuoteFormProps {
  hubName: string;
  defaultService?: string;
  corridorLabel?: string;
  phone?: string;
  rateCardPdfUrl?: string;
  rateCardPdfName?: string;
  rateCardRegionLabel?: string;
  variant?: "hero" | "sidebar";
}

export default function SouthIndiaQuoteForm({
  hubName,
  defaultService = "Blue-Collar Manpower / Warehouse Loaders",
  corridorLabel,
  phone = "+91 93314 88999",
  rateCardPdfUrl = "/downloads/ACS-2026-Karnataka-Rate-Card.pdf",
  rateCardPdfName = "ACS-2026-Karnataka-Rate-Card.pdf",
  rateCardRegionLabel = "South India",
  variant = "hero",
}: SouthIndiaQuoteFormProps) {
  const [company, setCompany] = useState("");
  const [headcount, setHeadcount] = useState("20–50 Workers (Multi-Shift Deployment)");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<{ leadId: string; owner: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const cleanDigits = mobile.replace(/\D/g, "");
    if (!company.trim()) {
      setError("Please enter your Company / Plant Name.");
      return;
    }
    if (cleanDigits.length < 10) {
      setError("Please enter a valid 10-digit Phone / WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: company.trim(),
          organization: company.trim(),
          company: company.trim(),
          phone: mobile.trim(),
          email: email.trim() || undefined,
          city: hubName,
          service: defaultService,
          manpowerCount: headcount,
          numberOfPosts: headcount,
          formType: "enterprise_quotation",
          source: "South India pSEO Instant Quote",
          landingUrl: typeof window !== "undefined" ? window.location.href : "",
          message: `Instant B2B Quote (${hubName}): ${headcount} — ${defaultService}${corridorLabel ? ` (${corridorLabel})` : ""}.`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setError(data.message || `Submission failed. Please call ${phone}.`);
        return;
      }

      const leadId = data?.data?.leadId || "ACS-SI-REQ";
      trackEvent("b2b_quote_submit", {
        category: "b2b_conversion",
        leadId,
        city: hubName,
        service: defaultService,
        numberOfPosts: headcount,
        source: `south_india_instant_quote_${variant}`,
      });

      setSubmitted({
        leadId,
        owner: data?.data?.assignedOwner || "South India Ops Desk",
      });
    } catch {
      setError(`Network issue. Call or WhatsApp ${phone} directly.`);
    } finally {
      setSubmitting(false);
    }
  };

  const waHref = `https://wa.me/${GLOBAL_WHATSAPP_DIGITS}?text=${encodeURIComponent(
    `Hello ACS ${hubName} Desk${submitted ? ` [Ref: ${submitted.leadId}]` : ""}, I need an instant quotation.\nCompany: ${company || "—"}\nService: ${defaultService}\nHeadcount: ${headcount}\nPhone: ${mobile || "—"}`
  )}`;

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-6 text-slate-900 shadow-2xl border border-emerald-200 space-y-3.5">
        <div className="flex items-center gap-2 text-emerald-700 font-bold text-base">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Commercial Quote &amp; Rate Card Unlocked</span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Request <strong>{submitted.leadId}</strong> logged to MongoDB &amp; assigned to{" "}
          <strong>{submitted.owner}</strong>. Our South India desk responds within 2 business hours.
        </p>
        <div className="space-y-2">
          <a
            href={rateCardPdfUrl}
            download={rateCardPdfName}
            onClick={() =>
              trackEvent("rate_card_download", {
                category: "b2b_lead_magnet",
                label: rateCardPdfName,
                city: hubName,
                source: "instant_quote_unlocked",
              })
            }
            className="w-full py-2.5 px-4 rounded-xl bg-navy hover:bg-navy-light text-white font-bold text-xs flex items-center justify-center gap-2 transition"
          >
            <Download className="w-4 h-4 text-gold" />
            Download 2026 {rateCardRegionLabel} Rate Card (PDF)
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("b2b_whatsapp_click", {
                category: "b2b_conversion",
                leadId: submitted.leadId,
                city: hubName,
                service: defaultService,
                source: "instant_quote_unlocked_wa",
              })
            }
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition"
          >
            💬 Send Instant WhatsApp Alert ({phone})
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-5 sm:p-6 text-slate-900 shadow-2xl border border-slate-200"
      aria-label={`Instant B2B quote for ${defaultService} in ${hubName}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-800 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
          <ShieldCheck className="w-3.5 h-3.5 text-sky-600" /> Instant B2B Quote
        </span>
        <span className="text-[11px] font-semibold text-emerald-700">2-Hr Desk Response</span>
      </div>

      <h2 className="text-navy font-roboto font-extrabold text-lg leading-snug mb-1">
        Request {hubName} Proposal
      </h2>
      <p className="text-xs text-slate-500 mb-3.5">
        Pre-scoped for <strong>{defaultService}</strong>
        {corridorLabel ? ` (${corridorLabel})` : ""}
      </p>

      {error && (
        <div className="mb-3 p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="space-y-2.5">
        <div>
          <label htmlFor={`si-company-${variant}`} className="block text-[11px] font-bold text-slate-700 mb-1">
            Company / Plant Name <span className="text-red-500">*</span>
          </label>
          <input
            id={`si-company-${variant}`}
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. ABC Logistics / Manufacturing Pvt Ltd"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky/40 text-navy"
          />
        </div>

        <div>
          <label htmlFor={`si-headcount-${variant}`} className="block text-[11px] font-bold text-slate-700 mb-1">
            Required Headcount <span className="text-red-500">*</span>
          </label>
          <select
            id={`si-headcount-${variant}`}
            value={headcount}
            onChange={(e) => setHeadcount(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky/40 text-navy font-medium"
          >
            <option value="5–20 Workers (Plant / Utility Batch)">5 – 20 Workers (Plant / Utility Batch)</option>
            <option value="20–50 Workers (Multi-Shift Deployment)">20 – 50 Workers (Multi-Shift Deployment)</option>
            <option value="50–100 Workers (Full Factory / Park)">50 – 100 Workers (Full Factory / Park)</option>
            <option value="100+ Enterprise / IFM Scale">100+ Enterprise / IFM Scale</option>
          </select>
        </div>

        <div>
          <label htmlFor={`si-phone-${variant}`} className="block text-[11px] font-bold text-slate-700 mb-1">
            Phone / WhatsApp <span className="text-red-500">*</span>
          </label>
          <input
            id={`si-phone-${variant}`}
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky/40 text-navy"
          />
        </div>

        <div>
          <label htmlFor={`si-email-${variant}`} className="block text-[11px] font-bold text-slate-700 mb-1">
            Work Email <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <input
            id={`si-email-${variant}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="hr.admin@company.com"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky/40 text-navy"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-4 w-full py-3 px-4 rounded-xl bg-navy hover:bg-navy-light text-white font-roboto font-bold text-sm flex items-center justify-center gap-2 shadow-md transition disabled:opacity-60 cursor-pointer"
      >
        <Send className="w-4 h-4 text-gold" />
        <span>{submitting ? "Submitting Request..." : "Get Quote + 2026 Rate Card (PDF)"}</span>
      </button>

      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-bold">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("b2b_whatsapp_click", {
              category: "b2b_conversion",
              city: hubName,
              service: defaultService,
              source: `south_india_instant_quote_wa_${variant}`,
            })
          }
          className="text-emerald-700 hover:underline"
        >
          💬 WhatsApp {phone}
        </a>
        <a
          href={`tel:${phone.replace(/[^+\d]/g, "")}`}
          onClick={() =>
            trackEvent("phone_click", {
              category: "b2b_conversion",
              city: hubName,
              source: `south_india_instant_quote_call_${variant}`,
            })
          }
          className="text-navy hover:underline"
        >
          📞 Call Now
        </a>
      </div>
    </form>
  );
}
