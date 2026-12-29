"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import { usePathname } from "next/navigation";
import { ACS_CITIES, type ACSCity } from "@/lib/cities";
import {
  getRegionalExperience,
  type RegionalExperienceConfig,
} from "@/lib/regionalExperience";
import {
  getItiLocationBySlug,
  getItiLocationByZoneParam,
} from "@/lib/data/iti-locations";

export interface CityContextValue {
  currentCity: ACSCity;
  regionConfig: RegionalExperienceConfig;
  isDetecting: boolean;
  hasDetected: boolean;
  setCity: (cityInput: string | ACSCity, isManual?: boolean) => void;
  detectLocation: (forceFresh?: boolean) => Promise<ACSCity>;
  isCityModalOpen: boolean;
  setIsCityModalOpen: (open: boolean) => void;
}

const CityContext = createContext<CityContextValue | null>(null);

export const DEFAULT_CITY: ACSCity = {
  name: "India",
  slug: "india",
  state: "India",
  stateSlug: "india",
  tier: 1,
};

const DEFAULT_REGION_CONFIG = getRegionalExperience(DEFAULT_CITY);

const SESSION_CITY_KEY = "acs_session_city";
const STORAGE_CITY_KEY = "acs_user_city";
const COOKIE_CITY_KEY = "acs_city";
const COOKIE_SOURCE_KEY = "acs_city_source";

const WB_CORRIDOR_SLUGS = new Set([
  "dankuni-hooghly-industrial-belt",
  "haldia-petrochemical-port-industrial-zone",
  "durgapur-asansol-heavy-industrial-belt",
  "kolkata-it-data-center-corridor-sector-v-new-town",
]);

const NON_WB_CORRIDOR_MAP: Record<string, ACSCity> = {
  bhubaneswar: { name: "Bhubaneswar", slug: "bhubaneswar", state: "Odisha", stateSlug: "odisha", tier: 2 },
  jamshedpur: { name: "Jamshedpur", slug: "jamshedpur", state: "Jharkhand", stateSlug: "jharkhand", tier: 2 },
  ranchi: { name: "Ranchi", slug: "ranchi", state: "Jharkhand", stateSlug: "jharkhand", tier: 2 },
  guwahati: { name: "Guwahati", slug: "guwahati", state: "Assam", stateSlug: "assam", tier: 2 },
  "pune-chakan-talegaon-auto-axis": { name: "Pune", slug: "pune", state: "Maharashtra", stateSlug: "maharashtra", tier: 1 },
  "mumbai-thane-raigad-jnpt-corridor": { name: "Mumbai", slug: "mumbai", state: "Maharashtra", stateSlug: "maharashtra", tier: 1 },
  "aurangabad-auric-dmic-corridor": { name: "Aurangabad", slug: "aurangabad", state: "Maharashtra", stateSlug: "maharashtra", tier: 2 },
  "nagpur-vidarbha-heavy-logistics-corridor": { name: "Nagpur", slug: "nagpur", state: "Maharashtra", stateSlug: "maharashtra", tier: 2 },
  "nashik-ambad-precision-engineering-corridor": { name: "Nashik", slug: "nashik", state: "Maharashtra", stateSlug: "maharashtra", tier: 2 },
  "bengaluru-tumakuru-mega-manufacturing-axis": { name: "Bengaluru", slug: "bengaluru", state: "Karnataka", stateSlug: "karnataka", tier: 1 },
  "bengaluru-airport-kolar-aerospace-corridor": { name: "Bengaluru", slug: "bengaluru", state: "Karnataka", stateSlug: "karnataka", tier: 1 },
  "mysuru-bidadi-auto-precision-corridor": { name: "Mysuru", slug: "mysuru", state: "Karnataka", stateSlug: "karnataka", tier: 2 },
  "bmic-dharwad-belagavi-economic-node": { name: "Dharwad", slug: "dharwad", state: "Karnataka", stateSlug: "karnataka", tier: 2 },
  "ballari-chitradurga-steel-minerals-belt": { name: "Ballari", slug: "ballari", state: "Karnataka", stateSlug: "karnataka", tier: 2 },
};

const WB_PARK_SLUGS = new Set([
  "esr-uluberia",
  "sfa-dankuni",
  "transindia-dankuni",
  "panagarh-industrial-park",
  "vidyasagar-industrial-park",
  "bantala-leather-complex",
  "falta-sez",
  "barjora-industrial-park",
]);

