"use client";

// src/components/karnataka/ScopeEstimator.tsx
// ============================================================
// ACS — Conditional P2 Karnataka Non-Numeric Scope Planner (KA-18)
//
// Strictly DEFAULT OFF (`KA_SCOPE_ESTIMATOR_ENABLED=false`).
// Never mutates or replaces `src/components/calculator/RateCardCalculator.tsx`.
// Contains ZERO Zone 1 fallback and ZERO unverified pricing.
// ============================================================

import { useState } from "react";

interface ScopeEstimatorProps {
  enabled: boolean;
}

const TRACKS = {
  warehouse: {
    label: "Warehouse (Picking / Packing)",
    items: ["Morning shift pickers & packers", "Second-shift dispatch clearing", "Weekend / peak cover line", "Scanner familiarity & supervisor"],
  },
  factory: {
    label: "Factory Production Line",
    items: ["Material movement helpers", "Packing stations", "Machine operators (trained & authorised)", "Induction & PPE responsibilities"],
  },
  housekeeping: {
    label: "Recurring Housekeeping",
    items: ["Routine washroom & floor rounds", "Late cafeteria / peak hours", "Periodic machine cleaning", "Chemicals, tools & consumables owner"],
  },
  mep: {
    label: "MEP & Technical Support",
    items: ["Asset register & operating hours", "On-shift vs. preventive visits", "Breakdown escalation owner", "Tools, spares & exclusions list"],
  },
} as const;

type TrackKey = keyof typeof TRACKS;

export default function ScopeEstimator({ enabled }: ScopeEstimatorProps) {
  const [track, setTrack] = useState<TrackKey>("warehouse");
  const [shifts, setShifts] = useState("2");
  const [areaOrVolume, setAreaOrVolume] = useState("");

  if (!enabled) return null;

  const selected = TRACKS[track];

  return (
    <section
      aria-label="Karnataka scope planner"
      className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4"
    >
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
          Scope Planner (No Unverified Rates)
        </p>
        <h3 className="text-lg font-black text-navy mt-1">
          Build Your Role &amp; Shift Checklist Before Requesting a Quote
        </h3>
        <p className="text-xs text-slate-600 mt-1">
          Organises tasks by shift without assuming a wage zone or price. Confirm your exact
          Karnataka worksite in the proposal request.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <label className="text-xs font-bold text-slate-700">
          Work track
          <select
            value={track}
            onChange={(e) => setTrack(e.target.value as TrackKey)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal"
          >
            {(Object.keys(TRACKS) as TrackKey[]).map((k) => (
              <option key={k} value={k}>
                {TRACKS[k].label}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-bold text-slate-700">
          Shifts per day
          <select
            value={shifts}
            onChange={(e) => setShifts(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal"
          >
            <option value="1">1 shift</option>
            <option value="2">2 shifts</option>
            <option value="3">3 shifts</option>
          </select>
        </label>

        <label className="text-xs font-bold text-slate-700">
          Daily volume / floor area
          <input
            type="text"
            value={areaOrVolume}
            onChange={(e) => setAreaOrVolume(e.target.value)}
            placeholder="Optional — e.g. orders or sq ft"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal"
          />
        </label>
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-4">
        <p className="text-xs font-bold text-navy mb-2">
          Items to confirm for {selected.label} ({shifts} {shifts === "1" ? "shift" : "shifts"}
          {areaOrVolume.trim() ? ` · ${areaOrVolume.trim()}` : ""}):
        </p>
        <ul className="grid sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
          {selected.items.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
