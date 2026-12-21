"use client";

// src/components/iti/ItiLeadFunnels.tsx
// ============================================================
// ACS — Track A B2B Lead-Capture Machine for ITI / PM-SETU Pages
// 1. 4-Field Instant Pre-Filled Quote Form (+ Compliance & Rate Sheet unlock)
// 2. Vendor Registration & GeM / PSARA / ISO Dossier Fast-Track Modal
// 3. 2026 State ITI Wage & Compliance Index Lead Magnet (Inline + Exit Intent)
// 4. Pre-Filled WhatsApp Business Sticky Action Bar
// All leads sync in real time via /api/contact & /api/whatsapp-log -> Google Sheets
// ============================================================

import React, { useState, useEffect } from "react";
import {
  CheckCircle2,
  Download,
  FileCheck2,
  PhoneCall,
  Send,
  ShieldCheck,
  X,
  MessageSquare,
  Building2,
} from "lucide-react";
import { siteConfig, getRegionalPhone, getRegionalPhones, isKarnatakaRegion } from "@/lib/config";
import { useCity } from "@/context/CityContext";
import { getItiLocationBySlug, getItiLocationsByState } from "@/lib/data/iti-locations";
import { getItiStateWageBenchmark } from "@/lib/data/iti-state-wages";

export interface ItiLeadContextProps {
  tradeName: string;
  cityName: string;
  stateName: string;
  industrialZone: string;
  skilledMonthly: number;
  highlySkilledMonthly: number;
  authorityName: string;
  effectivePeriod: string;
  syncWithCityContext?: boolean;
}

function useResolvedItiContext(props: ItiLeadContextProps): ItiLeadContextProps {
  const { currentCity, regionConfig } = useCity();

  if (!props.syncWithCityContext) {
    return props;
  }

  const itiLoc =
    getItiLocationBySlug(currentCity.slug) ||
    getItiLocationsByState(currentCity.stateSlug)[0];
  const benchmark = getItiStateWageBenchmark(currentCity.stateSlug);

  return {
    ...props,
    cityName: currentCity.name,
    stateName: currentCity.state,
    industrialZone:
      itiLoc?.industrialZones?.[0] ||
      regionConfig.corridors?.[0]?.name ||
      `${currentCity.name} Industrial Belt`,
    skilledMonthly: benchmark.skilledMonthly,
    highlySkilledMonthly: benchmark.highlySkilledMonthly,
    authorityName: benchmark.authorityName,
    effectivePeriod: benchmark.effectivePeriod,
  };
}