const NON_WB_PARK_MAP: Record<string, ACSCity> = {
  "chakan-midc": { name: "Pune", slug: "pune", state: "Maharashtra", stateSlug: "maharashtra", tier: 1 },
  "butibori-five-star-midc": { name: "Nagpur", slug: "nagpur", state: "Maharashtra", stateSlug: "maharashtra", tier: 2 },
  "auric-shendra-bidkin": { name: "Aurangabad", slug: "aurangabad", state: "Maharashtra", stateSlug: "maharashtra", tier: 2 },
  "taloja-midc": { name: "Navi Mumbai", slug: "navi-mumbai", state: "Maharashtra", stateSlug: "maharashtra", tier: 1 },
  "ranjangaon-five-star-midc": { name: "Pune", slug: "pune", state: "Maharashtra", stateSlug: "maharashtra", tier: 1 },
  "kagal-five-star-midc": { name: "Kolhapur", slug: "kolhapur", state: "Maharashtra", stateSlug: "maharashtra", tier: 2 },
  "hinjawadi-infotech-park": { name: "Pune", slug: "pune", state: "Maharashtra", stateSlug: "maharashtra", tier: 1 },
  "tarapur-midc": { name: "Thane", slug: "thane", state: "Maharashtra", stateSlug: "maharashtra", tier: 2 },
  "peenya-industrial-area": { name: "Bengaluru", slug: "bengaluru", state: "Karnataka", stateSlug: "karnataka", tier: 1 },
  "devanahalli-aerospace-park": { name: "Bengaluru", slug: "bengaluru", state: "Karnataka", stateSlug: "karnataka", tier: 1 },
  "vasanthanarasapura-industrial-park": { name: "Tumakuru", slug: "tumakuru", state: "Karnataka", stateSlug: "karnataka", tier: 2 },
  "bidadi-industrial-area": { name: "Bengaluru", slug: "bengaluru", state: "Karnataka", stateSlug: "karnataka", tier: 1 },
  "bommasandra-jigani-complex": { name: "Bengaluru", slug: "bengaluru", state: "Karnataka", stateSlug: "karnataka", tier: 1 },
  "narasapura-industrial-area": { name: "Kolar", slug: "kolar", state: "Karnataka", stateSlug: "karnataka", tier: 2 },
  "dharwad-bmic-mega-cluster": { name: "Dharwad", slug: "dharwad", state: "Karnataka", stateSlug: "karnataka", tier: 2 },
  "baikampady-industrial-area": { name: "Mangaluru", slug: "mangaluru", state: "Karnataka", stateSlug: "karnataka", tier: 2 },
  "sri-city-industrial-park": { name: "Sri City", slug: "sri-city", state: "Andhra Pradesh", stateSlug: "andhra-pradesh", tier: 2 },
};

const KOLKATA_WB_CITY: ACSCity = {
  name: "Kolkata",
  slug: "kolkata",
  state: "West Bengal",
  stateSlug: "west-bengal",
  tier: 1,
};

// O(1) map for instantaneous lookup across all cities
const CITY_SLUG_MAP = new Map<string, ACSCity>();
for (const c of ACS_CITIES) {
  CITY_SLUG_MAP.set(c.slug.toLowerCase(), c);
  if (c.aliases) {
    for (const a of c.aliases) {
      const aliasSlug = a.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      if (!CITY_SLUG_MAP.has(aliasSlug)) {
        CITY_SLUG_MAP.set(aliasSlug, c);
      }
    }
  }
}

// Common Indian city / town name aliases & historical spellings
const CITY_ALIASES: Record<string, string> = {
  gurgaon: "gurugram",
  "gurugram-hr": "gurugram",
  "faridabad-hr": "faridabad",
  "noida-up": "noida",
  "ghaziabad-up": "ghaziabad",
  "greater noida west": "noida-extension",
  "greater-noida-west": "noida-extension",
  bangalore: "bengaluru",
  calcutta: "kolkata",
  bombay: "mumbai",
  madras: "chennai",
  barakpur: "barrackpore",
  "barrackpur ii": "barrackpore",
  "barrackpur-ii": "barrackpore",
  "barackpur-ii": "barrackpore",
  "north 24 parganas": "barrackpore",
  poona: "pune",
  cochin: "kochi",
  trivandrum: "thiruvananthapuram",
  baroda: "vadodara",
  vizag: "visakhapatnam",
  waltair: "visakhapatnam",
  belgaum: "belagavi",
  mysore: "mysuru",
  pondicherry: "puducherry",
  banaras: "varanasi",
  benares: "varanasi",
  allahabad: "prayagraj",
  orissa: "odisha",
  gauhati: "guwahati",
  simla: "shimla",
};

