import { productionSiteUrl, siteUrl } from "@/lib/seo";
import { BUDGETS, FIELD_LIMITS, PROJECT_TYPES } from "@/lib/contactFields";

export { BUDGET_LABELS, BUDGETS, FIELD_LIMITS, PROJECT_LABELS, PROJECT_TYPES } from "@/lib/contactFields";

const EMAIL_RE = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const HTML_TAGS = /<\/?[a-z][^>]*>/gi;
const HEADER_BREAK = /[\r\n\u0000]/g;

export function stripControlChars(value: string) {
  return value.replace(CONTROL_CHARS, "");
}

export function stripHtml(value: string) {
  return value
    .replace(HTML_TAGS, " ")
    .replace(/\bjavascript\s*:/gi, "")
    .replace(/\bon[a-z]+\s*=/gi, "")
    .replace(/&lt;|&gt;|&#x3c;|&#60;/gi, " ");
}

export function sanitizeLine(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return stripHtml(stripControlChars(value))
    .replace(HEADER_BREAK, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultiline(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return stripHtml(stripControlChars(value))
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(value: string) {
  return value.length >= 6 && value.length <= FIELD_LIMITS.email && EMAIL_RE.test(value);
}

export function isAllowedProjectType(value: string): value is (typeof PROJECT_TYPES)[number] {
  return (PROJECT_TYPES as readonly string[]).includes(value);
}

export function isAllowedBudget(value: string): value is (typeof BUDGETS)[number] {
  return (BUDGETS as readonly string[]).includes(value);
}

export function isSuspiciousPayload(value: string) {
  return /<\s*script|<\s*iframe|<\s*object|<\s*embed|<\s*link|<\s*meta|data:text\/html|vbscript:/i.test(
    value
  );
}

export function isValidStartedAt(value: unknown) {
  const startedAt = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(startedAt)) return false;
  const elapsed = Date.now() - startedAt;
  return elapsed >= 1800 && elapsed <= 2 * 60 * 60 * 1000;
}

function originFromUrl(value: string) {
  try {
    return new URL(value).origin;
  } catch {
    return "";
  }
}

export function allowedOrigins() {
  const origins = new Set(
    [
      productionSiteUrl,
      siteUrl,
      "https://genesisconnectstudio.com",
      "https://www.genesisconnectstudio.com",
      "http://localhost:3000",
      "http://localhost:3001",
      "http://127.0.0.1:3000",
    ].map(originFromUrl)
  );

  if (process.env.VERCEL_URL) {
    origins.add(originFromUrl(`https://${process.env.VERCEL_URL}`));
  }

  origins.delete("");
  return origins;
}

export function isAllowedOrigin(request: Request) {
  const allowed = allowedOrigins();
  const origin = request.headers.get("origin");
  if (origin && allowed.has(originFromUrl(origin))) return true;

  const referer = request.headers.get("referer");
  if (referer && allowed.has(originFromUrl(referer))) return true;

  return process.env.NODE_ENV !== "production" && !origin && !referer;
}

export function isJsonRequest(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  return contentType.toLowerCase().includes("application/json");
}

export function isPayloadTooLarge(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  return Number.isFinite(length) && length > 20_000;
}
