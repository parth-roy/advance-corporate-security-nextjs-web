"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

interface SouthIndiaQuoteFormProps {
  hubName: string;
  defaultService?: string;
  phone?: string;
}

export default function SouthIndiaQuoteForm({
  hubName,
  defaultService = "Blue-Collar Manpower / Warehouse Loaders",
  phone = "+91 93314 88999",
}: SouthIndiaQuoteFormProps) {
  const [company, setCompany] = useState("");
  const [mobile, setMobile] = useState("");
  const [headcount, setHeadcount] = useState("");
  const [service, setService] = useState(defaultService);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const waDigits = phone.replace(/\D/g, "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || mobile.replace(/\D/g, "").length < 10) return;
    setSubmitting(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: company.trim(),
          company: company.trim(),
          phone: mobile.trim(),
          city: hubName,
          service,
          numberOfPosts: headcount || "Not specified",
          message: `30-second callback request from ${hubName}. Role/Scope: ${service}. Headcount: ${headcount || "TBD"}.`,
          source: "south_india_sticky_quote",
        }),
      }).catch(() => null);

      trackEvent("b2b_quote_submit", {
        category: "b2b_conversion",
        city: hubName,
        service,
        numberOfPosts: headcount || "TBD",
        source: "south_india_sticky_form",
      });
      setDone(true);
    } finally {
      setSubmitting(false);
    }
  };

  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Hello ACS ${hubName} Desk, I need a B2B quotation.\nCompany: ${company || "—"}\nService: ${service}\nHeadcount: ${headcount || "—"}`
  )}`;

  return (
    <div className="lg:sticky lg:top-24 rounded-2xl border border-sky-200 bg-white p-5 shadow-md space-y-4">
      <div>
        <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 mb-1.5">
          30-Second B2B Callback
        </span>
        <h3 className="font-roboto font-black text-navy text-lg leading-snug">
          Get a 24-Hr Quote in {hubName}
        </h3>
        <p className="text-xs text-slate-600 mt-1">
          Share headcount &amp; location. Our regional ops lead responds with a compliant cost sheet.
        </p>
      </div>

      {done ? (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2.5 text-xs text-slate-700">
          <div className="font-black text-emerald-800 text-sm">
            ✓ Request Sent to {hubName} Desk
          </div>
          <p>We&apos;ll call you shortly. Need faster dispatch? Ping us directly on WhatsApp:</p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("b2b_whatsapp_click", {
                category: "b2b_conversion",
                city: hubName,
                service,
                source: "south_india_post_submit_wa",
              })
            }
            className="inline-flex w-full justify-center rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 transition-colors"
          >
            WhatsApp {phone} →
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2.5">
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company / Plant Name *"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm outline-none focus:border-sky"
          />
          <input
            type="text"
            value={headcount}
            onChange={(e) => setHeadcount(e.target.value)}
            placeholder="Headcount Needed (e.g. 40 loaders)"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm outline-none focus:border-sky"
          />
          <input
            type="text"
            value={service}
            onChange={(e) => setService(e.target.value)}
            placeholder="Service / Trade Needed"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm outline-none focus:border-sky"
          />
          <input
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Work Phone / WhatsApp *"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm outline-none focus:border-sky"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full btn-primary justify-center py-2.5 text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Request 24-Hr Quote →"}
          </button>
        </form>
      )}

      <div className="pt-3 border-t border-slate-100 space-y-2">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("b2b_whatsapp_click", {
              category: "b2b_conversion",
              city: hubName,
              service,
              source: "south_india_sticky_wa_btn",
            })
          }
          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-3 transition-colors"
        >
          💬 WhatsApp Ops Desk: {phone}
        </a>
        <a
          href={`tel:${phone.replace(/[^+\d]/g, "")}`}
          onClick={() =>
            trackEvent("phone_click", {
              category: "b2b_conversion",
              city: hubName,
              source: "south_india_sticky_call",
            })
          }
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 text-navy hover:bg-slate-50 font-bold text-xs py-2 px-3 transition-colors"
        >
          📞 Direct Call: {phone}
        </a>
      </div>
    </div>
  );
}