/**
 * Extract active city from current URL pathname
 * e.g. /services/security-guard/mumbai -> mumbai
 * e.g. /location/delhi -> delhi
 */
export function extractCityFromUrl(pathname: string | null): ACSCity | null {
  if (!pathname || typeof pathname !== "string") return null;
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  // Dedicated regional hubs & clusters (ensures stale cookies NEVER leak wrong phone)
  if (
    segments[0] === "bengaluru" ||
    segments[0] === "bengaluru-manpower-facility-management"
  ) {
    return (
      CITY_SLUG_MAP.get("bengaluru") || {
        name: "Bengaluru",
        slug: "bengaluru",
        state: "Karnataka",
        stateSlug: "karnataka",
        tier: 1,
      }
    );
  }

  if (
    segments[0] === "chennai" ||
    segments[0] === "chennai-sri-city-industrial-manpower"
  ) {
    return (
      CITY_SLUG_MAP.get("chennai") || {
        name: "Chennai",
        slug: "chennai",
        state: "Tamil Nadu",
        stateSlug: "tamil-nadu",
        tier: 1,
      }
    );
  }

  if (segments[0] === "sri-city") {
    return {
      name: "Sri City",
      slug: "sri-city",
      state: "Andhra Pradesh",
      stateSlug: "andhra-pradesh",
      tier: 2,
    };
  }

  if (
    segments[0] === "hyderabad" ||
    segments[0] === "hyderabad-manpower-facility-management"
  ) {
    return (
      CITY_SLUG_MAP.get("hyderabad") || {
        name: "Hyderabad",
        slug: "hyderabad",
        state: "Telangana",
        stateSlug: "telangana",
        tier: 1,
      }
    );
  }

  if (segments[0] === "kolkata-security-manpower-services") {
    return KOLKATA_WB_CITY;
  }

  // Pattern: /corridors/[slug]
  if (segments[0] === "corridors" && segments[1]) {
    const slug = segments[1].toLowerCase();
    if (WB_CORRIDOR_SLUGS.has(slug)) return KOLKATA_WB_CITY;
    if (NON_WB_CORRIDOR_MAP[slug]) return NON_WB_CORRIDOR_MAP[slug];
  }

  // Pattern: /industrial-parks/[slug]
  if (segments[0] === "industrial-parks" && segments[1]) {
    const slug = segments[1].toLowerCase();
    if (WB_PARK_SLUGS.has(slug)) return KOLKATA_WB_CITY;
    if (NON_WB_PARK_MAP[slug]) return NON_WB_PARK_MAP[slug];
  }

  // Pattern: /jobs or /jobs/[slug] (South India worker acquisition pages)
  if (segments[0] === "jobs") {
    const sub = (segments[1] || "").toLowerCase();
    if (sub.includes("sri-city")) {
      return { name: "Sri City", slug: "sri-city", state: "Andhra Pradesh", stateSlug: "andhra-pradesh", tier: 2 };
    }
    if (sub.includes("chennai")) {
      return CITY_SLUG_MAP.get("chennai") || { name: "Chennai", slug: "chennai", state: "Tamil Nadu", stateSlug: "tamil-nadu", tier: 1 };
    }
    if (sub.includes("hyderabad")) {
      return CITY_SLUG_MAP.get("hyderabad") || { name: "Hyderabad", slug: "hyderabad", state: "Telangana", stateSlug: "telangana", tier: 1 };
    }
    return CITY_SLUG_MAP.get("bengaluru") || { name: "Bengaluru", slug: "bengaluru", state: "Karnataka", stateSlug: "karnataka", tier: 1 };
  }

  // Pattern: /services/[slug]/[city]
  if (segments[0] === "services" && segments.length >= 3 && segments[2]) {
    let candidate = segments[2].toLowerCase();
    if (CITY_ALIASES[candidate]) {
      candidate = CITY_ALIASES[candidate];
    }
    if (CITY_SLUG_MAP.has(candidate)) {
      return CITY_SLUG_MAP.get(candidate)!;
    }
  }

  // Pattern: /location/[city] or /location/state/[state]
  if (segments[0] === "location" && segments[1]) {
    if (segments[1] === "state" && segments[2]) {
      const stateSlug = segments[2].toLowerCase();
      const stateHubCity =
        ACS_CITIES.find((c) => c.stateSlug === stateSlug && c.tier === 1) ||
        ACS_CITIES.find((c) => c.stateSlug === stateSlug);
      if (stateHubCity) return stateHubCity;
    } else if (segments[1] !== "state") {
      let candidate = segments[1].toLowerCase();
      if (CITY_ALIASES[candidate]) {
        candidate = CITY_ALIASES[candidate];
      }
      if (CITY_SLUG_MAP.has(candidate)) {
        return CITY_SLUG_MAP.get(candidate)!;
      }
    }
  }

  // Pattern: /locations/[state]/iti-manpower
  if (segments[0] === "locations" && segments[1] && segments[2] === "iti-manpower") {
    const stateSlug = segments[1].toLowerCase();
    const stateHubCity =
      ACS_CITIES.find((c) => c.stateSlug === stateSlug && c.tier === 1) ||
      ACS_CITIES.find((c) => c.stateSlug === stateSlug);
    if (stateHubCity) return stateHubCity;
  }

  // Pattern: /industrial-zones/[zone]
  if (segments[0] === "industrial-zones" && segments[1]) {
    const zoneNode = getItiLocationByZoneParam(segments[1]);
    if (zoneNode) {
      const mapped =
        CITY_SLUG_MAP.get(zoneNode.slug) ||
        ACS_CITIES.find((c) => c.stateSlug === zoneNode.stateSlug && c.tier === 1);
      if (mapped) return mapped;
    }
  }

  // Pattern: /[city]/iti-[trade]-manpower
  if (
    segments.length === 2 &&
    segments[1].startsWith("iti-") &&
    segments[1].endsWith("-manpower")
  ) {
    let candidate = segments[0].toLowerCase();
    if (CITY_ALIASES[candidate]) {
      candidate = CITY_ALIASES[candidate];
    }
    if (CITY_SLUG_MAP.has(candidate)) {
      return CITY_SLUG_MAP.get(candidate)!;
    }
    const itiLoc = getItiLocationBySlug(candidate);
    if (itiLoc) {
      return (
        CITY_SLUG_MAP.get(itiLoc.slug) || {
          name: itiLoc.cityDisplay,
          slug: itiLoc.slug,
          state: itiLoc.state,
          stateSlug: itiLoc.stateSlug,
          tier: itiLoc.wave === 1 ? 1 : 2,
        }
      );
    }
  }

  return null;
}

