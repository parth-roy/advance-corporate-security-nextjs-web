"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { GLOBAL_WHATSAPP_DIGITS } from "@/lib/contactPolicy";

interface RateCardLeadMagnetProps {
  regionLabel: string;
  pdfUrl: string;
  pdfFileName: string;
  hubName: string;
  phone?: string;
}

export default function RateCardLeadMagnet({
  regionLabel,
  pdfUrl,
  pdfFileName,
  hubName,
  phone = "+91 93314 88999",
}: RateCardLeadMagnetProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [mobile, setMobile] = useState("");
  const [headcount, setHeadcount] = useState("25-50");
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");

  const triggerDownload = () => {
    const a = document.createElement("a");
    a.href = pdfUrl;
    a.download = pdfFileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !company.trim() || mobile.replace(/\D/g, "").length < 10) {
      setError("Please enter your name, company name, and a valid 10-digit phone number.");
      return;
    }

    setSubmitting(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          phone: mobile.trim(),
          city: hubName,
          service: `2026 Rate Card Download (${regionLabel})`,
          numberOfPosts: headcount,
          message: `Downloaded ${pdfFileName} from ${hubName} page. Headcount needed: ${headcount}.`,
          source: "south_india_rate_card_magnet",
        }),
      }).catch(() => null);

      trackEvent("rate_card_download", {
        category: "b2b_lead_magnet",
        label: pdfFileName,
        city: hubName,
        numberOfPosts: headcount,
        source: "rate_card_form",
      });

      setUnlocked(true);
      triggerDownload();
    } finally {
      setSubmitting(false);
    }
  };

  const waUrl = `https://wa.me/${GLOBAL_WHATSAPP_DIGITS}?text=${encodeURIComponent(
    `Hi ACS ${hubName} Team, I just downloaded the 2026 ${regionLabel} Rate Card.\nName: ${name}\nCompany: ${company}\nPhone: ${mobile}\nHeadcount Needed: ${headcount}`
  )}`;

  return (
    <div
      id="rate-card"
      className="rounded-2xl border-2 border-gold/60 bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white p-6 sm:p-8 shadow-xl"
    >
      <div className="grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-2.5">
          <span className="inline-block px-3 py-1 rounded-full bg-gold text-navy-dark text-[11px] font-black uppercase tracking-wider">
            Free 2026 Procurement PDF
          </span>
          <h2 className="font-roboto font-black text-2xl sm:text-3xl text-white leading-tight">
            Download 2026 Minimum Wage &amp; Compliance Rate Card ({regionLabel})
          </h2>
          <p className="text-sm text-sky-100 leading-relaxed">
            Get a shareable PDF showing statutory wage structure, EPF (13%), ESIC (3.25% / WC), Bonus (8.33%), Gratuity, LWF, and monthly ECR documentation rules—ready to forward to your plant head or finance team.
          </p>
          <div className="flex flex-wrap gap-3 text-xs text-emerald-300 font-semibold pt-1">
            <span>✓ Instant PDF Download</span>
            <span>✓ No Spam Calls</span>
            <span>✓ Direct South Desk: {phone}</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          {unlocked ? (
            <div className="rounded-xl bg-white text-slate-800 p-5 space-y-3">
              <div className="text-emerald-700 font-black text-base">
                ✓ Rate Card Ready &amp; Downloading
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                If the download didn&apos;t start automatically, click the button below. For an exact shift-wise commercial sheet, ping our South India desk on WhatsApp.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={pdfUrl}
                  download={pdfFileName}
                  onClick={() =>
                    trackEvent("rate_card_download", {
                      category: "b2b_lead_magnet",
                      label: pdfFileName,
                      city: hubName,
                      source: "rate_card_redownload",
                    })
                  }
                  className="btn-primary text-xs px-4 py-2.5"
                >
                  Download PDF Again
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("b2b_whatsapp_click", {
                      category: "b2b_conversion",
                      city: hubName,
                      source: "rate_card_unlocked_wa",
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 transition-colors"
                >
                  Send Requirement on WhatsApp →
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-xl bg-white text-slate-800 p-5 space-y-3 shadow-md">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Suresh Rao"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm outline-none focus:border-sky"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. ABC Logistics Pvt Ltd"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm outline-none focus:border-sky"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm outline-none focus:border-sky"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Headcount Needed
                  </label>
                  <select
                    value={headcount}
                    onChange={(e) => setHeadcount(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white font-semibold outline-none"
                  >
                    <option value="5-20">5 – 20 Workers</option>
                    <option value="25-50">25 – 50 Workers</option>
                    <option value="50-150">50 – 150 Workers</option>
                    <option value="150+">150+ Workers</option>
                  </select>
                </div>
              </div>
              {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#da1e25] hover:bg-[#b9181e] text-white font-bold text-xs sm:text-sm py-2.5 px-4 transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? "Preparing PDF..." : `Download ${regionLabel} 2026 Rate Card (PDF) →`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
