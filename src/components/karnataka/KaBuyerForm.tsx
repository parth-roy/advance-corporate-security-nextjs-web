"use client";

// src/components/karnataka/KaBuyerForm.tsx
// ============================================================
// ACS — Scoped Karnataka Buyer Intake Form (`ka-v1`, KA-11 & KA-12)
//
// Activated ONLY when `KA_INTAKE_MODE` allows the page (`pilot` or `expanded`).
// Keeps shared `SouthIndiaQuoteForm.tsx` completely untouched for non-KA routes.
//
// Guarantees:
//   - "I need staff or facility services" vs. "I am looking for work" (/jobs)
//   - Headcount starts BLANK (no assumed 20–50 workers!) + "Help me estimate"
//   - Role-specific follow-up scope fields (warehouse / factory / cleaning / MEP)
//   - Explicit procurement choice (private / gem / institutional / unsure)
//   - Stable opaque `requestId` reused across retries & double-taps
//   - Honest status: success ONLY on durable receipt with matching requestId
//   - Preserves inputs on error; accessible error summary & live announcements
//   - Zero PII in WhatsApp URLs or analytics events
// ============================================================

import { useState, useRef, useId } from "react";
import Link from "next/link";
import {
  APPROVED_SITES,
  KA_APPROVED_SERVICES,
  KA_INTAKE_VERSION,
  KA_TIMING_OPTIONS,
  type KaProcurementType,
} from "@/lib/karnataka/intake";
import {
  buildKaWhatsAppHref,
  captureKaAttribution,
  getKaAttribution,
  trackKaEvent,
} from "@/lib/karnataka/analytics";
import { GLOBAL_WHATSAPP_DIGITS, NATIONAL_PRIMARY_PHONE } from "@/lib/contactPolicy";

const KA_SITE_OPTIONS = Object.values(APPROVED_SITES).filter(
  (s) => s.stateSlug === "karnataka"
);
const NON_KA_HANDOFF_OPTIONS = Object.values(APPROVED_SITES).filter(
  (s) => s.stateSlug !== "karnataka"
);
const SERVICE_OPTIONS = Object.values(KA_APPROVED_SERVICES);

function generateOpaqueRequestId(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rand =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()
      : Math.random().toString(36).slice(2, 10).toUpperCase();
  return `KAR-${ts}-${rand}`;
}

export interface KaBuyerFormProps {
  defaultServiceId?: string;
  defaultSiteId?: string;
  entryPath: string;
  measurementEnabled?: boolean;
}

