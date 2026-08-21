import { NextResponse } from "next/server";
import { saveContactInquiry } from "@/lib/contactInbox";
import {
  BUDGET_LABELS,
  FIELD_LIMITS,
  PROJECT_LABELS,
  isAllowedBudget,
  isAllowedOrigin,
  isAllowedProjectType,
  isJsonRequest,
  isPayloadTooLarge,
  isSuspiciousPayload,
  isValidEmail,
  isValidStartedAt,
  sanitizeLine,
  sanitizeMultiline,
} from "@/lib/contactSecurity";
import { businessEmail, formSubmitId, productionSiteUrl } from "@/lib/seo";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 3;
const recentSubmissions = new Map<string, number[]>();

function getClientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const stamps = (recentSubmissions.get(ip) ?? []).filter((stamp) => now - stamp < RATE_WINDOW_MS);
  recentSubmissions.set(ip, stamps);
  if (stamps.length >= RATE_MAX) return true;
  if (stamps.some((stamp) => now - stamp < 8000)) return true;
  return false;
}

function markSubmitted(ip: string) {
  const stamps = recentSubmissions.get(ip) ?? [];
  stamps.push(Date.now());
  recentSubmissions.set(ip, stamps);
}

function jsonError(code: string, status: number) {
  return NextResponse.json({ error: code }, { status });
}

async function relayToFormSubmit(fields: {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
}) {
  const response = await fetch(`https://formsubmit.co/ajax/${formSubmitId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: productionSiteUrl,
      Referer: `${productionSiteUrl}/fr/contact`,
    },
    body: JSON.stringify({
      name: fields.name,
      email: fields.email,
      _replyto: fields.email,
      company: fields.company || "—",
      projectType: fields.projectType,
      budget: fields.budget,
      message: fields.message,
      site: productionSiteUrl,
      page: `${productionSiteUrl}/fr/contact`,
      _subject: `Nouveau projet — ${fields.name}`.slice(0, 120),
      _template: "table",
      _captcha: "false",
      _next: `${productionSiteUrl}/fr/contact`,
    }),
    signal: AbortSignal.timeout(12000),
  });

  if (!response.ok) {
    throw new Error(`formsubmit_${response.status}`);
  }
}

export async function POST(request: Request) {
  if (!isJsonRequest(request) || isPayloadTooLarge(request) || !isAllowedOrigin(request)) {
    return jsonError("invalid", 400);
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return jsonError("rate_limited", 429);
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError("invalid", 400);
  }

  if (sanitizeLine(payload._gotcha, 80) || sanitizeLine(payload._honey, 80)) {
    return NextResponse.json({ ok: true });
  }

  if (!isValidStartedAt(payload.startedAt)) {
    return jsonError("invalid", 400);
  }

  const name = sanitizeLine(payload.name, FIELD_LIMITS.name);
  const email = sanitizeLine(payload.email, FIELD_LIMITS.email).toLowerCase();
  const company = sanitizeLine(payload.company, FIELD_LIMITS.company);
  const projectType = sanitizeLine(payload.projectType, 32);
  const budget = sanitizeLine(payload.budget, 32);
  const message = sanitizeMultiline(payload.message, FIELD_LIMITS.message);

  if (
    !name ||
    !isValidEmail(email) ||
    !isAllowedProjectType(projectType) ||
    !isAllowedBudget(budget) ||
    message.length < 8
  ) {
    return jsonError("invalid", 400);
  }

  const combined = `${name} ${email} ${company} ${message}`;
  if (isSuspiciousPayload(combined)) {
    return jsonError("invalid", 400);
  }

  const inquiry = {
    receivedAt: new Date().toISOString(),
    name,
    email,
    company,
    budget: BUDGET_LABELS[budget],
    projectType: PROJECT_LABELS[projectType],
    message,
  };

  try {
    await saveContactInquiry(inquiry);
  } catch (error) {
    console.error("Contact inbox write error", error);
    return jsonError("send_failed", 500);
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const subject = `Nouveau projet — ${name}`;
    const text = [
      `Nouvelle demande depuis ${productionSiteUrl.replace("https://", "")}`,
      "",
      `Nom : ${name}`,
      `Email : ${email}`,
      `Entreprise : ${company || "—"}`,
      `Type de projet : ${inquiry.projectType}`,
      `Budget : ${inquiry.budget}`,
      "",
      "Projet :",
      message,
    ].join("\n");

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Genesis Connect <onboarding@resend.dev>",
          to: [businessEmail],
          reply_to: email,
          subject,
          text,
        }),
      });

      if (!response.ok) {
        console.error("Resend contact error", await response.text());
      }
    } catch (error) {
      console.error("Resend contact error", error);
    }
  } else {
    try {
      await relayToFormSubmit({
        name,
        email,
        company,
        projectType: inquiry.projectType,
        budget: inquiry.budget,
        message,
      });
    } catch (error) {
      console.error("FormSubmit contact error", error);
    }
  }

  markSubmitted(ip);
  return NextResponse.json({ ok: true });
}
