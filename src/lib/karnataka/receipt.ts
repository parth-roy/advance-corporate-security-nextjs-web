// src/lib/karnataka/receipt.ts
// ============================================================
// ACS — Karnataka Durable Receipt Adapter & Verification (KA-06)
//
// Core invariant: Success is ONLY accepted when ALL of these hold:
//   1. HTTP 2xx response
//   2. Valid JSON body with `success === true` AND `durable === true`
//   3. Matching opaque `requestId`
//   4. Non-empty `receiptId`
//
// Never trusts curl exit status, HTTP 200 with error text, bot acks,
// localStorage, generated IDs alone, or simulated responses.
// Never logs raw PII (name, phone, email, organization, message).
// ============================================================

import type { KaInquiryV1, KaOwnerAssignment } from "./intake";

export interface KaDurableReceipt {
  success: true;
  durable: true;
  requestId: string;
  receiptId: string;
  ownerDesk: string;
  ownerEmail: string;
  siteId: string;
  duplicate: boolean;
  storedAt: string;
}

export type KaReceiptVerification =
  | { ok: true; receipt: KaDurableReceipt }
  | { ok: false; errorClass: KaIntakeErrorClass; message: string };

export type KaIntakeErrorClass =
  | "DISABLED"
  | "CONFLICT"
  | "HTTP_ERROR"
  | "TIMEOUT"
  | "NETWORK_ERROR"
  | "NON_JSON"
  | "APP_ERROR_BODY"
  | "MISSING_RECEIPT_ID"
  | "MISMATCHED_REQUEST_ID"
  | "NOT_DURABLE";

export interface KaMirrorResult {
  mirrored: boolean;
  attempts: number;
  errorClass?: string;
}

export interface KaPersistenceAdapter {
  savePrimary(
    inquiry: KaInquiryV1,
    owner: KaOwnerAssignment
  ): Promise<KaReceiptVerification>;
  sendMirror?(
    inquiry: KaInquiryV1,
    owner: KaOwnerAssignment,
    receipt: KaDurableReceipt
  ): Promise<KaMirrorResult>;
}

/**
 * Pure strict receipt verifier — safe to run against real HTTP or mocked responses.
 */
export function verifyDurableReceipt(
  httpStatus: number,
  rawBody: string,
  expectedRequestId: string
): KaReceiptVerification {
  if (httpStatus === 409) {
    return {
      ok: false,
      errorClass: "CONFLICT",
      message: "This request reference was already used with different details.",
    };
  }
  if (httpStatus < 200 || httpStatus >= 300) {
    return {
      ok: false,
      errorClass: "HTTP_ERROR",
      message: `Primary storage returned HTTP ${httpStatus}.`,
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return {
      ok: false,
      errorClass: "NON_JSON",
      message: "Primary storage returned a non-JSON response.",
    };
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return {
      ok: false,
      errorClass: "APP_ERROR_BODY",
      message: "Primary storage returned an unexpected response shape.",
    };
  }

  const body = parsed as Record<string, unknown>;

  if (body.success !== true || body.status === "error") {
    return {
      ok: false,
      errorClass: "APP_ERROR_BODY",
      message: "Primary storage reported an application-level failure.",
    };
  }

  if (body.durable !== true) {
    return {
      ok: false,
      errorClass: "NOT_DURABLE",
      message: "Primary storage did not confirm durable persistence.",
    };
  }

  const receivedRequestId = typeof body.requestId === "string" ? body.requestId.trim() : "";
  if (!receivedRequestId || receivedRequestId !== expectedRequestId) {
    return {
      ok: false,
      errorClass: "MISMATCHED_REQUEST_ID",
      message: "Primary storage receipt did not match the submitted request ID.",
    };
  }

  const receiptId = typeof body.receiptId === "string" ? body.receiptId.trim() : "";
  if (!receiptId) {
    return {
      ok: false,
      errorClass: "MISSING_RECEIPT_ID",
      message: "Primary storage response omitted a durable receipt ID.",
    };
  }

  return {
    ok: true,
    receipt: {
      success: true,
      durable: true,
      requestId: receivedRequestId,
      receiptId,
      ownerDesk: typeof body.ownerDesk === "string" ? body.ownerDesk : "",
      ownerEmail: typeof body.ownerEmail === "string" ? body.ownerEmail : "",
      siteId: typeof body.siteId === "string" ? body.siteId : "",
      duplicate: body.duplicate === true,
      storedAt:
        typeof body.storedAt === "string" ? body.storedAt : new Date().toISOString(),
    },
  };
}

/**
 * Deterministic canonical payload fingerprint for idempotency conflict detection.
 */
export function buildInquiryFingerprint(inquiry: KaInquiryV1): string {
  return JSON.stringify({
    version: inquiry.version,
    siteId: inquiry.siteId,
    organization: inquiry.organization.toLowerCase(),
    phone: inquiry.phone,
    serviceId: inquiry.serviceId,
    procurement: inquiry.procurement,
    scope: {
      count: inquiry.scope.count ?? null,
      estimate: inquiry.scope.estimate === true,
      description: inquiry.scope.description ?? "",
      shifts: inquiry.scope.shifts ?? null,
    },
    timing: inquiry.timing,
  });
}

/**
 * Default external HTTP adapter for the KA-specific durable backend endpoint.
 * Does NOT fall back to fake success or non-verified curl wrappers.
 * Endpoint MUST be explicitly configured via `KA_DURABLE_BACKEND_URL`.
 */
export function createHttpDurableAdapter(
  endpointUrl: string | undefined = process.env.KA_DURABLE_BACKEND_URL,
  timeoutMs = 5000
): KaPersistenceAdapter {
  return {
    async savePrimary(inquiry, owner) {
      const target = (endpointUrl || "").trim();
      if (!target) {
        return {
          ok: false,
          errorClass: "DISABLED",
          message:
            "Durable Karnataka backend endpoint (KA_DURABLE_BACKEND_URL) is not configured yet.",
        };
      }

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const res = await fetch(target, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "Idempotency-Key": inquiry.requestId,
          },
          body: JSON.stringify({
            ...inquiry,
            owner: {
              name: owner.name,
              desk: owner.desk,
              email: owner.email,
              phone: owner.phone,
              requiresClarification: owner.requiresClarification,
            },
          }),
          signal: controller.signal,
        });
        const text = await res.text();
        return verifyDurableReceipt(res.status, text, inquiry.requestId);
      } catch (err: unknown) {
        const isAbort =
          err instanceof Error && (err.name === "AbortError" || /abort/i.test(err.message));
        return {
          ok: false,
          errorClass: isAbort ? "TIMEOUT" : "NETWORK_ERROR",
          message: isAbort
            ? "Primary storage request timed out."
            : "Network error reaching primary storage.",
        };
      } finally {
        clearTimeout(timer);
      }
    },
  };
}