/**
 * Match a raw city name or state against our 828+ ACS_CITIES registry with alias resolution
 */
export function resolveCityConfig(
  rawCityName?: string | null,
  rawStateName?: string | null
): ACSCity | null {
  if (!rawCityName) return null;
  let clean = rawCityName.trim().toLowerCase();
  if (CITY_ALIASES[clean]) {
    clean = CITY_ALIASES[clean];
  }

  // 1. Try exact slug or name match
  const matched = ACS_CITIES.find(
    (c) =>
      c.name.toLowerCase() === clean ||
      c.slug.toLowerCase() === clean ||
      c.name.toLowerCase().includes(clean) ||
      clean.includes(c.name.toLowerCase())
  );

  if (matched) return matched;

  // 2. If outside known list, construct a clean city object
  const formattedName =
    rawCityName.charAt(0).toUpperCase() + rawCityName.slice(1).trim();
  const slug = rawCityName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return {
    name: formattedName,
    slug: slug || "india",
    state: rawStateName || "India",
    stateSlug: (rawStateName || "india").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    tier: 3,
  };
}

export function CityProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Hydration-safe initial city (URL > Default) to guarantee 100% match between server SSR and client hydration
  const [currentCity, setCurrentCity] = useState<ACSCity>(() => {
    const urlCity = extractCityFromUrl(pathname);
    if (urlCity) return urlCity;
    return DEFAULT_CITY;
  });

  const [isDetecting, setIsDetecting] = useState(false);
  const [hasDetected, setHasDetected] = useState(false);
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);
  const currentCityRef = useRef<ACSCity>(currentCity);
  currentCityRef.current = currentCity;

  // Set city with session and local storage persistence
  const setCity = useCallback((cityInput: string | ACSCity, isManual = true) => {
    if (!cityInput) return;

    let cityObj: ACSCity;
    if (typeof cityInput === "string") {
      cityObj = resolveCityConfig(cityInput) || {
        name: cityInput,
        slug: cityInput.toLowerCase().replace(/\s+/g, "-"),
        state: "India",
        stateSlug: "india",
        tier: 3,
      };
    } else {
      cityObj = {
        name: cityInput.name || "India",
        slug: cityInput.slug || "india",
        state: cityInput.state || "India",
        stateSlug: cityInput.stateSlug || "india",
        tier: cityInput.tier || 1,
      };
    }

    // Loop & redundant update guard
    if (
      currentCityRef.current &&
      currentCityRef.current.slug === cityObj.slug &&
      currentCityRef.current.stateSlug === cityObj.stateSlug &&
      currentCityRef.current.name.toLowerCase() === cityObj.name.toLowerCase()
    ) {
      return;
    }

    currentCityRef.current = cityObj;
    setCurrentCity(cityObj);

    if (typeof window !== "undefined") {
      try {
        if (isManual) {
          sessionStorage.setItem(SESSION_CITY_KEY, JSON.stringify(cityObj));
          localStorage.setItem(STORAGE_CITY_KEY, JSON.stringify(cityObj));
          document.cookie = `${COOKIE_SOURCE_KEY}=manual; path=/; max-age=2592000; SameSite=Lax`;
          document.cookie = `${COOKIE_CITY_KEY}=${encodeURIComponent(cityObj.slug)}; path=/; max-age=2592000; SameSite=Lax`;
        } else {
          // Auto-detected / URL city: do NOT overwrite an existing manual cookie source
          const existingSource = document.cookie
            .split("; ")
            .find((row) => row.startsWith(`${COOKIE_SOURCE_KEY}=`))
            ?.split("=")[1];
          if (existingSource !== "manual") {
            document.cookie = `${COOKIE_SOURCE_KEY}=auto; path=/; max-age=3600; SameSite=Lax`;
            document.cookie = `${COOKIE_CITY_KEY}=${encodeURIComponent(cityObj.slug)}; path=/; max-age=3600; SameSite=Lax`;
          }
        }
        window.dispatchEvent(
          new CustomEvent("acs:city_change", { detail: cityObj })
        );
      } catch {
        // Storage restricted
      }
    }
  }, []);

  // Reactively synchronize CityContext with URL location on route changes
  useEffect(() => {
    const urlCity = extractCityFromUrl(pathname);
    if (urlCity && urlCity.slug !== currentCityRef.current?.slug) {
      setCity(urlCity, false);
    }
  }, [pathname, setCity]);

  // Perform billing-safe, high-precision live auto-detection via internal /api/geocode (Google Maps + Free Fallbacks)
  const detectLocation = useCallback(
    async (forceFresh = false): Promise<ACSCity> => {
      if (typeof window === "undefined") return currentCityRef.current || DEFAULT_CITY;

      // GUARD: If URL already specifies a city and forceFresh is false, respect SEO route
      const activeUrlCity = extractCityFromUrl(window.location.pathname);
      if (activeUrlCity && !forceFresh) {
        setCity(activeUrlCity, false);
        setHasDetected(true);
        return activeUrlCity;
      }

      setIsDetecting(true);

      // Strategy 1: Prompt for browser location permission (HTML5 Geolocation)
      // Calls server-side /api/geocode with Google Maps Geocoding API
      const detectViaBrowserGeo = async (): Promise<ACSCity | null> => {
        if (!navigator.geolocation) return null;
        return new Promise((resolve) => {
          const timeout = setTimeout(() => resolve(null), 6000);
          navigator.geolocation.getCurrentPosition(
            async ({ coords }) => {
              clearTimeout(timeout);
              try {
                const res = await fetch(
                  `/api/geocode?lat=${coords.latitude}&lng=${coords.longitude}`
                );
                if (res.ok) {
                  const data = await res.json();
                  if (data?.success && data?.city) {
                    return resolve(data.city);
                  }
                }
              } catch (err) {
                console.warn("Browser GPS geocoding failed, falling back to server IP:", err);
              }
              resolve(null);
            },
            (err) => {
              clearTimeout(timeout);
              console.log("Browser geolocation not granted or unavailable:", err.message);
              resolve(null);
            },
            { timeout: 6000, maximumAge: 60000, enableHighAccuracy: true }
          );
        });
      };

      // Strategy 2: Server-side IP detection (Ad-blocker & CORS Proof)
      const detectViaServerIp = async (): Promise<ACSCity | null> => {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 4000);
          const res = await fetch("/api/geocode", { signal: controller.signal });
          clearTimeout(timer);
          if (res.ok) {
            const data = await res.json();
            if (data?.success && data?.city) {
              return data.city;
            }
          }
        } catch (err) {
          console.warn("Server IP detection error:", err);
        }
        return null;
      };

      try {
        if (forceFresh) {
          // Explicit user-triggered detection: prefer precise GPS first, IP fallback second
          const geoCity = await detectViaBrowserGeo();
          if (geoCity) {
            setCity(geoCity, true);
            return geoCity;
          }
          const ipCity = await detectViaServerIp();
          if (ipCity) {
            setCity(ipCity, true);
            return ipCity;
          }
        } else {
          // Automatic background detection on mount: fire fast IP detection immediately
          // (no 6-second stall waiting on a geolocation permission prompt)
          const ipCity = await detectViaServerIp();
          if (ipCity) {
            setCity(ipCity, false);
          }

          // Silently refine locality with GPS only if permission is already granted
          if (navigator.permissions?.query) {
            try {
              const perm = await navigator.permissions.query({ name: "geolocation" });
              if (perm.state === "granted") {
                const geoCity = await detectViaBrowserGeo();
                if (geoCity) {
                  setCity(geoCity, false);
                  return geoCity;
                }
              }
            } catch {
              // Permissions API unsupported; keep fast IP city
            }
          }
          if (ipCity) return ipCity;
        }
      } catch (err) {
        console.warn("Location auto-detection encountered an error:", err);
      } finally {
        setIsDetecting(false);
        setHasDetected(true);
      }

      return currentCityRef.current || DEFAULT_CITY;
    },
    [setCity]
  );

  // On first load, reload, or new session: automatically detect location and city precisely
  useEffect(() => {
    const handleCustomChange = (e: Event) => {
      const customEvent = e as CustomEvent<ACSCity>;
      if (
        customEvent?.detail?.slug &&
        customEvent.detail.slug !== currentCityRef.current?.slug
      ) {
        setCity(customEvent.detail, false);
      }
    };
    window.addEventListener("acs:city_change", handleCustomChange);

    // 1. If URL has a city/state (e.g. /bengaluru/*, /services/security-guard/mumbai), that route takes precedence
    const urlCity = extractCityFromUrl(window.location.pathname);
    if (urlCity) {
      setCity(urlCity, false);
      setHasDetected(true);
      return () => window.removeEventListener("acs:city_change", handleCustomChange);
    }

    // 2. Check if user already manually selected a city in this session or via manual cookie
    try {
      const sessionRaw = sessionStorage.getItem(SESSION_CITY_KEY);
      if (sessionRaw) {
        const parsed = JSON.parse(sessionRaw);
        if (parsed?.name && parsed?.slug) {
          setCity(parsed, false);
          setHasDetected(true);
          return () => window.removeEventListener("acs:city_change", handleCustomChange);
        }
      }
      const cookieParts = document.cookie.split("; ");
      const cookieSource = cookieParts
        .find((row) => row.startsWith(`${COOKIE_SOURCE_KEY}=`))
        ?.split("=")[1];
      const cookieMatch = cookieParts.find((row) => row.startsWith(`${COOKIE_CITY_KEY}=`));
      if (cookieMatch && cookieSource === "manual") {
        const cookieSlug = decodeURIComponent(cookieMatch.split("=")[1] || "");
        const cookieCity = resolveCityConfig(cookieSlug);
        if (cookieCity) {
          setCity(cookieCity, false);
          setHasDetected(true);
          return () => window.removeEventListener("acs:city_change", handleCustomChange);
        }
      }
    } catch {}

    // 3. No manual lock -> detect live location (Cloudflare edge / IP / granted GPS)
    detectLocation(false);

    return () =>
      window.removeEventListener("acs:city_change", handleCustomChange);
  }, [detectLocation, setCity]);

  const regionConfig = useMemo(
    () => getRegionalExperience(currentCity),
    [currentCity]
  );

  return (
    <CityContext.Provider
      value={{
        currentCity,
        regionConfig,
        isDetecting,
        hasDetected,
        setCity,
        detectLocation,
        isCityModalOpen,
        setIsCityModalOpen,
      }}
    >
      {children}
    </CityContext.Provider>
  );
}

export function useCity(): CityContextValue {
  const context = useContext(CityContext);
  if (!context) {
    return {
      currentCity: DEFAULT_CITY,
      regionConfig: DEFAULT_REGION_CONFIG,
      isDetecting: false,
      hasDetected: true,
      setCity: () => {},
      detectLocation: async () => DEFAULT_CITY,
      isCityModalOpen: false,
      setIsCityModalOpen: () => {},
    };
  }
  return context;
}