function triggerTextDownload(filename: string, content: string) {
  try {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch {
    // Graceful no-op in non-DOM contexts
  }
}

function buildComplianceDossierText(ctx: ItiLeadContextProps, refId: string): string {
  const isKA = isKarnatakaRegion(ctx.stateName);
  const regionalPhones = getRegionalPhones(ctx.stateName).join(" / ");
  const offices = isKA
    ? [
        `- Karnataka Regional Office (Primary): ${siteConfig.bengaluruAddress.streetAddress}, ${siteConfig.bengaluruAddress.addressLocality}, ${siteConfig.bengaluruAddress.addressRegion} - ${siteConfig.bengaluruAddress.postalCode} | Google Business Profile: ${siteConfig.gbp.karnataka}`,
        `- West Bengal Corporate HQ: ${siteConfig.address.streetAddress}, ${siteConfig.address.addressLocality}, ${siteConfig.address.addressRegion} - ${siteConfig.address.postalCode} | Google Business Profile: ${siteConfig.gbp.westBengal}`,
      ]
    : [
        `- West Bengal Corporate HQ: ${siteConfig.address.streetAddress}, ${siteConfig.address.addressLocality}, ${siteConfig.address.addressRegion} - ${siteConfig.address.postalCode} | Google Business Profile: ${siteConfig.gbp.westBengal}`,
        `- Karnataka Regional Office: ${siteConfig.bengaluruAddress.streetAddress}, ${siteConfig.bengaluruAddress.addressLocality}, ${siteConfig.bengaluruAddress.addressRegion} - ${siteConfig.bengaluruAddress.postalCode} | Google Business Profile: ${siteConfig.gbp.karnataka}`,
      ];
  return [
    "ADVANCE CORPORATE SECURITY (ACS) — VENDOR EMPANELMENT & COMPLIANCE BRIEF",
    "========================================================================",
    `Reference ID: ${refId}`,
    `Requested Trade Scope: ${ctx.tradeName}`,
    `Target City / Hub: ${ctx.cityName}, ${ctx.stateName} (${ctx.industrialZone})`,
    "",
    "1. CORPORATE REGISTRATIONS & CREDENTIALS",
    "- ISO 9001:2015 Certified Quality Management System",
    "- PSARA Licensed Security & Allied Technical Operations",
    "- GeM (Government e-Marketplace) Empanelled Service Provider",
    "- CLRA Principal Contractor Compliance (EPF, ESIC, Bonus, Gratuity, State LWF)",
    "",
    "2. REGISTERED OFFICES",
    ...offices,
    `- 24x7 Operations Desk: ${regionalPhones} | ${siteConfig.email}`,
    "",
    "3. INDICATIVE STATE WAGE BENCHMARK (" + ctx.effectivePeriod + ")",
    `- Authority: ${ctx.authorityName}`,
    `- Skilled Category Minimum Wage: INR ${ctx.skilledMonthly.toLocaleString("en-IN")}/month + Statutory Contributions`,
    `- Highly Skilled Category Minimum Wage: INR ${ctx.highlySkilledMonthly.toLocaleString("en-IN")}/month + Statutory Contributions`,
    "- Statutory Loading: EPF (13.00%) + ESIC (3.25% up to INR 21k / WC 2%) + Bonus (8.33%) + Gratuity (4.81%)",
  ].join("\n");
}

function buildWageIndexCsvText(ctx: ItiLeadContextProps, refId: string): string {
  const epfSkilled = Math.round(ctx.skilledMonthly * 0.13);
  const esicSkilled = Math.round(ctx.skilledMonthly * (ctx.skilledMonthly > 21000 ? 0.02 : 0.0325));
  const bonusSkilled = Math.round(ctx.skilledMonthly * 0.0833);
  const gratSkilled = Math.round(ctx.skilledMonthly * 0.0481);

  const epfHigh = Math.round(ctx.highlySkilledMonthly * 0.13);
  const esicHigh = Math.round(ctx.highlySkilledMonthly * (ctx.highlySkilledMonthly > 21000 ? 0.02 : 0.0325));
  const bonusHigh = Math.round(ctx.highlySkilledMonthly * 0.0833);
  const gratHigh = Math.round(ctx.highlySkilledMonthly * 0.0481);

  return [
    "Category,State,Authority,Period,Base+VDA (INR),Employer EPF 13% (INR),ESIC 3.25% or WC 2% (INR),Bonus 8.33% (INR),Gratuity 4.81% (INR),Indicative Statutory Floor (INR)",
    `Skilled (${ctx.tradeName}),"${ctx.stateName}","${ctx.authorityName}","${ctx.effectivePeriod}",${ctx.skilledMonthly},${epfSkilled},${esicSkilled},${bonusSkilled},${gratSkilled},${ctx.skilledMonthly + epfSkilled + esicSkilled + bonusSkilled + gratSkilled}`,
    `Highly Skilled (${ctx.tradeName}),"${ctx.stateName}","${ctx.authorityName}","${ctx.effectivePeriod}",${ctx.highlySkilledMonthly},${epfHigh},${esicHigh},${bonusHigh},${gratHigh},${ctx.highlySkilledMonthly + epfHigh + esicHigh + bonusHigh + gratHigh}`,
    `Ref ID,${refId},"Prepared for ${ctx.cityName} (${ctx.industrialZone})","Contact: ${getRegionalPhone(ctx.stateName)}"`,
  ].join("\n");
}

// ─── 1. Inline 4-Field Instant Pre-Filled Quote Form ──────────────────────────
export function ItiQuickQuoteForm(rawProps: ItiLeadContextProps) {
  const props = useResolvedItiContext(rawProps);
  const opsPhone = getRegionalPhone(props.stateName);
  const [companyName, setCompanyName] = useState("");
  const [headcount, setHeadcount] = useState("20–50 Technicians");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{ leadId: string; owner: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!companyName.trim() || companyName.trim().length < 2) {
      setError("Please enter your company or plant name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit corporate mobile / WhatsApp number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid official email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: companyName.trim(),
          organization: companyName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service: `${props.tradeName} Contract Manpower`,
          itiTrade: props.tradeName,
          city: props.cityName,
          state: props.stateName,
          industrialZone: props.industrialZone,
          manpowerCount: headcount,
          contractDuration: "Annual B2B / Shift Contract",
          formType: "iti_quick_quote",
          source: "ITI pSEO Instant Quote",
          leadMagnet: "Compliance Checklist + Indicative Rate Sheet",
          landingUrl: typeof window !== "undefined" ? window.location.href : "",
          message: `Instant ITI Quote Request: ${headcount} × ${props.tradeName} in ${props.cityName}, ${props.stateName} (${props.industrialZone}). Requested Compliance Checklist + Indicative Rate Sheet.`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || `Submission failed. Please call ${opsPhone}.`);
        return;
      }
      setSubmittedRef({
        leadId: data?.data?.leadId || "ACS-ITI-REQ",
        owner: data?.data?.assignedOwner || "ACS Regional Operations Desk",
      });
    } catch {
      setError(`Network error while submitting quote. Please call ${opsPhone}.`);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="bg-white rounded-2xl p-6 text-slate-900 shadow-2xl border border-emerald-200">
        <div className="flex items-center gap-2.5 text-emerald-700 font-bold text-base mb-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Commercial Quote &amp; Rate Sheet Unlocked</span>
        </div>
        <p className="text-xs text-slate-600 mb-3 leading-relaxed">
          Request <strong>{submittedRef.leadId}</strong> assigned to{" "}
          <strong>{submittedRef.owner}</strong>. Our regional mobilization desk will reach out within 2 business hours.
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs space-y-1.5 mb-4">
          <div className="font-bold text-navy">{props.stateName} Statutory Rate Benchmark ({props.tradeName})</div>
          <div className="flex justify-between text-slate-700">
            <span>Skilled Base + VDA:</span>
            <strong>₹{props.skilledMonthly.toLocaleString("en-IN")}/mo</strong>
          </div>
          <div className="flex justify-between text-slate-700">
            <span>Highly Skilled Base + VDA:</span>
            <strong>₹{props.highlySkilledMonthly.toLocaleString("en-IN")}/mo</strong>
          </div>
          <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200">
            Includes 13% EPF, 3.25% ESIC (or 2% WC), 8.33% Bonus &amp; CLRA Indemnity.
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            triggerTextDownload(
              `ACS-${props.cityName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-compliance-rates.txt`,
              buildComplianceDossierText(props, submittedRef.leadId)
            )
          }
          className="w-full py-2.5 px-4 rounded-xl bg-navy hover:bg-navy-light text-white font-bold text-xs flex items-center justify-center gap-2 transition"
        >
          <Download className="w-4 h-4 text-gold" />
          Download Compliance Checklist &amp; Rate Sheet
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-5 sm:p-6 text-slate-900 shadow-2xl border border-slate-200"
      aria-label={`Get ITI ${props.tradeName} manpower quote in ${props.cityName}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-800 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
          <ShieldCheck className="w-3.5 h-3.5 text-sky-600" /> Instant B2B Quote
        </span>
        <span className="text-[11px] font-semibold text-emerald-700">2-Hr Desk Response</span>
      </div>

      <h2 className="text-navy font-roboto font-extrabold text-lg leading-snug mb-1">
        Request {props.tradeName} Proposal
      </h2>
      <p className="text-xs text-slate-500 mb-3.5">
        Pre-scoped for <strong>{props.cityName}</strong> ({props.industrialZone})
      </p>

      {error && (
        <div className="mb-3 p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="space-y-2.5">
        <div>
          <label htmlFor="iti-company" className="block text-[11px] font-bold text-slate-700 mb-1">
            Company / Plant Name <span className="text-red-500">*</span>
          </label>
          <input
            id="iti-company"
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g. Bharat Forge / ABC Logistics Pvt Ltd"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky/40 text-navy"
          />
        </div>

        <div>
          <label htmlFor="iti-headcount" className="block text-[11px] font-bold text-slate-700 mb-1">
            Required Headcount <span className="text-red-500">*</span>
          </label>
          <select
            id="iti-headcount"
            value={headcount}
            onChange={(e) => setHeadcount(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky/40 text-navy font-medium"
          >
            <option value="5–20 Technicians">5 – 20 Technicians (Plant / Utility Batch)</option>
            <option value="20–50 Technicians">20 – 50 Technicians (Multi-Shift Deployment)</option>
            <option value="50–100 Technicians">50 – 100 Technicians (Full Factory / Park)</option>
            <option value="100+ Enterprise Scale">100+ Enterprise / IFM Scale</option>
          </select>
        </div>

        <div>
          <label htmlFor="iti-phone" className="block text-[11px] font-bold text-slate-700 mb-1">
            Phone / WhatsApp <span className="text-red-500">*</span>
          </label>
          <input
            id="iti-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky/40 text-navy"
          />
        </div>

        <div>
          <label htmlFor="iti-email" className="block text-[11px] font-bold text-slate-700 mb-1">
            Work Email <span className="text-red-500">*</span>
          </label>
          <input
            id="iti-email"
            type="email"
            required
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
        <span>{submitting ? "Submitting Request..." : "Get Quote + Compliance Rate Sheet"}</span>
      </button>

      <p className="text-[11px] text-slate-500 text-center mt-2.5">
        Instant unlock of {props.stateName} Wage &amp; CLRA Checklist upon submission.
      </p>
    </form>
  );
}

// ─── 2 & 3. Vendor Empanelment + Wage Index Modal Suite + Sticky Bar ──────────
type ModalKind = null | "dossier" | "wage_index";

export function ItiFunnelActionSuite(rawProps: ItiLeadContextProps) {
  const props = useResolvedItiContext(rawProps);
  const opsPhone = getRegionalPhone(props.stateName);
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [exitTriggered, setExitTriggered] = useState(false);

  // Modal form state
  const [orgName, setOrgName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [tenderRef, setTenderRef] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneRef, setDoneRef] = useState<string | null>(null);

  // Respectful Exit-Intent listener for desktop (fires at most once per session)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const storageKey = "acs_iti_exit_magnet_shown";
    if (sessionStorage.getItem(storageKey)) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 8 && !exitTriggered && !activeModal) {
        sessionStorage.setItem(storageKey, "1");
        setExitTriggered(true);
        setActiveModal("wage_index");
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [exitTriggered, activeModal]);

  const openModal = (kind: ModalKind) => {
    setError(null);
    setDoneRef(null);
    setActiveModal(kind);
  };

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!orgName.trim() || phone.replace(/\D/g, "").length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please fill Organization Name, valid 10-digit Phone, and Work Email.");
      return;
    }

    const isDossier = activeModal === "dossier";
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: (contactName.trim() || orgName.trim()),
          organization: orgName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service: isDossier
            ? `Vendor Empanelment & GeM/PSARA Dossier (${props.tradeName})`
            : `2026 ${props.stateName} Skilled ITI Wage Index (${props.tradeName})`,
          itiTrade: props.tradeName,
          city: props.cityName,
          state: props.stateName,
          industrialZone: props.industrialZone,
          formType: isDossier ? "vendor_empanelment_dossier" : "wage_index_download",
          source: isDossier ? "Vendor Empanelment & GeM Dossier" : "2026 State ITI Wage Index Download",
          leadMagnet: isDossier ? "GeM/PSARA/ISO Empanelment Pack" : `${props.stateName} 2026 Wage & Compliance Sheet`,
          landingUrl: typeof window !== "undefined" ? window.location.href : "",
          message: isDossier
            ? `Vendor Registration / GeM / PSARA / ISO Dossier Request for ${orgName.trim()} in ${props.cityName}. Tender Ref: ${tenderRef || "N/A"}.`
            : `2026 ${props.stateName} Skilled ITI Wage & Compliance Index Download for ${orgName.trim()} (${props.cityName}).`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || `Request failed. Please call ${opsPhone}.`);
        return;
      }
      const leadId = data?.data?.leadId || "ACS-DOC-2026";
      setDoneRef(leadId);
      if (isDossier) {
        triggerTextDownload(
          `ACS-Vendor-Empanelment-Dossier-${props.cityName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.txt`,
          buildComplianceDossierText(props, leadId)
        );
      } else {
        triggerTextDownload(
          `ACS-2026-${props.stateName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-ITI-Wage-Compliance-Index.csv`,
          buildWageIndexCsvText(props, leadId)
        );
      }
    } catch {
      setError(`Network error. Please call ${opsPhone}.`);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = `Hi ACS team, we need ITI ${props.tradeName} manpower in ${props.cityName} (${props.industrialZone}) for 24x7 shifts. Please share compliance details & commercial quote.`;
  const whatsappUrl = `https://wa.me/${opsPhone.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappText)}`;

  const logWhatsAppClick = () => {
    try {
      fetch("/api/whatsapp-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "ITI Sticky Bar Visitor",
          phone: "whatsapp_direct_click",
          intent: `ITI ${props.tradeName} Manpower`,
          service: `${props.tradeName} Contract Staffing`,
          city: `${props.cityName}, ${props.stateName}`,
          source: "ITI Sticky WhatsApp Trigger",
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {}
  };

  return (
    <>
      {/* Inline Dual-Trigger Procurement Toolbar */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => openModal("dossier")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white font-bold text-xs shadow-sm transition cursor-pointer"
        >
          <FileCheck2 className="w-4 h-4 text-gold" />
          Request Vendor Registration &amp; GeM / PSARA / ISO Dossier
        </button>

        <button
          type="button"
          onClick={() => openModal("wage_index")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs transition cursor-pointer"
        >
          <Download className="w-4 h-4 text-amber-700" />
          Download 2026 {props.stateName} ITI Wage &amp; Compliance Sheet
        </button>
      </div>

      {/* Sticky Bottom Conversion Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-navy-dark/95 backdrop-blur-md border-t border-white/15 py-2.5 px-3 sm:px-6 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5 text-white">
          <div className="hidden md:flex items-center gap-2.5 text-xs">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              <strong>{props.tradeName}</strong> in <strong>{props.cityName}</strong> — 100% EPF/ESIC/CLRA Compliant
            </span>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto justify-between sm:justify-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={logWhatsAppClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              WhatsApp Quote
            </a>

            <a
              href={`tel:${opsPhone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/15 transition"
            >
              <PhoneCall className="w-3.5 h-3.5 text-gold" />
              <span className="hidden sm:inline">{opsPhone}</span>
              <span className="sm:hidden">Call Ops</span>
            </a>

            <button
              type="button"
              onClick={() => openModal("dossier")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gold hover:bg-amber-400 text-navy font-extrabold text-xs transition cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5" />
              GeM / Vendor Dossier
            </button>
          </div>
        </div>
      </div>

      {/* Modal Overlay */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative text-slate-900">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-lg cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-800 bg-sky-50 px-2.5 py-1 rounded-md mb-2">
              {activeModal === "dossier" ? "Tender & Empanelment Fast-Track" : "2026 Compliance Data Pack"}
            </span>

            <h3 className="font-roboto font-black text-xl text-navy mb-1">
              {activeModal === "dossier"
                ? "Vendor Registration & GeM / PSARA Dossier"
                : `Download 2026 ${props.stateName} ITI Wage Calculator`}
            </h3>
            <p className="text-xs text-slate-600 mb-4">
              {activeModal === "dossier"
                ? `Receive ACS's ISO 9001:2015, PSARA, GeM, CLRA & PAN/GST Vendor Empanelment pack for ${props.cityName}.`
                : `Get the full ${props.stateName} Skilled & Highly Skilled wage sheet with 13% EPF, 3.25% ESIC, Bonus & Gratuity breakups (CSV).`}
            </p>

            {doneRef ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-2">
                <div className="font-bold flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Ready! Reference {doneRef}
                </div>
                <p>Your download has started automatically and a copy has been logged with our procurement desk.</p>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="mt-2 w-full py-2 rounded-lg bg-navy text-white font-bold text-xs cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} className="space-y-3">
                {error && (
                  <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company / PSU / Establishment Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g. KIADB Precision Tools Pvt Ltd"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 text-navy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Contact Person Name
                  </label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Procurement / HR Lead Name"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 text-navy"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone / WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 text-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Official Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 text-navy"
                    />
                  </div>
                </div>

                {activeModal === "dossier" && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      GeM / Tender Reference (Optional)
                    </label>
                    <input
                      type="text"
                      value={tenderRef}
                      onChange={(e) => setTenderRef(e.target.value)}
                      placeholder="e.g. GEM/2026/B/..."
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 text-navy"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 px-4 rounded-xl bg-navy hover:bg-navy-light text-white font-bold text-sm flex items-center justify-center gap-2 transition disabled:opacity-60 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-gold" />
                  <span>
                    {submitting
                      ? "Generating..."
                      : activeModal === "dossier"
                        ? "Unlock & Download Vendor Dossier"
                        : `Download 2026 ${props.stateName} Wage Sheet`}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
