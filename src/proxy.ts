// src/proxy.ts
// Next.js 16+ Proxy — P0 Legal Compliance (Karnataka PSARA Guard Gate)
// Returns HTTP 410 Gone + X-Robots-Tag: noindex for the 6 guard/security
// services under Karnataka locations (PSARA held in West Bengal & Jharkhand only).
// Note: surveillance-cctv and fire-fighting are intentionally NOT blocked here.

import { NextRequest, NextResponse } from "next/server";

const KA_BLOCKED_GUARD_SERVICES =
  "security-guard|armed-guard|night-patrol|executive-protection|event-security|industrial-security";

const KA_LOCATION_SLUGS = [
  "karnataka",
  "bengaluru",
  "bangalore",
  "mysore",
  "mysuru",
  "hubli",
  "hubballi",
  "hubli-and-dharwad",
  "dharwad",
  "mangalore",
  "mangaluru",
  "belgaum",
  "belagavi",
  "davangere",
  "bellary",
  "ballari",
  "bijapur",
  "vijayapura",
  "shimoga",
  "shivamogga",
  "tumkur",
  "tumakuru",
  "hospet",
  "hosapete",
  "udupi",
  "kolar",
  "mandya",
  "hassan",
  "peenya",
  "gulbarga",
  "kalaburagi",
  "raichur",
  "bidar",
  "gadag",
  "gadag-and-betigeri",
  "bhadravati",
  "robertson-pet",
  "chitradurga",
  "chikmagalur",
  "chikkamagaluru",
  "bagalkot",
  "bagalkote",
  "ranibennur",
  "gangawati",
  "koramangala",
  "indiranagar",
  "whitefield",
  "jayanagar",
  "hsr-layout",
  "electronic-city",
  "marathahalli",
  "bellandur",
  "bommasandra",
  "jigani",
  "bidadi",
  "harohalli",
  "dobbaspet",
  "nelamangala",
  "malur",
  "narasapura",
  "vemgal",
  "kgf",
  "hoskote",
  "devanahalli",
  "doddaballapur",
  "vasanthanarasapura",
  "nanjangud",
  "hebbal-mysore",
  "baikampady",
  "koppal",
  "yadgir",
  "karwar",
  "chamarajanagar",
  "chikkaballapur",
  "kodagu",
  "haveri",
  "uttara-kannada",
  "dakshina-kannada",
].join("|");

const BLOCKED_KA_GUARD_ROUTE = new RegExp(
  `^/services/(${KA_BLOCKED_GUARD_SERVICES})/(${KA_LOCATION_SLUGS})(/|$)`,
  "i"
);

export function proxy(req: NextRequest) {
  if (BLOCKED_KA_GUARD_ROUTE.test(req.nextUrl.pathname)) {
    return new NextResponse("Gone", {
      status: 410,
      headers: {
        "X-Robots-Tag": "noindex",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/services/:path*",
};
