// src/lib/karnataka/scope.ts
// ============================================================
// ACS — Karnataka Scope, Allowlists & Independently Reversible Server Gates (KA-01)
//
// Two strictly separate decisions:
//   1. Page scope     → explicit manifest membership + authoritative source record match.
//   2. Enquiry scope  → server-validated versioned `ka-v1` deployment worksite & service.
//
// NEVER matches on substring, guessed PIN, browser city, IP, referrer, query string,
// cookie, forwarded header, or untrusted region flag.
// Pure module: zero mutation of shared singletons, caches, or global city state.
// ============================================================

export type KaGateMode = "off" | "pilot" | "expanded";

export interface KaFeatureFlags {
  /** Independent accuracy/eligibility repairs (parks, matrix, guarding exclusion, publication gate). */
  kaAccuracy: boolean;
  /** Content & metadata mode for the 16 approved hub/service/corridor pages. */
  kaContentMode: KaGateMode;
  /** Scoped KA buyer intake UI & versioned server contract (`ka-v1`). Default OFF until external backend receipt verified. */
  kaIntakeMode: KaGateMode;
  /** Single-path consent-aware KA analytics adapter (`ka_*`). Default OFF. */
  kaMeasurement: boolean;
  /** Generated search artifact alignment (sitemaps, llms). */
  kaGeneratedArtifacts: boolean;
  /** Optional P2 ScopeEstimator (no unverified pricing, no Zone 1 default). Default OFF. */
  kaScopeEstimator: boolean;
}

function parseMode(val: string | undefined, fallback: KaGateMode): KaGateMode {
  const norm = (val || "").toLowerCase().trim();
  if (norm === "off" || norm === "pilot" || norm === "expanded") return norm;
  return fallback;
}

function parseBool(val: string | undefined, fallback: boolean): boolean {
  if (val === undefined || val === "") return fallback;
  const norm = val.toLowerCase().trim();
  if (norm === "true" || norm === "1" || norm === "on") return true;
  if (norm === "false" || norm === "0" || norm === "off") return false;
  return fallback;
}

/**
 * Resolve server-side Karnataka feature gates from environment.
 * Safe defaults:
 *  - Accuracy fixes ON (prevents WB wages/links & blocked guarding claims on KA)
 *  - Content/Metadata mode EXPANDED (all 16 reviewed pages)
 *  - New durable intake `ka-v1` OFF by default until external backend receipt contract is verified
 *  - New measurement & P2 ScopeEstimator OFF by default
 */
export function getKaFeatureFlags(
  env: Record<string, string | undefined> = process.env
): Readonly<KaFeatureFlags> {
  return Object.freeze({
    kaAccuracy: parseBool(env.KA_ACCURACY_ENABLED, true),
    kaContentMode: parseMode(env.KA_CONTENT_MODE, "expanded"),
    kaIntakeMode: parseMode(env.KA_INTAKE_MODE, "off"),
    kaMeasurement: parseBool(env.KA_MEASUREMENT_ENABLED, false),
    kaGeneratedArtifacts: parseBool(env.KA_GENERATED_ARTIFACTS_ENABLED, true),
    kaScopeEstimator: parseBool(env.KA_SCOPE_ESTIMATOR_ENABLED, false),
  });
}

/**
 * Six guarding service slugs excluded from Karnataka promotional content & links
 * matching the read-only HTTP 410 policy in `src/proxy.ts`.
 */
export const KA_BLOCKED_GUARD_SERVICE_SLUGS: ReadonlySet<string> = new Set([
  "security-guard",
  "armed-guard",
  "night-patrol",
  "executive-protection",
  "event-security",
  "industrial-security",
]);

/**
 * Two-page pilot allowlist for the scoped KA buyer intake & initial content rollouts.
 */
export const KA_PILOT_PATHS: ReadonlySet<string> = new Set([
  "/bengaluru/warehouse-manpower",
  "/bengaluru/whitefield-hoskote-malur",
]);

export type KaCommercialKind = "hub" | "service" | "corridor";

export interface KaCommercialManifestEntry {
  id: string;
  path: string;
  kind: KaCommercialKind;
  wave: "pilot" | "expanded";
}

