"use client";

import { trackEvent } from "@/lib/analytics";

interface JobWhatsAppApplyBarProps {
  roleName: string;
  cityLabel: string;
  phone?: string;
}

import { GLOBAL_WHATSAPP_PHONE, GLOBAL_WHATSAPP_DIGITS } from "@/lib/contactPolicy";

export function buildWorkerWaUrl(roleName: string, cityLabel: string, _phone: string = GLOBAL_WHATSAPP_PHONE): string {
  const message = `Hi ACS, I am applying for ${roleName} in ${cityLabel}. Name: ___ | Age: ___ | Aadhaar Ready: Yes`;
  return `https://wa.me/${GLOBAL_WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export function WorkerWhatsAppButton({
  roleName,
  cityLabel,
  phone = "+91 93314 88999",
  label = "1-Click WhatsApp Apply",
  className = "",
  source = "job_page_inline",
}: JobWhatsAppApplyBarProps & { label?: string; className?: string; source?: string }) {
  return (
    <a
      href={buildWorkerWaUrl(roleName, cityLabel, phone)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("worker_whatsapp_apply", {
          category: "worker_acquisition",
          label: `${roleName} — ${cityLabel}`,
          city: cityLabel,
          service: roleName,
          source,
        })
      }
      className={
        className ||
        "inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-3 shadow-md transition-colors"
      }
    >
      <span>💬</span>
      <span>{label}</span>
    </a>
  );
}

export default function JobWhatsAppApplyBar({
  roleName,
  cityLabel,
  phone = "+91 93314 88999",
}: JobWhatsAppApplyBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white border-t border-slate-200 shadow-[0_-6px_20px_rgba(13,36,88,0.12)] px-3 py-2.5">
      <div className="flex items-center gap-2">
        <a
          href={`tel:${phone.replace(/[^+\d]/g, "")}`}
          onClick={() =>
            trackEvent("phone_click", {
              category: "worker_acquisition",
              label: `${roleName} — ${cityLabel}`,
              city: cityLabel,
              source: "job_sticky_mobile_call",
            })
          }
          className="inline-flex items-center justify-center rounded-xl border border-navy text-navy font-bold text-xs px-3.5 py-3 shrink-0"
        >
          📞 Call
        </a>
        <WorkerWhatsAppButton
          roleName={roleName}
          cityLabel={cityLabel}
          phone={phone}
          source="job_sticky_mobile_wa"
          label="Apply on WhatsApp (Free)"
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-3 py-3 shadow-sm"
        />
      </div>
    </div>
  );
}