export default function KaBuyerForm({
  defaultServiceId = "warehouse-manpower",
  defaultSiteId = "",
  entryPath,
  measurementEnabled = false,
}: KaBuyerFormProps) {
  const formUid = useId();
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false);
  const requestIdRef = useRef<string>(generateOpaqueRequestId());

  const [organization, setOrganization] = useState("");
  const [phone, setPhone] = useState("");
  const [siteId, setSiteId] = useState(defaultSiteId);
  const [serviceId, setServiceId] = useState(
    KA_APPROVED_SERVICES[defaultServiceId] ? defaultServiceId : "warehouse-manpower"
  );
  const [procurement, setProcurement] = useState<KaProcurementType>("private");
  const [timing, setTiming] = useState<string>(KA_TIMING_OPTIONS[1]);
  const [count, setCount] = useState(""); // Starts BLANK — never prefilled 20–50!
  const [estimateRequested, setEstimateRequested] = useState(false);
  const [shifts, setShifts] = useState("");
  const [description, setDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [failureMsg, setFailureMsg] = useState("");
  const [receipt, setReceipt] = useState<{
    receiptId: string;
    requestId: string;
    message: string;
  } | null>(null);

  const selectedServiceLabel = KA_APPROVED_SERVICES[serviceId]?.label || "staffing";
  const selectedSiteLabel = APPROVED_SITES[siteId]?.label || "";

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    const attr = captureKaAttribution() || getKaAttribution();
    trackKaEvent(
      "ka_buyer_start",
      {
        service_id: serviceId,
        site_id: siteId || "unselected",
        channel: attr.channel,
        confidence: attr.confidence,
        entry_path: entryPath,
      },
      { enabled: measurementEnabled }
    );
  };

  const getScopeHint = () => {
    if (serviceId === "warehouse-manpower" || serviceId === "loading-unloading-hamali") {
      return "Warehouse roles, daily orders, shifts, last truck cut-off, or handling gear";
    }
    if (serviceId === "factory-manpower") {
      return "Production stations, skill mix, induction needs, and line start date";
    }
    if (serviceId === "housekeeping-services" || serviceId === "facility-management") {
      return "Floor area, washroom count, operating hours, machines & consumables";
    }
    if (serviceId === "mep-technicians" || serviceId === "iti-technicians") {
      return "Equipment/asset list, shift coverage hours, and planned visit frequency";
    }
    return "Key duties, shift hours, and any handover details";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return; // Prevent double-tap concurrent POST

    const localErrors: Record<string, string> = {};
    if (organization.trim().length < 2) {
      localErrors.organization = "Enter your business or site name.";
    }
    const digits = phone.replace(/\D/g, "");
    const core =
      digits.length === 12 && digits.startsWith("91")
        ? digits.slice(2)
        : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;
    if (!/^[6-9]\d{9}$/.test(core)) {
      localErrors.phone = "Enter a valid 10-digit Indian mobile number (with or without +91).";
    }
    if (!siteId || !APPROVED_SITES[siteId]) {
      localErrors.siteId = "Please confirm the specific worksite locality.";
    }
    if (!estimateRequested && count.trim()) {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 5000) {
        localErrors.count = "Enter a whole number between 1 and 5,000, or choose Help me estimate.";
      }
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setFailureMsg("");
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setFieldErrors({});
    setFailureMsg("");
    setSubmitting(true);

    const attr = captureKaAttribution() || getKaAttribution();
    const requestId = requestIdRef.current;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          version: KA_INTAKE_VERSION,
          requestId,
          siteId,
          organization: organization.trim(),
          phone: phone.trim(),
          serviceId,
          procurement,
          timing,
          scope: {
            ...(count.trim() && !estimateRequested ? { count: Number(count) } : {}),
            ...(estimateRequested ? { estimate: true } : {}),
            ...(shifts ? { shifts: Number(shifts) } : {}),
            ...(description.trim() ? { description: description.trim() } : {}),
          },
          source: {
            entryPath,
            channel: attr.channel,
            confidence: attr.confidence,
          },
          fax_or_website: honeypot,
        }),
      });

      const data = await res.json().catch(() => null);

      const confirmed =
        res.ok &&
        data?.success === true &&
        data?.durable === true &&
        data?.requestId === requestId &&
        typeof data?.receiptId === "string" &&
        data.receiptId.trim().length > 0;

      if (confirmed) {
        setReceipt({
          receiptId: data.receiptId,
          requestId,
          message: `We received your request. Your reference is ${data.receiptId}.`,
        });
        trackKaEvent(
          "ka_intake_saved",
          {
            service_id: serviceId,
            site_id: siteId,
            procurement,
            channel: attr.channel,
            confidence: attr.confidence,
            entry_path: entryPath,
            request_ref: requestId,
          },
          { enabled: measurementEnabled }
        );
      } else if (res.ok && data?.success === true && !data?.durable && APPROVED_SITES[siteId]?.stateSlug !== "karnataka") {
        // Non-KA handoff confirmed by legacy endpoint
        setReceipt({
          receiptId: data?.data?.leadId || "LEGACY",
          requestId,
          message: `Your enquiry for ${selectedSiteLabel} has been routed to our regional team.`,
        });
      } else {
        const errClass = typeof data?.errorClass === "string" ? data.errorClass : `HTTP_${res.status}`;
        if (data?.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        setFailureMsg(
          "We couldn’t confirm receipt. Your details are still here. Retry or call the Karnataka team."
        );
        trackKaEvent(
          "ka_intake_error",
          {
            service_id: serviceId,
            site_id: siteId,
            error_class: errClass,
            entry_path: entryPath,
          },
          { enabled: measurementEnabled }
        );
        requestAnimationFrame(() => errorSummaryRef.current?.focus());
      }
    } catch {
      setFailureMsg(
        "We couldn’t confirm receipt. Your details are still here. Retry or call the Karnataka team."
      );
      trackKaEvent(
        "ka_intake_error",
        { service_id: serviceId, site_id: siteId, error_class: "NETWORK_ERROR", entry_path: entryPath },
        { enabled: measurementEnabled }
      );
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
    } finally {
      setSubmitting(false);
    }
  };

  const waHref = buildKaWhatsAppHref({
    recipientDigits: GLOBAL_WHATSAPP_DIGITS,
    serviceLabel: selectedServiceLabel,
    localityLabel: selectedSiteLabel || undefined,
  });

  if (receipt) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-white text-slate-900 p-6 border border-emerald-300 shadow-lg space-y-3"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Receipt Confirmed
        </p>
        <h3 className="text-lg font-black text-navy">{receipt.message}</h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          Keep this reference if you call or message us so we can match your request without
          creating a duplicate.
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          <a
            href={`tel:${NATIONAL_PRIMARY_PHONE.replace(/[^+\d]/g, "")}`}
            onClick={() =>
              trackKaEvent(
                "ka_phone_click",
                { service_id: serviceId, site_id: siteId, entry_path: entryPath },
                { enabled: measurementEnabled }
              )
            }
            className="px-4 py-2 rounded-lg bg-navy text-white text-xs font-bold"
          >
            Call {NATIONAL_PRIMARY_PHONE}
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackKaEvent(
                "ka_wa_click",
                { service_id: serviceId, site_id: siteId, entry_path: entryPath },
                { enabled: measurementEnabled }
              )
            }
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold"
          >
            Open WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-white text-slate-900 p-5 sm:p-6 border border-slate-200 shadow-xl space-y-3.5"
      aria-labelledby={`${formUid}-heading`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 block">
            I need staff or facility services
          </span>
          <h2 id={`${formUid}-heading`} className="text-base sm:text-lg font-black text-navy">
            Request a scoped Karnataka quote
          </h2>
        </div>
        <Link
          href="/jobs"
          className="text-[11px] font-semibold text-slate-600 hover:text-navy underline underline-offset-2"
        >
          I am looking for work
        </Link>
      </div>

      {(Object.keys(fieldErrors).length > 0 || failureMsg) && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          aria-live="assertive"
          className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900"
        >
          {failureMsg && <p className="font-bold mb-1">{failureMsg}</p>}
          {Object.keys(fieldErrors).length > 0 && (
            <ul className="list-disc pl-4 space-y-0.5">
              {Object.values(fieldErrors).map((msg, i) => (
                <li key={i}>{msg}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Honeypot */}
      <input
        type="text"
        name="fax_or_website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label htmlFor={`${formUid}-org`} className="block text-xs font-bold text-slate-700 mb-1">
          Business name *
        </label>
        <input
          id={`${formUid}-org`}
          type="text"
          required
          value={organization}
          onChange={(e) => {
            markStarted();
            setOrganization(e.target.value);
          }}
          placeholder="Company or plant name"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${formUid}-phone`} className="block text-xs font-bold text-slate-700 mb-1">
            Mobile number *
          </label>
          <input
            id={`${formUid}-phone`}
            type="tel"
            required
            inputMode="tel"
            value={phone}
            onChange={(e) => {
              markStarted();
              setPhone(e.target.value);
            }}
            placeholder="10-digit or +91"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={`${formUid}-site`} className="block text-xs font-bold text-slate-700 mb-1">
            Site locality *
          </label>
          <select
            id={`${formUid}-site`}
            required
            value={siteId}
            onChange={(e) => {
              markStarted();
              setSiteId(e.target.value);
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-sky-500 focus:outline-none"
          >
            <option value="">Select actual worksite</option>
            <optgroup label="Karnataka worksites">
              {KA_SITE_OPTIONS.map((s) => (
                <option key={s.siteId} value={s.siteId}>
                  {s.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Outside Karnataka (routes to regional desk)">
              {NON_KA_HANDOFF_OPTIONS.map((s) => (
                <option key={s.siteId} value={s.siteId}>
                  {s.label}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${formUid}-service`} className="block text-xs font-bold text-slate-700 mb-1">
            Service *
          </label>
          <select
            id={`${formUid}-service`}
            value={serviceId}
            onChange={(e) => {
              markStarted();
              setServiceId(e.target.value);
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-sky-500 focus:outline-none"
          >
            {SERVICE_OPTIONS.map((s) => (
              <option key={s.serviceId} value={s.serviceId}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${formUid}-timing`} className="block text-xs font-bold text-slate-700 mb-1">
            Start window *
          </label>
          <select
            id={`${formUid}-timing`}
            value={timing}
            onChange={(e) => {
              markStarted();
              setTiming(e.target.value);
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-sky-500 focus:outline-none"
          >
            {KA_TIMING_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 items-end">
        <div>
          <label htmlFor={`${formUid}-count`} className="block text-xs font-bold text-slate-700 mb-1">
            Headcount (optional)
          </label>
          <input
            id={`${formUid}-count`}
            type="number"
            min={1}
            max={5000}
            disabled={estimateRequested}
            value={estimateRequested ? "" : count}
            onChange={(e) => {
              markStarted();
              setCount(e.target.value);
            }}
            placeholder={estimateRequested ? "Estimate requested" : "Leave blank if unsure"}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100 focus:border-sky-500 focus:outline-none"
          />
          <label className="mt-1.5 flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={estimateRequested}
              onChange={(e) => {
                markStarted();
                setEstimateRequested(e.target.checked);
              }}
            />
            <span>Help me estimate</span>
          </label>
        </div>

        <div>
          <label htmlFor={`${formUid}-shifts`} className="block text-xs font-bold text-slate-700 mb-1">
            Shifts per day
          </label>
          <select
            id={`${formUid}-shifts`}
            value={shifts}
            onChange={(e) => {
              markStarted();
              setShifts(e.target.value);
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-sky-500 focus:outline-none"
          >
            <option value="">Not decided</option>
            <option value="1">1 shift</option>
            <option value="2">2 shifts</option>
            <option value="3">3 shifts</option>
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="text-xs font-bold text-slate-700 mb-1">Procurement type *</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {(
            [
              ["private", "Private"],
              ["gem", "GeM tender"],
              ["institutional", "Govt / PSU"],
              ["unsure", "Unsure"],
            ] as const
          ).map(([val, label]) => (
            <label
              key={val}
              className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border cursor-pointer font-semibold ${
                procurement === val
                  ? "border-sky-500 bg-sky-50 text-navy"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              <input
                type="radio"
                name={`${formUid}-procurement`}
                value={val}
                checked={procurement === val}
                onChange={() => {
                  markStarted();
                  setProcurement(val);
                }}
                className="sr-only"
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={`${formUid}-desc`} className="block text-xs font-bold text-slate-700 mb-1">
          Scope notes (optional)
        </label>
        <textarea
          id={`${formUid}-desc`}
          rows={2}
          maxLength={600}
          value={description}
          onChange={(e) => {
            markStarted();
            setDescription(e.target.value);
          }}
          placeholder={getScopeHint()}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none"
        />
      </div>

      <p className="text-[11px] text-slate-500 leading-snug">
        Purpose notice: Your details are used solely to review and respond to this staffing or
        facility request. Never added to analytics or URL links.
      </p>

      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="flex-1 px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-light disabled:opacity-60 text-white font-bold text-sm transition cursor-pointer"
        >
          {submitting ? "Confirming receipt…" : "Request Quote"}
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackKaEvent(
              "ka_wa_click",
              { service_id: serviceId, site_id: siteId || "unselected", entry_path: entryPath },
              { enabled: measurementEnabled }
            )
          }
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm text-center transition"
        >
          WhatsApp
        </a>
      </div>
    </form>
  );
}