/**
 * Exact 16 approved commercial routes (1 hub + 8 services + 7 corridors).
 * Mixed routes like `/bengaluru/ex-servicemen-manpower` are intentionally EXCLUDED.
 */
export const KA_APPROVED_COMMERCIAL_PAGES: readonly KaCommercialManifestEntry[] = Object.freeze([
  { id: "bengaluru-hub", path: "/bengaluru-manpower-facility-management", kind: "hub", wave: "expanded" },
  { id: "blr-svc-manpower-supply", path: "/bengaluru/manpower-supply", kind: "service", wave: "expanded" },
  { id: "blr-svc-contract-labour", path: "/bengaluru/contract-labour-supply", kind: "service", wave: "expanded" },
  { id: "blr-svc-factory-manpower", path: "/bengaluru/factory-manpower", kind: "service", wave: "expanded" },
  { id: "blr-svc-warehouse-manpower", path: "/bengaluru/warehouse-manpower", kind: "service", wave: "pilot" },
  { id: "blr-svc-hamali", path: "/bengaluru/loading-unloading-hamali", kind: "service", wave: "expanded" },
  { id: "blr-svc-facility-mgmt", path: "/bengaluru/facility-management", kind: "service", wave: "expanded" },
  { id: "blr-svc-housekeeping", path: "/bengaluru/housekeeping-services", kind: "service", wave: "expanded" },
  { id: "blr-svc-mep-techs", path: "/bengaluru/mep-technicians", kind: "service", wave: "expanded" },
  { id: "blr-cor-peenya-nelamangala", path: "/bengaluru/peenya-nelamangala", kind: "corridor", wave: "expanded" },
  { id: "blr-cor-bommasandra-jigani-chandapura", path: "/bengaluru/bommasandra-jigani-chandapura", kind: "corridor", wave: "expanded" },
  { id: "blr-cor-whitefield-hoskote-malur", path: "/bengaluru/whitefield-hoskote-malur", kind: "corridor", wave: "pilot" },
  { id: "blr-cor-hsr-orr-bellandur", path: "/bengaluru/hsr-layout-orr-bellandur", kind: "corridor", wave: "expanded" },
  { id: "blr-cor-ecity-bommanahalli", path: "/bengaluru/electronic-city-bommanahalli", kind: "corridor", wave: "expanded" },
  { id: "blr-cor-devanahalli-aerospace", path: "/bengaluru/devanahalli-kiadb-aerospace", kind: "corridor", wave: "expanded" },
  { id: "blr-cor-bidadi-harohalli", path: "/bengaluru/bidadi-harohalli", kind: "corridor", wave: "expanded" },
]);

const KA_COMMERCIAL_BY_ID = new Map(KA_APPROVED_COMMERCIAL_PAGES.map((e) => [e.id, e]));
const KA_COMMERCIAL_BY_PATH = new Map(KA_APPROVED_COMMERCIAL_PAGES.map((e) => [e.path, e]));

/**
 * Mixed / ambiguous routes explicitly kept OUT of the 16-page commercial sales pilot.
 */
export const KA_EXCLUDED_MIXED_PATHS: ReadonlySet<string> = new Set([
  "/bengaluru/ex-servicemen-manpower",
  "/services/ex-servicemen-manpower-india",
  "/kolkata/ex-servicemen-security-guards",
  "/jobs",
  "/jobs/bengaluru-loader-unloader-warehouse",
  "/careers",
  "/rate-card-calculator",
  "/sitemap-talent.xml",
]);

/**
 * Reviewed canonical Karnataka corridor slugs from `src/lib/corridors.ts`.
 */
export const KA_CORRIDOR_SLUGS: ReadonlySet<string> = new Set([
  "bengaluru-tumakuru-mega-manufacturing-axis",
  "bengaluru-airport-kolar-aerospace-corridor",
  "mysuru-bidadi-auto-precision-corridor",
  "bmic-dharwad-belagavi-economic-node",
  "ballari-chitradurga-steel-minerals-belt",
]);

/**
 * Reviewed Karnataka industrial park slugs (cross-checked against `KARNATAKA_INDUSTRIAL_PARKS`).
 */
