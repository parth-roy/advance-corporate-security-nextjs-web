"use client";

// src/components/iti/ItiDynamicRegionalSections.tsx
// ============================================================
// ACS — Real-Time CityContext Reactive Sections for Un-Pinned ITI Pages
// Dynamically prioritizes active state/city hubs, statutory wage slabs,
// and industrial zone corridors without hiding SSR links for Googlebot
// ============================================================

import React from "react";
import Link from "next/link";
import { MapPin, ArrowRight, Building2, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useCity } from "@/context/CityContext";
import { siteConfig } from "@/lib/config";
import {
  ITI_LOCATIONS,
  getItiLocationBySlug,
  getItiLocationsByState,
  getItiStatesSummary,
  getItiZoneHubs,
  type ItiLocationNode,
} from "@/lib/data/iti-locations";
import {
  computeItiIndicativeRate,
  getAllItiWageBenchmarks,
} from "@/lib/data/iti-state-wages";

// ─── 1. Reactive Active Hub Pill for Trade Hub Hero ───────────────────────────
export function ItiActiveHubHeroStrip({
  tradeName,
  tradeUrlSlug,
}: {
  tradeName: string;
  tradeUrlSlug: string;
}) {
  const { currentCity, setIsCityModalOpen } = useCity();
  const benchmark = computeItiIndicativeRate(currentCity.stateSlug, "skilled");
  const matchedLoc =
    getItiLocationBySlug(currentCity.slug) ||
    getItiLocationsByState(currentCity.stateSlug)[0];

  return (
    <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="space-y-1 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span
            suppressHydrationWarning
            className="inline-flex items-center gap-1.5 font-bold text-gold"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live Region: {currentCity.name === currentCity.state ? currentCity.name : `${currentCity.name}, ${currentCity.state}`}
          </span>
          <button
            type="button"
            onClick={() => setIsCityModalOpen(true)}
            className="underline underline-offset-2 text-sky-200 hover:text-white font-semibold cursor-pointer"
          >
            Change City
          </button>
        </div>
        <div suppressHydrationWarning className="text-sky-100">
          {currentCity.state} Skilled Floor: <strong>₹{benchmark.baseMonthly.toLocaleString("en-IN")}/mo</strong>{" "}
          ({benchmark.benchmark.effectivePeriod}) • {matchedLoc?.industrialZones[0] || currentCity.name}
        </div>
      </div>

      {matchedLoc && (
        <Link
          href={`/${matchedLoc.slug}/${tradeUrlSlug}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gold hover:bg-amber-400 text-navy font-extrabold text-xs shrink-0 transition"
        >
          <span suppressHydrationWarning>
            View {matchedLoc.cityDisplay} {tradeName}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  );
}

// ─── 2. Reactive City × Trade Hub Directory + State Wage Highlighter ──────────
export function ItiDynamicTradeHubDirectory({
  tradeName,
  tradeUrlSlug,
  skillTier,
}: {
  tradeName: string;
  tradeUrlSlug: string;
  skillTier: "skilled" | "highlySkilled";
}) {
  const { currentCity, setIsCityModalOpen } = useCity();

  // Prioritize locations matching user's active city -> active state -> Wave 1 hubs
  const sortedLocations = React.useMemo(() => {
    const score = (loc: ItiLocationNode) => {
      if (loc.slug === currentCity.slug) return 300;
      if (loc.stateSlug === currentCity.stateSlug) return 200 - loc.wave * 10;
      if (loc.wave === 1) return 100;
      if (loc.wave === 2) return 50;
      return 10;
    };
    return [...ITI_LOCATIONS].sort((a, b) => score(b) - score(a)).slice(0, 24);
  }, [currentCity.slug, currentCity.stateSlug]);

  // Include active state benchmark + top priority states (WB, KA, MH, Delhi NCR)
  const benchmarks = React.useMemo(() => {
    const baseStates = ["west-bengal", "karnataka", "maharashtra", "delhi"];
    const uniqueStates = baseStates.includes(currentCity.stateSlug)
      ? [currentCity.stateSlug, ...baseStates.filter((s) => s !== currentCity.stateSlug)]
      : [currentCity.stateSlug, ...baseStates];
    return uniqueStates.map((s) => computeItiIndicativeRate(s, skillTier));
  }, [currentCity.stateSlug, skillTier]);

  return (
    <div className="space-y-12">
      {/* Multi-State Wage Comparison (Active State First & Highlighted) */}
      <div className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="max-w-3xl">
            <p className="section-label">Statutory Wage Parity</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
              2026–27 State Skilled Wage Benchmarks for {tradeName}
            </h2>
            <p suppressHydrationWarning className="text-slate-600 text-sm sm:text-base mt-1">
              Prioritized for <strong className="text-navy">{currentCity.name === currentCity.state ? currentCity.name : `${currentCity.name}, ${currentCity.state}`}</strong> — indicative Base + VDA prior to EPF (13%), ESIC (3.25% / WC 2%), Bonus (8.33%) &amp; Gratuity (4.81%).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCityModalOpen(true)}
            className="text-xs font-bold px-3.5 py-2 rounded-lg bg-sky-50 border border-sky-200 text-sky-800 hover:bg-sky-100 transition cursor-pointer shrink-0"
          >
            Switch Active State
          </button>
        </div>

        <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100 text-navy font-bold">
              <tr>
                <th className="py-3.5 px-4">State</th>
                <th className="py-3.5 px-4">Skilled Min Monthly</th>
                <th className="py-3.5 px-4">Highly Skilled Min Monthly</th>
                <th className="py-3.5 px-4">NCVT / State Board</th>
                <th className="py-3.5 px-4">State Hub</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {benchmarks.map((item) => {
                const isActive = item.benchmark.stateSlug === currentCity.stateSlug;
                return (
                  <tr
                    key={item.benchmark.stateSlug}
                    className={isActive ? "bg-sky-50/90" : "hover:bg-slate-50"}
                  >
                    <td className="py-3.5 px-4 font-bold text-navy">
                      <span className="inline-flex items-center gap-2">
                        {item.benchmark.state}
                        {isActive && (
                          <span suppressHydrationWarning className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-navy text-white">
                            Active Region
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-emerald-700">
                      ₹{item.benchmark.skilledMonthly.toLocaleString("en-IN")}/mo
                    </td>
                    <td className="py-3.5 px-4 font-bold text-sky-800">
                      ₹{item.benchmark.highlySkilledMonthly.toLocaleString("en-IN")}/mo
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{item.benchmark.itiBoardName}</td>
                    <td className="py-3.5 px-4">
                      <Link
                        href={`/locations/${item.benchmark.stateSlug}/iti-manpower`}
                        className="text-sky-700 font-bold hover:underline inline-flex items-center gap-1"
                      >
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* City × Trade Deployment Directory (Active State First) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-sky-600" />
            <h2 className="text-navy text-2xl font-roboto font-black">
              Deploy {tradeName} Manpower Across {currentCity.state} &amp; Pan-India Hubs
            </h2>
          </div>
          <Link
            href={`/locations/${currentCity.stateSlug}/iti-manpower`}
            className="text-xs font-bold text-sky-700 hover:underline"
          >
            All {currentCity.state} ITI Clusters →
          </Link>
        </div>
        <p suppressHydrationWarning className="text-slate-600 text-sm mb-5">
          Prioritizing <strong className="text-navy">{currentCity.state}</strong> corridors around{" "}
          <strong>{currentCity.name}</strong> plus national manufacturing belts:
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {sortedLocations.map((loc) => {
            const isLocal = loc.stateSlug === currentCity.stateSlug;
            return (
              <Link
                key={loc.slug}
                href={`/${loc.slug}/${tradeUrlSlug}`}
                className={`p-3.5 rounded-xl border transition flex items-center justify-between gap-2 ${
                  isLocal
                    ? "border-sky-300 bg-sky-50/70 hover:bg-sky-50 shadow-xs"
                    : "border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-400"
                }`}
              >
                <div>
                  <div className="font-bold text-navy text-xs sm:text-sm flex items-center gap-1.5">
                    <span>{loc.cityDisplay}</span>
                    {loc.slug === currentCity.slug && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500">{loc.state}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-600 shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── 3. Reactive National Pillar Regional Priority Grid ───────────────────────
export function ItiPillarRegionalShowcase() {
  const { currentCity, regionConfig } = useCity();
  const activeBenchmark = computeItiIndicativeRate(currentCity.stateSlug, "skilled");

  const sortedStates = React.useMemo(() => {
    const all = getItiStatesSummary();
    return [...all].sort((a, b) => {
      if (a.stateSlug === currentCity.stateSlug) return -1;
      if (b.stateSlug === currentCity.stateSlug) return 1;
      return b.hubs.length - a.hubs.length;
    });
  }, [currentCity.stateSlug]);

  const sortedZoneHubs = React.useMemo(() => {
    const all = getItiZoneHubs();
    return [...all]
      .sort((a, b) => {
        const aLocal = a.stateSlug === currentCity.stateSlug ? 1 : 0;
        const bLocal = b.stateSlug === currentCity.stateSlug ? 1 : 0;
        return bLocal - aLocal;
      })
      .slice(0, 12);
  }, [currentCity.stateSlug]);

  const orderedWages = React.useMemo(() => {
    const all = getAllItiWageBenchmarks();
    const active = all.find((w) => w.stateSlug === currentCity.stateSlug);
    const others = all.filter((w) => w.stateSlug !== currentCity.stateSlug).slice(0, 7);
    return active ? [active, ...others] : all.slice(0, 8);
  }, [currentCity.stateSlug]);

  return (
    <div className="space-y-12">
      {/* State Hubs Grid (Active State First) */}
      <div className="space-y-6">
        <div className="max-w-3xl">
          <p className="section-label">Pan-India Geographic Coverage</p>
          <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
            State ITI Manpower Hubs — Starting With <span className="text-sky">{currentCity.state}</span>
          </h2>
          <p suppressHydrationWarning className="text-slate-600 text-sm sm:text-base mt-1">
            Live desk for <strong className="text-navy">{currentCity.name === currentCity.state ? currentCity.name : `${currentCity.name}, ${currentCity.state}`}</strong>: {regionConfig.commandDeskTitle} (SLA: {regionConfig.mobilizationSla}).
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedStates.map((st) => {
            const isLocal = st.stateSlug === currentCity.stateSlug;
            return (
              <Link
                key={st.stateSlug}
                href={`/locations/${st.stateSlug}/iti-manpower`}
                className={`p-5 rounded-2xl border transition flex items-start justify-between gap-3 ${
                  isLocal
                    ? "bg-sky-50/90 border-sky-400 shadow-sm"
                    : "bg-white border-slate-200 hover:border-sky-400 hover:shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-roboto font-black text-navy text-base">
                      {st.state} ITI Hub
                    </span>
                    {isLocal && (
                      <span suppressHydrationWarning className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-navy text-white">
                        Your Region
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {st.hubs.length} Industrial Clusters (
                    {st.hubs.slice(0, 3).map((h) => h.cityDisplay).join(", ")})
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
              </Link>
            );
          })}
        </div>

        <div>
          <h3 className="font-roboto font-bold text-navy text-xl mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-sky-600" />
            Dedicated Industrial Zone Pages ({currentCity.state} &amp; National Corridors)
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {sortedZoneHubs.map((z) => (
              <Link
                key={z.slug}
                href={`/industrial-zones/${z.zoneHubSlug}-manpower`}
                className={`p-3.5 rounded-xl border transition ${
                  z.stateSlug === currentCity.stateSlug
                    ? "bg-amber-50/70 border-amber-300"
                    : "bg-white border-slate-200 hover:border-sky-400"
                }`}
              >
                <div className="font-bold text-navy text-xs sm:text-sm">{z.name}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{z.state}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Multi-State Wage Matrix (Active State First) */}
      <div className="space-y-5">
        <div className="max-w-3xl">
          <p className="section-label">2026–27 Compliance Matrix</p>
          <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
            {currentCity.state} &amp; National Statutory Wage Benchmarks
          </h2>
          <p suppressHydrationWarning className="text-slate-600 text-sm mt-1">
            Active jurisdiction: <strong>{activeBenchmark.benchmark.authorityName}</strong> ({activeBenchmark.benchmark.effectivePeriod}).
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="py-3.5 px-4">State</th>
                <th className="py-3.5 px-4">Skilled Min Monthly</th>
                <th className="py-3.5 px-4">Highly Skilled Min</th>
                <th className="py-3.5 px-4">NCVT / State Board</th>
                <th className="py-3.5 px-4">Statutory Period</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {orderedWages.map((w) => {
                const isLocal = w.stateSlug === currentCity.stateSlug;
                return (
                  <tr key={w.stateSlug} className={isLocal ? "bg-sky-50/90" : "hover:bg-slate-50"}>
                    <td className="py-3.5 px-4 font-bold text-navy">
                      <Link href={`/locations/${w.stateSlug}/iti-manpower`} className="hover:underline inline-flex items-center gap-2">
                        <span>{w.state}</span>
                        {isLocal && (
                          <span suppressHydrationWarning className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-navy text-white">
                            Active
                          </span>
                        )}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-emerald-700">₹{w.skilledMonthly.toLocaleString("en-IN")}</td>
                    <td className="py-3.5 px-4 font-bold text-sky-800">₹{w.highlySkilledMonthly.toLocaleString("en-IN")}</td>
                    <td className="py-3.5 px-4 text-slate-600">{w.itiBoardName}</td>
                    <td className="py-3.5 px-4 text-slate-500">{w.effectivePeriod}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── 4. Live Active State Wage Spotlight for 2026-27 Authority Index ──────────
export function ItiDynamicWageIndexSpotlight() {
  const { currentCity, setIsCityModalOpen } = useCity();
  const skilled = computeItiIndicativeRate(currentCity.stateSlug, "skilled");
  const highlySkilled = computeItiIndicativeRate(currentCity.stateSlug, "highlySkilled");
  const nearestOffice =
    siteConfig.offices.find((o) => o.id === "karnataka-bengaluru" && currentCity.stateSlug === "karnataka") ||
    siteConfig.offices[0];

  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white space-y-4 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-gold font-bold text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          Live Statutory Snapshot for {currentCity.name === currentCity.state ? currentCity.name : `${currentCity.name}, ${currentCity.state}`}
        </div>
        <button
          type="button"
          onClick={() => setIsCityModalOpen(true)}
          className="text-xs font-bold px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 cursor-pointer transition"
        >
          Switch City / State
        </button>
      </div>

      <p suppressHydrationWarning className="text-xs sm:text-sm text-sky-100 leading-relaxed">
        <strong>{skilled.benchmark.authorityName}</strong> ({skilled.benchmark.effectivePeriod}) • {skilled.benchmark.zoneLabel}. Nearest Hub Desk: {nearestOffice.shortLabel} (
        <a
          href={nearestOffice.gbpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold font-bold underline hover:text-white transition-colors"
        >
          Verified Google Profile →
        </a>
        ).
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
          <div className="text-[11px] text-sky-200 uppercase font-bold">Skilled Base + VDA</div>
          <div suppressHydrationWarning className="text-xl font-black text-white mt-0.5">
            ₹{skilled.baseMonthly.toLocaleString("en-IN")}/mo
          </div>
          <div className="text-[11px] text-emerald-300 mt-0.5">₹{skilled.dailyRate}/day</div>
        </div>
        <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
          <div className="text-[11px] text-sky-200 uppercase font-bold">Skilled Statutory Floor</div>
          <div suppressHydrationWarning className="text-xl font-black text-gold mt-0.5">
            ₹{skilled.statutorySubtotal.toLocaleString("en-IN")}/mo
          </div>
          <div className="text-[11px] text-sky-100 mt-0.5">
            Inc. EPF 13% + {skilled.usesWcFallback ? "WC 2%" : "ESIC 3.25%"} + Bonus
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
          <div className="text-[11px] text-sky-200 uppercase font-bold">Highly Skilled Base</div>
          <div suppressHydrationWarning className="text-xl font-black text-white mt-0.5">
            ₹{highlySkilled.baseMonthly.toLocaleString("en-IN")}/mo
          </div>
          <div className="text-[11px] text-emerald-300 mt-0.5">₹{highlySkilled.dailyRate}/day</div>
        </div>
        <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 flex flex-col justify-between">
          <div className="text-[11px] text-sky-200 uppercase font-bold">Verification Board</div>
          <div suppressHydrationWarning className="text-xs font-bold text-white mt-1 leading-snug">
            {skilled.benchmark.itiBoardName}
          </div>
          <Link
            href={`/locations/${currentCity.stateSlug}/iti-manpower`}
            className="text-[11px] font-bold text-gold hover:underline mt-1 inline-flex items-center gap-1"
          >
            <CheckCircle2 className="w-3 h-3" /> {currentCity.state} ITI Hub →
          </Link>
        </div>
      </div>
    </div>
  );
}
