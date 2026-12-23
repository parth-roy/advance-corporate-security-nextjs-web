"use client";

import React, { useState } from "react";
import { PhoneCall, MessageSquare, CheckCircle2, Send, Sparkles } from "lucide-react";
import { useCity } from "@/context/CityContext";
import { getRegionalPhone, isKarnatakaRegion } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

interface QuickCallbackStripProps {
  defaultService?: string;
  defaultCity?: string;
  defaultState?: string;
  rateFloorBadge?: string;
  heading?: string;
  subheading?: string;
  className?: string;
  variant?: "light" | "dark";
}

export default function QuickCallbackStrip({
  defaultService = "Blue-Collar Manpower / IFM / Security",
  defaultCity,
  defaultState,
  rateFloorBadge,
  heading,
  subheading,
  className = "",
  variant = "light",
}: QuickCallbackStripProps) {
  const { currentCity, regionConfig } = useCity();
  const activeCity = defaultCity || currentCity.name;
  const activeState = defaultState || currentCity.state;
  const isKA = isKarnatakaRegion(activeState) || isKarnatakaRegion(activeCity);
  const regionalPhone = isKA ? getRegionalPhone("karnataka") : regionConfig.primaryPhone;
  const waDigits = regionalPhone.replace(/\D/g, "");
  const telHref = `tel:${regionalPhone.replace(/[^+\d]/g, "")}`;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [requirement, setRequirement] = useState(
    defaultService !== "Blue-Collar Manpower / IFM / Security"
      ? `${defaultService} (10–25 Staff)`
      : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{ leadId: string; owner: string } | null>(null);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    const digits = phone.replace(/\D/g, "");
    if (!name.trim() || name.trim().length < 2) {
      setError("Please enter your name or company name.");
      return;
    }
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit mobile / WhatsApp number.");
      return;
    }

    const scopeText = requirement.trim() || defaultService;
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          organization: name.trim(),
          phone: phone.trim(),
          city: `${activeCity}, ${activeState}`,
          state: activeState,
          service: scopeText,
          formType: "quick_callback",
          source: "Fast 3-Field Instant Callback",
          landingUrl: typeof window !== "undefined" ? window.location.href : "",
          message: `Fast Callback Request for ${scopeText} in ${activeCity}, ${activeState}.`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setError(data.message || `Could not submit. Call ${regionalPhone} directly.`);
        return;
      }

      trackEvent("b2b_quote_submit", {
        category: "b2b_conversion",
        service: scopeText,
        city: activeCity,
        leadId: data.data?.leadId,
        source: "quick_callback_strip",
      });
      trackEvent("quote_submit", {
        service: scopeText,
        city: activeCity,
        leadId: data.data?.leadId,
      });

      setSuccessInfo({
        leadId: data.data?.leadId || "ACS-FAST-REQ",
        owner: data.data?.assignedOwner || "ACS Operations Desk",
      });
    } catch {
      setError(`Network issue. Call ${regionalPhone} or message us on WhatsApp.`);
    } finally {
      setSubmitting(false);
    }
  };

  const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Hello ACS Team, I need ${requirement.trim() || defaultService} in ${activeCity} (${activeState}). Please share rates & availability.`
  )}`;

  const isDark = variant === "dark";

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 shadow-md ${
        isDark
          ? "bg-white/10 backdrop-blur-sm border-white/20 text-white"
          : "bg-white border-sky-200/90 text-slate-900"
      } ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                isDark
                  ? "bg-amber-400/20 text-amber-300 border border-amber-300/30"
                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"
              }`}
            >
              <Sparkles className="w-3 h-3" />
              30-Sec Callback &amp; Rate Card
            </span>
            {rateFloorBadge && (
              <span
                className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-full ${
                  isDark
                    ? "bg-sky-500/20 text-sky-200 border border-sky-400/30"
                    : "bg-sky-50 text-sky-800 border border-sky-200"
                }`}
              >
                {rateFloorBadge}
              </span>
            )}
          </div>
          <h3 className={`font-roboto font-extrabold text-sm sm:text-base ${isDark ? "text-white" : "text-navy"}`}>
            {heading || `Need Workers, IFM Crew or Guards in ${activeCity}?`}
          </h3>
          <p className={`text-xs ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            {subheading ||
              "No lengthy RFP required — enter your mobile for immediate rates & 24–48 hr deployment."}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition shadow-xs"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            WhatsApp Rates
          </a>
          <a
            href={telHref}
            suppressHydrationWarning
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold text-xs transition border ${
              isDark
                ? "bg-white/15 hover:bg-white/25 text-white border-white/20"
                : "bg-sky-50 hover:bg-sky-100 text-navy border-sky-200"
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5 text-sky-600" />
            <span>{regionalPhone}</span>
          </a>
        </div>
      </div>

      {successInfo ? (
        <div
          className={`rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${
            isDark
              ? "bg-emerald-500/20 border border-emerald-400/40 text-emerald-100"
              : "bg-emerald-50 border border-emerald-200 text-emerald-900"
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>
              <strong>Request #{successInfo.leadId} received!</strong> Assigned to{" "}
              <strong>{successInfo.owner}</strong> — calling you shortly with {activeCity} rate sheet.
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSuccessInfo(null);
              setName("");
              setPhone("");
            }}
            className="underline font-bold shrink-0 cursor-pointer"
          >
            New request
          </button>
        </div>
      ) : (
        <form onSubmit={handleQuickSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name / Company *"
            aria-label="Your Name or Company"
            className="sm:col-span-3 px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-Digit Mobile / WhatsApp *"
            aria-label="10-Digit Mobile Number"
            className="sm:col-span-3 px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <input
            type="text"
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            placeholder={`Staff needed in ${activeCity} (e.g. 15 Warehouse Helpers)`}
            aria-label="Staff or Service Requirement"
            className="sm:col-span-4 px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="submit"
            disabled={submitting}
            className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#da1e25] hover:bg-[#c4161d] text-white font-bold text-xs sm:text-sm transition shadow-sm cursor-pointer disabled:opacity-60"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{submitting ? "Sending..." : "Get Callback"}</span>
          </button>
        </form>
      )}

      {error && (
        <p role="alert" className="text-xs font-semibold text-rose-500 mt-2">
          {error}
        </p>
      )}
    </div>
  );
}