export const KA_INDUSTRIAL_PARK_SLUGS: ReadonlySet<string> = new Set([
  "peenya-industrial-area",
  "devanahalli-aerospace-park",
  "vasanthanarasapura-industrial-park",
  "bidadi-industrial-area",
  "bommasandra-jigani-complex",
  "narasapura-industrial-area",
  "dharwad-bmic-mega-cluster",
  "baikampady-industrial-area",
]);

/**
 * Reviewed supporting Karnataka single-service pages (KA-09 differentiated intent).
 */
export const KA_SUPPORTING_SERVICE_SLUGS: ReadonlySet<string> = new Set([
  "blue-collar-manpower-bengaluru",
  "industrial-housekeeping-bengaluru",
  "warehouse-logistics-manpower-bengaluru",
  "mep-utility-maintenance-bengaluru",
  "contract-staffing-compliance-karnataka",
]);

export function normalizeCanonicalPath(rawPath: string): string {
  if (!rawPath) return "";
  const clean = rawPath.split("?")[0].split("#")[0].trim();
  if (clean.length > 1 && clean.endsWith("/")) return clean.slice(0, -1);
  return clean;
}

export function isKaBlockedGuardService(serviceSlug: string | undefined | null): boolean {
  if (!serviceSlug) return false;
  return KA_BLOCKED_GUARD_SERVICE_SLUGS.has(serviceSlug.toLowerCase().trim());
}

export function isKaParkSlug(slug: string | undefined | null): boolean {
  if (!slug) return false;
  return KA_INDUSTRIAL_PARK_SLUGS.has(slug.toLowerCase().trim());
}

export function isKaCorridorSlug(slug: string | undefined | null): boolean {
  if (!slug) return false;
  return KA_CORRIDOR_SLUGS.has(slug.toLowerCase().trim());
}

export function isKaCityRecord(city: { stateSlug?: string; state?: string } | null | undefined): boolean {
  if (!city) return false;
  if (city.stateSlug === "karnataka") return true;
  return (city.state || "").toLowerCase().trim() === "karnataka";
}

/**
 * Dual-key check required by KA-01: explicit manifest membership AND authoritative region match.
 */
export function isKaCommercialPageEligible(params: {
  id?: string | null;
  path?: string | null;
  region?: string | null;
}): KaCommercialManifestEntry | null {
  if (params.region !== "karnataka") return null;
  const path = params.path ? normalizeCanonicalPath(params.path) : "";
  if (path && KA_EXCLUDED_MIXED_PATHS.has(path)) return null;

  const byId = params.id ? KA_COMMERCIAL_BY_ID.get(params.id) : undefined;
  const byPath = path ? KA_COMMERCIAL_BY_PATH.get(path) : undefined;
  if (byId && byPath && byId.id === byPath.id) return byId;
  if (byId && !path) return byId;
  return null;
}

export function isKaModeActiveForPath(mode: KaGateMode, path: string): boolean {
  const norm = normalizeCanonicalPath(path);
  if (mode === "off") return false;
  if (KA_EXCLUDED_MIXED_PATHS.has(norm)) return false;
  if (!KA_COMMERCIAL_BY_PATH.has(norm)) return false;
  if (mode === "pilot") return KA_PILOT_PATHS.has(norm);
  return true;
}

export function isKaContentEnabledForPage(
  params: { id?: string | null; path?: string | null; region?: string | null },
  flags: KaFeatureFlags = getKaFeatureFlags()
): boolean {
  const entry = isKaCommercialPageEligible(params);
  if (!entry) return false;
  return isKaModeActiveForPath(flags.kaContentMode, entry.path);
}

export function isKaIntakeUiEnabledForPage(
  params: { id?: string | null; path?: string | null; region?: string | null },
  flags: KaFeatureFlags = getKaFeatureFlags()
): boolean {
  const entry = isKaCommercialPageEligible(params);
  if (!entry) return false;
  return isKaModeActiveForPath(flags.kaIntakeMode, entry.path);
}

export function isKaSupportingServiceSlug(slug: string | undefined | null): boolean {
  if (!slug) return false;
  return KA_SUPPORTING_SERVICE_SLUGS.has(slug.toLowerCase().trim());
}
