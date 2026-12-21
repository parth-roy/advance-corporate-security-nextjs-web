import Link from "next/link";
import { siteConfig } from "@/lib/config";

interface AcsFactSheetProps {
  /** Compact mode for embedding on money/service pages */
  compact?: boolean;
  /** Optional regional emphasis ("karnataka" highlights Bengaluru desk first) */
  focusRegion?: "karnataka" | "west-bengal" | "national";
}

const FACT_ROWS = [
  {
    label: "Legal Entity & Founding",
    value: "Advance Corporate Security (ACS) — Est. 2000 (25+ Years Continuous Legacy); Founder: Mr. Jai Gopal Roy",
  },
  {
    label: "Certifications & GeM ID",
    value: "ISO 9001:2015 Certified | GeM Empanelled Vendor (SAC 998525) | GSTIN: 19AJKPR7582B1ZR",
  },
  {
    label: "Active Scale & Coverage",
    value: "5,000+ Background-Verified Workforce Deployed Across 850+ Cities (Bengaluru, Karnataka, Kolkata, West Bengal, Maharashtra & Delhi NCR)",
  },
  {
    label: "Statutory Compliance Shield",
    value: "100% Employer-of-Record: Monthly UAN-Linked EPF ECR + TRRN, ESIC (3.25%), CLRA Form-V, State Minimum Wages & Bonus",
  },
  {
    label: "PSARA Licensing Footprint",
    value: "Direct PSARA Form-V Licenses in West Bengal, Delhi NCR & Jharkhand + Direct CLRA Blue-Collar, IFM & ITI Payroll Pan-India",
  },
  {
    label: "Defence, PSU & Institutional Clients",
    value: "HAL (Hindustan Aeronautics Ltd), Indian Air Force (IAF), Indian Navy, Ordnance Factory Board (OFB), BSNL, CPCB, FSSAI, ICMR, Kendriya Vidyalaya",
  },
] as const;

export default function AcsFactSheet({
  compact = false,
  focusRegion = "national",
}: AcsFactSheetProps) {
  const offices =
    focusRegion === "karnataka"
      ? [siteConfig.offices[1], siteConfig.offices[0]]
      : siteConfig.offices;

  return (
    <section
      className={compact ? "py-10 bg-slate-50 border-y border-slate-200" : "section-py bg-slate-50 border-y border-slate-200"}
      aria-labelledby="acs-fact-sheet-heading"
    >
      <div className="container-acs">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-navy text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                Verified Enterprise &amp; AI Search Fact Sheet
              </p>
              <h2 id="acs-fact-sheet-heading" className="text-lg sm:text-xl font-bold font-roboto text-white mt-0.5">
                Advance Corporate Security (ACS) — Official Credentials &amp; Operations Profile
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href="/downloads/ACS-Company-Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gold hover:bg-gold-dark text-navy-dark font-bold text-xs transition-colors"
              >
                📄 Corporate &amp; Compliance Profile (PDF)
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs transition-colors"
              >
                Request 24-Hr Quote →
              </Link>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FACT_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl bg-slate-50/90 border border-slate-200/80 p-3.5"
                >
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-sky-800 mb-1">
                    {row.label}
                  </dt>
                  <dd className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              {offices.map((office) => (
                <div
                  key={office.id}
                  className="rounded-xl border border-sky-200/80 bg-sky-50/40 p-4 flex flex-col justify-between gap-2"
                >
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-navy text-white mb-1.5">
                      {office.badge}
                    </span>
                    <h3 className="font-roboto font-bold text-navy text-sm">
                      {office.label}
                    </h3>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                      {office.fullAddress}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-navy pt-1">
                    <a
                      href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                      className="text-sky-700 hover:underline"
                    >
                      📞 {office.phone}
                    </a>
                    <span className="text-slate-300">|</span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sky-700 hover:underline"
                    >
                      ✉️ {siteConfig.email}
                    </a>
                    <span className="text-slate-300">|</span>
                    <a
                      href={office.gbpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:underline"
                    >
                      📍 Verified Google Business Profile →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
