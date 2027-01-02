// tests/ka-regression/run-tests.ts
// ============================================================
// ACS Karnataka Organic Growth Audit — Runnable Regression Suite (KA-16)
// Run via: node --experimental-strip-types tests/ka-regression/run-tests.ts
//
// Pure offline test suite: zero external network calls, zero live writes,
// zero credentials, synthetic test fixtures only.
// ============================================================

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  KA_APPROVED_COMMERCIAL_PAGES,
  KA_BLOCKED_GUARD_SERVICE_SLUGS,
  KA_EXCLUDED_MIXED_PATHS,
  KA_INDUSTRIAL_PARK_SLUGS,
  KA_PILOT_PATHS,
  getKaFeatureFlags,
  isKaBlockedGuardService,
  isKaCityRecord,
  isKaCommercialPageEligible,
  isKaContentEnabledForPage,
  isKaIntakeUiEnabledForPage,
  isKaParkSlug,
} from "../../src/lib/karnataka/scope";
import { kaMeta, stripTerminalAcsSuffix } from "../../src/lib/karnataka/metadata";
import {
  canPublishKaGuardingClaims,
  canPublishKaRateCardDownload,
  canPublishKaWageNumbers,
  KA_HYPOTHETICAL_ADDITION_EXAMPLE,
} from "../../src/lib/karnataka/publication";
import {
  assignKaOwner,
  isNewKaFlow,
  normalizeIndianMobile,
  validateKaInquiryV1,
} from "../../src/lib/karnataka/intake";
import {
  createMemoryTestAdapter,
  submitKaInquiryWithReceipt,
  verifyDurableReceipt,
} from "../../src/lib/karnataka/receipt";
import {
  buildKaWhatsAppHref,
  classifyKaChannel,
  sanitizeKaEventParams,
} from "../../src/lib/karnataka/analytics";
import { KA_APPENDIX_OVERRIDES, getKaCopyOverride } from "../../src/lib/karnataka/appendix-copy";
import { isKACityIndexable, isKAIndustryComboIndexable } from "../../src/lib/ka-content-quality";

let passed = 0;
let failed = 0;

