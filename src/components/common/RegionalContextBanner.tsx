"use client";

import React from "react";
import Link from "next/link";
import { MapPin, ShieldCheck, Clock, ArrowRight, Building2 } from "lucide-react";
import { useCity } from "@/context/CityContext";
import { siteConfig } from "@/lib/config";
import { buildCityServiceHref } from "@/lib/regionalExperience";

interface RegionalContextBannerProps {
  serviceSlug?: string;
  industrySlug?: string;
  compact?: boolean;
  className?: string;
}

export default function RegionalContextBanner({
  serviceSlug,
  industrySlug,
  compact = false,
  className = "",
}: RegionalContextBannerProps) {
  const { currentCity, regionConfig, setIsCityModalOpen } = useCity();

  const nearestOffice =
    siteConfig.offices.find((o) => o.id === regionConfig.primaryOfficeId) ||
    siteConfig.offices[0];

  const primaryCtaHref = serviceSlug
    ? buildCityServiceHref(serviceSlug, currentCity.slug, currentCity.stateSlug)
    : industrySlug
    ? `/quote?city=${currentCity.slug}&industry=${industrySlug}`
    : `/quote?city=${currentCity.slug}`;

  const primaryCtaLabel = serviceSlug
    ? `Explore ${currentCity.name} Services`
    : `Request ${currentCity.name} Proposal`;

  return (
    <section
      aria-label={`Live regional operations context for ${currentCity.name}`}
      className={`bg-sky-50/80 border-y border-sky-200/80 ${compact ? "py-4" : "py-5"} ${className}`}
    >
      <div className="container-acs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                suppressHydrationWarning
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-navy text-white font-bold text-[11px]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Active Hub: {currentCity.name === currentCity.state ? currentCity.name : `${currentCity.name}, ${currentCity.state}`}
              </span>
              <span
                suppressHydrationWarning
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-sky-200 text-sky-800 font-semibold text-[11px]"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                {regionConfig.wageShield.code}
              </span>
              <span
                suppressHydrationWarning
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold text-[11px]"
              >
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                SLA: {regionConfig.mobilizationSla}
              </span>
              <button
                type="button"
                onClick={() => setIsCityModalOpen(true)}
                className="text-[11px] font-bold text-sky-700 hover:text-navy underline underline-offset-2 cursor-pointer"
              >
                Change City
              </button>
            </div>

            {!compact && (
              <p suppressHydrationWarning className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                <strong className="text-navy">{regionConfig.commandDeskTitle}:</strong>{" "}
                {regionConfig.barracksHighlight}{" "}
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Building2 className="w-3 h-3 inline shrink-0" />
                  <span>Nearest Hub: {nearestOffice.fullAddress}</span>
                </span>
              </p>
            )}

            {!compact && regionConfig.corridors.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="text-[11px] font-semibold text-slate-500 inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-sky-600" /> Active Belts:
                </span>
                {regionConfig.corridors.slice(0, 3).map((c) => (
                  <Link
                    key={c.name}
                    href={c.href}
                    className="text-[11px] px-2 py-0.5 rounded bg-white hover:bg-sky-100/70 text-navy border border-slate-200 hover:border-sky-300 transition-colors font-medium"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href={primaryCtaHref}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#da1e25] hover:bg-[#c4161d] text-white font-bold text-xs shadow-xs transition-colors"
            >
              <span suppressHydrationWarning>{primaryCtaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={`tel:${regionConfig.primaryPhone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 text-navy border border-slate-300 font-bold text-xs transition-colors"
            >
              <span suppressHydrationWarning>{regionConfig.primaryPhone}</span>
            </a>
            <Link
              href={`/location/${currentCity.slug}`}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 text-navy border border-slate-300 font-semibold text-xs transition-colors"
            >
              <span suppressHydrationWarning>{currentCity.name} Hub</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