/**
 * Runs primary save first, then bounded deduplicated mirror retries (after confirmed save only).
 * Mirror failure NEVER invalidates a confirmed primary receipt.
 */
export async function submitKaInquiryWithReceipt(
  inquiry: KaInquiryV1,
  owner: KaOwnerAssignment,
  adapter: KaPersistenceAdapter,
  maxMirrorRetries = 2
): Promise<{
  primary: KaReceiptVerification;
  mirror: KaMirrorResult;
}> {
  const primary = await adapter.savePrimary(inquiry, owner);
  if (!primary.ok) {
    return {
      primary,
      mirror: { mirrored: false, attempts: 0, errorClass: "SKIPPED_NO_PRIMARY" },
    };
  }

  if (!adapter.sendMirror) {
    return {
      primary,
      mirror: { mirrored: false, attempts: 0, errorClass: "MIRROR_NOT_CONFIGURED" },
    };
  }

  let attempts = 0;
  let lastError = "";
  while (attempts <= maxMirrorRetries) {
    attempts += 1;
    try {
      const m = await adapter.sendMirror(inquiry, owner, primary.receipt);
      if (m.mirrored) return { primary, mirror: { mirrored: true, attempts } };
      lastError = m.errorClass || "MIRROR_FAILED";
    } catch {
      lastError = "MIRROR_THROW";
    }
  }

  return {
    primary,
    mirror: { mirrored: false, attempts, errorClass: lastError },
  };
}

/**
 * TEST-ONLY in-memory idempotent adapter for automated regression suites.
 * Never wired into production routes.
 */
export function createMemoryTestAdapter(options?: {
  simulateMirrorFail?: boolean;
  receiptPrefix?: string;
}): KaPersistenceAdapter & {
  records: Map<string, { fingerprint: string; receipt: KaDurableReceipt }>;
  mirrorCalls: string[];
} {
  const records = new Map<string, { fingerprint: string; receipt: KaDurableReceipt }>();
  const mirrorCalls: string[] = [];
  const prefix = options?.receiptPrefix || "KA-TEST";
  let seq = 0;

  return {
    records,
    mirrorCalls,
    async savePrimary(inquiry, owner) {
      const fp = buildInquiryFingerprint(inquiry);
      const existing = records.get(inquiry.requestId);
      if (existing) {
        if (existing.fingerprint !== fp) {
          return {
            ok: false,
            errorClass: "CONFLICT",
            message: "This request reference was already used with different details.",
          };
        }
        return {
          ok: true,
          receipt: { ...existing.receipt, duplicate: true },
        };
      }
      seq += 1;
      const receipt: KaDurableReceipt = {
        success: true,
        durable: true,
        requestId: inquiry.requestId,
        receiptId: `${prefix}-${String(seq).padStart(4, "0")}`,
        ownerDesk: owner.desk,
        ownerEmail: owner.email,
        siteId: inquiry.siteId,
        duplicate: false,
        storedAt: new Date().toISOString(),
      };
      records.set(inquiry.requestId, { fingerprint: fp, receipt });
      return { ok: true, receipt };
    },
    async sendMirror(_inquiry, _owner, receipt) {
      mirrorCalls.push(receipt.requestId);
      if (options?.simulateMirrorFail) {
        return { mirrored: false, attempts: 1, errorClass: "SIMULATED_MIRROR_FAIL" };
      }
      return { mirrored: true, attempts: 1 };
    },
  };
}