async function test(name: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    passed += 1;
    console.log(`PASS  ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`FAIL  ${name}`);
    console.error("     ", (err as Error).message);
  }
}

async function main() {
  // ── KA-01: Scope & Feature Gates ──────────────────────────
  await test("KA-01: Manifest has exactly 16 approved commercial pages (2 pilot, 14 expanded)", () => {
    assert.equal(KA_APPROVED_COMMERCIAL_PAGES.length, 16);
    assert.equal(KA_PILOT_PATHS.size, 2);
    assert.ok(KA_PILOT_PATHS.has("/bengaluru/warehouse-manpower"));
    assert.ok(KA_PILOT_PATHS.has("/bengaluru/whitefield-hoskote-malur"));
  });

  await test("KA-01: Excluded mixed route /bengaluru/ex-servicemen-manpower is NEVER eligible", () => {
    assert.ok(KA_EXCLUDED_MIXED_PATHS.has("/bengaluru/ex-servicemen-manpower"));
    assert.equal(
      isKaCommercialPageEligible({
        id: "ex-servicemen",
        path: "/bengaluru/ex-servicemen-manpower",
        region: "karnataka",
      }),
      null
    );
  });

  await test("KA-01: Dual-key check requires manifest membership AND region === 'karnataka'", () => {
    assert.equal(
      isKaCommercialPageEligible({
        id: "blr-svc-warehouse-manpower",
        path: "/bengaluru/warehouse-manpower",
        region: "tamil-nadu",
      }),
      null
    );
    assert.ok(
      isKaCommercialPageEligible({
        id: "blr-svc-warehouse-manpower",
        path: "/bengaluru/warehouse-manpower",
        region: "karnataka",
      })
    );
  });

  await test("KA-01: Feature flags OFF / pilot / expanded / defaults isolate correctly", () => {
    const defaults = getKaFeatureFlags({});
    assert.equal(defaults.kaAccuracy, true);
    assert.equal(defaults.kaIntakeMode, "off");
    assert.equal(defaults.kaMeasurement, false);
    assert.equal(defaults.kaScopeEstimator, false);

    const pilot = getKaFeatureFlags({ KA_CONTENT_MODE: "pilot", KA_INTAKE_MODE: "pilot" });
    assert.equal(
      isKaIntakeUiEnabledForPage({ id: "blr-svc-warehouse-manpower", path: "/bengaluru/warehouse-manpower", region: "karnataka" }, pilot),
      true
    );
    assert.equal(
      isKaIntakeUiEnabledForPage({ id: "blr-svc-factory-manpower", path: "/bengaluru/factory-manpower", region: "karnataka" }, pilot),
      false
    );

    const off = getKaFeatureFlags({ KA_CONTENT_MODE: "off" });
    assert.equal(
      isKaContentEnabledForPage({ id: "blr-svc-warehouse-manpower", path: "/bengaluru/warehouse-manpower", region: "karnataka" }, off),
      false
    );
  });

  await test("KA-01: All 16 approved commercial page keys exist in KA_APPENDIX_OVERRIDES", () => {
    for (const entry of KA_APPROVED_COMMERCIAL_PAGES) {
      const ov = KA_APPENDIX_OVERRIDES[entry.id];
      assert.ok(ov, `Missing Appendix override for ${entry.id} (${entry.path})`);
      assert.ok(ov.metaTitle.length > 10 && ov.h1.length > 10);
      assert.equal(
        getKaCopyOverride(entry.id, entry.path, "karnataka", getKaFeatureFlags({ KA_CONTENT_MODE: "expanded" }))?.h1,
        ov.h1
      );
    }
  });

  await test("KA-01/02/04: Pure allowlist helpers reject unknown IDs & WB slugs", () => {
    assert.equal(isKaParkSlug("peenya-industrial-area"), true);
    assert.equal(isKaParkSlug("sfa-dankuni"), false);
    assert.equal(isKaParkSlug("bengal-park"), false); // No substring match!
    assert.equal(isKaCityRecord({ stateSlug: "karnataka", state: "Karnataka" }), true);
    assert.equal(isKaCityRecord({ stateSlug: "west-bengal", state: "West Bengal" }), false);
    assert.equal(KA_INDUSTRIAL_PARK_SLUGS.size, 8);
    assert.equal(KA_BLOCKED_GUARD_SERVICE_SLUGS.size, 6);
    assert.equal(isKaBlockedGuardService("security-guard"), true);
    assert.equal(isKaBlockedGuardService("surveillance-cctv"), false);
  });

  // ── KA-05: Versioned Intake & Routing (ALL 16 pages + edge cases) ──────────
  await test("KA-05: Legacy unversioned payload does NOT enter ka-v1", () => {
    assert.equal(isNewKaFlow({ name: "Test", city: "Mumbai", service: "Facility" }), false);
    assert.equal(isNewKaFlow({ version: "ka-v1" }), true);
  });

  await test("KA-05: All 16 commercial page default private requests route to Karnataka Desk", () => {
    const defaultSiteByKind: Record<string, string> = {
      hub: "ka-blr-general",
      "blr-svc-manpower-supply": "ka-blr-general",
      "blr-svc-contract-labour": "ka-blr-general",
      "blr-svc-factory-manpower": "ka-blr-peenya",
      "blr-svc-warehouse-manpower": "ka-blr-hoskote",
      "blr-svc-hamali": "ka-blr-nelamangala",
      "blr-svc-facility-mgmt": "ka-blr-hsr-layout",
      "blr-svc-housekeeping": "ka-blr-whitefield",
      "blr-svc-mep-techs": "ka-blr-electronic-city",
      "blr-cor-peenya-nelamangala": "ka-blr-peenya",
      "blr-cor-bommasandra-jigani-chandapura": "ka-blr-bommasandra",
      "blr-cor-whitefield-hoskote-malur": "ka-blr-hoskote",
      "blr-cor-hsr-orr-bellandur": "ka-blr-hsr-layout",
      "blr-cor-ecity-bommanahalli": "ka-blr-electronic-city",
      "blr-cor-devanahalli-aerospace": "ka-blr-devanahalli",
      "blr-cor-bidadi-harohalli": "ka-blr-bidadi",
    };

    for (const page of KA_APPROVED_COMMERCIAL_PAGES) {
      const siteId = defaultSiteByKind[page.id] || "ka-blr-general";
      const serviceId = page.kind === "service"
        ? page.path.replace("/bengaluru/", "")
        : page.id === "blr-cor-hsr-orr-bellandur"
        ? "facility-management"
        : "warehouse-manpower";
      const res = validateKaInquiryV1({
        version: "ka-v1",
        requestId: `TEST-${page.id.slice(0, 12).toUpperCase().replace(/[^A-Z0-9]/g, "")}1`,
        siteId,
        organization: "Synthetic Test Mfg Pvt Ltd",
        phone: "9876543210",
        serviceId,
        procurement: "private",
        scope: { estimate: true },
        timing: "Within 30 days",
        source: { entryPath: page.path, channel: "organic", confidence: "verified" },
      });
      assert.equal(res.kind, "valid_ka", `Failed on ${page.path}`);
      if (res.kind === "valid_ka") {
        assert.equal(res.owner.email, "karnataka.desk@advancecorporatesecurity.com");
        assert.equal(res.owner.siteStateSlug, "karnataka");
      }
    }
  });

  await test("KA-05: Private facility management does NOT false-match GeM", () => {
    const res = validateKaInquiryV1({
      version: "ka-v1",
      requestId: "REQ-FM-PRIVATE-01",
      siteId: "ka-blr-hsr-layout",
      organization: "Acme Tech Park",
      phone: "+91 98765 43210",
      serviceId: "facility-management",
      procurement: "private",
      scope: {},
      timing: "Within 30 days",
      source: { entryPath: "/bengaluru/facility-management", channel: "organic", confidence: "verified" },
    });
    assert.equal(res.kind, "valid_ka");
    if (res.kind === "valid_ka") {
      assert.equal(res.owner.email, "karnataka.desk@advancecorporatesecurity.com");
    }
  });

  await test("KA-05: Intentional GeM in Peenya routes to Tender Desk RETAINING KA site", () => {
    const res = validateKaInquiryV1({
      version: "ka-v1",
      requestId: "REQ-GEM-PEENYA-01",
      siteId: "ka-blr-peenya",
      organization: "PSU Plant Unit",
      phone: "9876543210",
      serviceId: "factory-manpower",
      procurement: "gem",
      scope: { count: 40 },
      timing: "Within 90 days (supplier review)",
      source: { entryPath: "/bengaluru/factory-manpower", channel: "organic", confidence: "verified" },
    });
    assert.equal(res.kind, "valid_ka");
    if (res.kind === "valid_ka") {
      assert.equal(res.owner.email, "tenders@advancecorporatesecurity.com");
      assert.equal(res.owner.siteStateSlug, "karnataka");
      assert.equal(res.owner.siteId, "ka-blr-peenya");
    }
  });

  await test("KA-05: Cross-state handoffs — Kolkata→Peenya goes KA, Bengaluru→Mumbai hands off", () => {
    const toKa = validateKaInquiryV1({
      version: "ka-v1",
      requestId: "REQ-KOL-PEENYA-01",
      siteId: "ka-blr-peenya",
      organization: "East Corp",
      phone: "9876543210",
      serviceId: "warehouse-manpower",
      procurement: "unsure",
      scope: { estimate: true },
      timing: "Within 30 days",
      source: { entryPath: "/bengaluru/warehouse-manpower", channel: "direct_unknown", confidence: "unknown" },
    });
    assert.equal(toKa.kind, "valid_ka");
    if (toKa.kind === "valid_ka") {
      assert.equal(toKa.owner.requiresClarification, true);
      assert.equal(toKa.owner.email, "karnataka.desk@advancecorporatesecurity.com");
    }

    const toMumbai = validateKaInquiryV1({
      version: "ka-v1",
      requestId: "REQ-BLR-MUMBAI-01",
      siteId: "mh-mumbai",
      organization: "West Ops",
      phone: "9876543210",
      serviceId: "housekeeping-services",
      procurement: "private",
      scope: {},
      timing: "Within 30 days",
      source: { entryPath: "/bengaluru/housekeeping-services", channel: "organic", confidence: "verified" },
    });
    assert.equal(toMumbai.kind, "handoff_non_ka");
    if (toMumbai.kind === "handoff_non_ka") {
      assert.equal(toMumbai.site.stateSlug, "maharashtra");
    }
  });

  await test("KA-05: Rejects conflicting org/company, invalid mobile, unknown site, blocked guard, applicant, forged owner", () => {
    assert.equal(normalizeIndianMobile("+91 98765-43210"), "+919876543210");
    assert.equal(normalizeIndianMobile("12345"), null);
    assert.equal(normalizeIndianMobile("5876543210"), null);

    // Unknown site (e.g. multi-city corridor label)
    assert.equal(
      validateKaInquiryV1({
        version: "ka-v1",
        requestId: "REQ-BAD-SITE-01",
        siteId: "Whitefield, Hoskote & Malur",
        organization: "Test Co",
        phone: "9876543210",
        serviceId: "warehouse-manpower",
        procurement: "private",
        scope: {},
        timing: "Within 30 days",
      }).kind,
      "invalid"
    );

    // Blocked guarding service
    assert.equal(
      validateKaInquiryV1({
        version: "ka-v1",
        requestId: "REQ-BLOCKED-SVC-01",
        siteId: "ka-blr-peenya",
        organization: "Test Co",
        phone: "9876543210",
        serviceId: "security-guard",
        procurement: "private",
        scope: {},
        timing: "Within 30 days",
      }).kind,
      "invalid"
    );

    // Conflicting company vs organization
    assert.equal(
      validateKaInquiryV1({
        version: "ka-v1",
        requestId: "REQ-CONFLICT-ORG-1",
        siteId: "ka-blr-peenya",
        organization: "Alpha Ltd",
        company: "Beta Ltd",
        phone: "9876543210",
        serviceId: "warehouse-manpower",
        procurement: "private",
        scope: {},
        timing: "Within 30 days",
      }).kind,
      "invalid"
    );

    // Applicant rejected
    assert.equal(
      validateKaInquiryV1({
        version: "ka-v1",
        requestId: "REQ-APPLICANT-01",
        intent: "applicant",
        siteId: "ka-blr-peenya",
        organization: "Job Seeker",
        phone: "9876543210",
        serviceId: "warehouse-manpower",
        procurement: "private",
        scope: {},
        timing: "Within 7 days",
      }).kind,
      "invalid"
    );

    // Conflicting state
    assert.equal(
      validateKaInquiryV1({
        version: "ka-v1",
        requestId: "REQ-BAD-STATE-01",
        siteId: "ka-blr-peenya",
        declaredState: "maharashtra",
        organization: "Test Co",
        phone: "9876543210",
        serviceId: "warehouse-manpower",
        procurement: "private",
        scope: {},
        timing: "Within 30 days",
      }).kind,
      "invalid"
    );

    // Forged client owner ignored completely
    const forged = validateKaInquiryV1({
      version: "ka-v1",
      requestId: "REQ-FORGED-OWN-01",
      siteId: "ka-blr-peenya",
      organization: "Test Co",
      phone: "9876543210",
      serviceId: "warehouse-manpower",
      procurement: "private",
      owner: "fake@evil.example",
      assignedOwner: "Fake Owner",
      scope: {},
      timing: "Within 30 days",
    });
    assert.equal(forged.kind, "valid_ka");
    if (forged.kind === "valid_ka") {
      assert.equal(forged.owner.email, "karnataka.desk@advancecorporatesecurity.com");
    }
  });

  // ── KA-06: Durable Receipts, Idempotency & Conflict ───────
  await test("KA-06: verifyDurableReceipt rejects 200-with-error, non-JSON, missing ID, mismatched ID, non-durable", () => {
    assert.equal(verifyDurableReceipt(200, '{"success":false}', "REQ-1").ok, false);
    assert.equal(verifyDurableReceipt(200, '{"success":true,"status":"error"}', "REQ-1").ok, false);
    assert.equal(verifyDurableReceipt(200, "OK", "REQ-1").ok, false);
    assert.equal(verifyDurableReceipt(200, '{"success":true,"durable":false,"requestId":"REQ-1","receiptId":"R1"}', "REQ-1").ok, false);
    assert.equal(verifyDurableReceipt(200, '{"success":true,"durable":true,"requestId":"WRONG","receiptId":"R1"}', "REQ-1").ok, false);
    assert.equal(verifyDurableReceipt(200, '{"success":true,"durable":true,"requestId":"REQ-1"}', "REQ-1").ok, false);
    assert.equal(verifyDurableReceipt(500, '{"success":true}', "REQ-1").ok, false);
    const ok = verifyDurableReceipt(
      200,
      '{"success":true,"durable":true,"requestId":"REQ-1","receiptId":"R-100","ownerDesk":"KA"}',
      "REQ-1"
    );
    assert.equal(ok.ok, true);
  });

  await test("KA-06: Idempotent double tap returns same receipt; conflict returns CONFLICT; mirror fail preserves primary", async () => {
    const adapter = createMemoryTestAdapter({ simulateMirrorFail: true });
    const site = { siteId: "ka-blr-hoskote", label: "Hoskote", stateSlug: "karnataka", citySlug: "hoskote", district: "Bengaluru Rural" };
    const owner = assignKaOwner(site, "private");
    const inquiry = {
      version: "ka-v1" as const,
      requestId: "KAR-IDEMP-0001",
      siteId: "ka-blr-hoskote",
      organization: "3PL Co",
      phone: "+919876543210",
      serviceId: "warehouse-manpower",
      procurement: "private" as const,
      scope: { estimate: true },
      timing: "Within 30 days",
      source: { entryPath: "/bengaluru/warehouse-manpower", channel: "organic", confidence: "verified" as const },
    };

    const r1 = await submitKaInquiryWithReceipt(inquiry, owner, adapter);
    assert.equal(r1.primary.ok, true);
    assert.equal(r1.mirror.mirrored, false); // Mirror failed, primary STILL confirmed!

    const r2 = await submitKaInquiryWithReceipt(inquiry, owner, adapter);
    assert.equal(r2.primary.ok, true);
    if (r1.primary.ok && r2.primary.ok) {
      assert.equal(r2.primary.receipt.receiptId, r1.primary.receipt.receiptId);
      assert.equal(r2.primary.receipt.duplicate, true);
    }
    assert.equal(adapter.records.size, 1);

    const conflict = await submitKaInquiryWithReceipt(
      { ...inquiry, organization: "Different Company" },
      owner,
      adapter
    );
    assert.equal(conflict.primary.ok, false);
    if (!conflict.primary.ok) assert.equal(conflict.primary.errorClass, "CONFLICT");
  });

  // ── KA-07: Publication Gate ───────────────────────────────
  await test("KA-07: Disputed/unverified KA wages, PDF download, and guarding claims stay suppressed", () => {
    assert.equal(canPublishKaWageNumbers(), false);
    assert.equal(canPublishKaRateCardDownload(), false);
    assert.equal(canPublishKaGuardingClaims(), false);
    const sum = KA_HYPOTHETICAL_ADDITION_EXAMPLE.lines.reduce((a, l) => a + l.amount, 0);
    assert.equal(sum, KA_HYPOTHETICAL_ADDITION_EXAMPLE.subtotalBeforeTax);
  });

  // ── KA-09: Metadata Single Suffix ─────────────────────────
  await test("KA-09: kaMeta produces exactly one trailing | ACS and preserves internal separators", () => {
    assert.equal(
      stripTerminalAcsSuffix("Warehouse staffing in Bangalore | Pickers & packers | ACS | ACS"),
      "Warehouse staffing in Bangalore | Pickers & packers"
    );
    const m = kaMeta({
      path: "/bengaluru/warehouse-manpower",
      title: "Warehouse staffing in Bangalore | Pickers & packers | ACS",
      description: "Test desc",
    });
    assert.deepEqual(m.title, { absolute: "Warehouse staffing in Bangalore | Pickers & packers | ACS" });
    assert.equal(m.alternates?.canonical, "https://advancecorporatesecurity.com/bengaluru/warehouse-manpower");
  });

  // ── KA-12 & KA-13: Privacy-safe WhatsApp & Analytics ──────
  await test("KA-12/13: Zero PII in analytics & WhatsApp drafts; Maps classification works", () => {
    const clean = sanitizeKaEventParams({
      region: "karnataka",
      service_id: "warehouse-manpower",
      phone: "+919876543210",
      email: "buyer@example.com",
      organization: "Secret Corp",
      name: "Ravi",
      message: "Private details",
      entry_path: "/bengaluru/warehouse-manpower?utm_source=leak",
    });
    assert.equal("phone" in clean, false);
    assert.equal("email" in clean, false);
    assert.equal("organization" in clean, false);
    assert.equal("name" in clean, false);
    assert.equal("message" in clean, false);
    assert.equal(clean.entry_path, "/bengaluru/warehouse-manpower");

    const wa = buildKaWhatsAppHref({
      recipientDigits: "919331488999",
      serviceLabel: "Warehouse Staffing",
      localityLabel: "Hoskote",
    });
    assert.ok(wa.startsWith("https://wa.me/919331488999?text="));
    assert.ok(!wa.includes("20%E2%80%9350") && !wa.includes("20-50"));

    assert.equal(
      classifyKaChannel({ utmSource: "google", utmMedium: "organic", utmCampaign: "gbp_bengaluru" }).channel,
      "maps"
    );
    assert.equal(classifyKaChannel({ referringHost: "www.google.co.in" }).channel, "organic");
    assert.equal(classifyKaChannel({}).channel, "direct_unknown");
  });

  // ── KA-02/03/04: Source-level Zero-Leak Scan on KA Renderers ─
  await test("KA-02/03/04: KaParkView & KaIndustryMatrixView contain zero WB wages / blocked guard offers", () => {
    const leakPattern = /\b(Dankuni|Uluberia|Zone A|Zone B|PSARA|armed guard|gunm[ae]n|bouncer|union-free|non-union)\b/i;
    for (const rel of [
      "src/components/karnataka/KaParkView.tsx",
      "src/components/karnataka/KaIndustryMatrixView.tsx",
      "src/components/karnataka/KaBuyerForm.tsx",
      "src/components/karnataka/ScopeEstimator.tsx",
    ]) {
      const content = fs.readFileSync(path.resolve(process.cwd(), rel), "utf8");
      // Strip comments before checking code & rendered text
      const stripped = content.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
      const m = stripped.match(leakPattern);
      assert.equal(m, null, `Found leak "${m?.[0]}" in ${rel}`);
    }
  });

  // ── KA-15: Sitemap & Indexability Sanity ──────────────────
  await test("KA-15: KA XML sitemaps match allowlist & contain zero blocked guard URLs", () => {
    const blockedRe = /\/services\/(security-guard|armed-guard|night-patrol|executive-protection|event-security|industrial-security)\//;
    const expectedCounts: Record<string, number> = {
      "sitemap-karnataka.xml": 527,
      "sitemap-ka-matrix.xml": 800,
      "sitemap-manpower-combos-ka.xml": 378,
      "sitemap-iti-ka.xml": 684,
      "sitemap-south-india.xml": 25,
    };
    for (const [fn, expected] of Object.entries(expectedCounts)) {
      const xml = fs.readFileSync(path.resolve(process.cwd(), "public", fn), "utf8");
      const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
      assert.equal(locs.length, expected, `Unexpected count in ${fn}`);
      const guardHits = locs.filter((u) => blockedRe.test(u));
      assert.equal(guardHits.length, 0, `Blocked guard URLs in ${fn}: ${guardHits[0]}`);
    }
    assert.equal(isKACityIndexable("bengaluru"), true);
    assert.equal(isKACityIndexable("koramangala"), false);
    assert.equal(isKAIndustryComboIndexable("peenya"), true);
    assert.equal(isKAIndustryComboIndexable("karwar"), false);
  });

  console.log(`\nSummary: ${passed} passed, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
