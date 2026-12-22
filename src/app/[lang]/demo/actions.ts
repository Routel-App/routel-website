"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * The demo request. It reaches us three ways, any of which counts as saved:
 *   - an e-mail to the team's mailbox (SMTP_HOST, SMTP_USER, SMTP_PASS; the
 *     mail provider's own SMTP, with the mailbox's app password);
 *   - a copy posted to LEADS_WEBHOOK_URL (a Google Sheet's Apps Script, say);
 *   - nothing configured yet: the form falls back to opening the visitor's
 *     mail app, as the site did before, so no request is ever lost silently.
 * The visitor also gets a short confirmation e-mail when SMTP is set.
 * Set up: docs/leads.md.
 */

export type DemoField = "name" | "email" | "company" | "message" | "phone";
export type DemoResult =
  | { status: "ok" }
  | { status: "invalid"; fields: DemoField[] }
  | { status: "fallback" }
  | { status: "captcha" }
  | { status: "error" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+0-9 ()-]{5,40}$/;
const ACTIVITIES = ["forwarder", "nvocc", "agency", "customs", "warehouse", "other"];
const SIZES = ["1-5", "6-20", "21-50", "50+"];
const SLUG_RE = /^[\w .&/-]{0,80}$/;
/** What we tell the visitor to expect; change it here if the team can't keep it. */
const REPLY_WINDOW = { en: "one business day", ar: "يوم عمل واحد" } as const;
/** A real person takes longer than this to fill the form. */
const MIN_FILL_MS = 2000;

const hits = new Map<string, number[]>();
function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

function field(data: FormData, key: string, max: number): string {
  return String(data.get(key) ?? "").trim().slice(0, max);
}

function safeAttribution(raw: string): Record<string, string> {
  try {
    const o = JSON.parse(raw.slice(0, 2000));
    if (!o || typeof o !== "object") return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(o as Record<string, unknown>)) if (typeof v === "string" && /^[a-z_]{1,20}$/.test(k)) out[k] = v.slice(0, 200);
    return out;
  } catch {
    return {};
  }
}

async function humanCheck(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Turnstile not switched on
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(8000),
    });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch (e) {
    console.error("demo request: Turnstile check failed to run", e);
    return true; // do not turn real people away because Cloudflare did not answer
  }
}

export async function submitDemoRequest(data: FormData): Promise<DemoResult> {
  // Bots fill the hidden field and answer within a blink; to them it looks like success.
  if (field(data, "website", 200)) return { status: "ok" };
  const filledIn = Date.now() - Number(field(data, "formTime", 20));
  if (!Number.isFinite(filledIn) || filledIn < MIN_FILL_MS) return { status: "ok" };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? h.get("x-real-ip") ?? "unknown").split(",")[0].trim();
  if (tooMany(ip)) return { status: "error" };

  const rawLocale = field(data, "locale", 5);
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const lead = {
    name: oneLine(field(data, "name", 120)),
    email: field(data, "email", 254),
    company: oneLine(field(data, "company", 160)),
    country: oneLine(field(data, "country", 80)),
    phone: oneLine(field(data, "phone", 40)),
    activity: field(data, "activity", 20),
    teamSize: field(data, "teamSize", 10),
    interest: SLUG_RE.test(field(data, "plan", 80)) ? field(data, "plan", 80) : "",
    message: field(data, "message", 2000),
  };
  const fields: DemoField[] = [];
  if (lead.name.length < 2) fields.push("name");
  if (!EMAIL_RE.test(lead.email)) fields.push("email");
  if (lead.company.length < 2) fields.push("company");
  if (lead.phone && !PHONE_RE.test(lead.phone)) fields.push("phone");
  if (fields.length) return { status: "invalid", fields };
  if (lead.activity && !ACTIVITIES.includes(lead.activity)) lead.activity = "";
  if (!SIZES.includes(lead.teamSize)) lead.teamSize = "";

  const smtp = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS ? { host: process.env.SMTP_HOST, user: process.env.SMTP_USER, pass: process.env.SMTP_PASS, port: Number(process.env.SMTP_PORT ?? 465) } : null;
  const hook = process.env.LEADS_WEBHOOK_URL;
  if (!smtp && !hook) return { status: "fallback" };

  if (!(await humanCheck(field(data, "cf-turnstile-response", 4096), ip))) return { status: "captcha" };

  const source = safeAttribution(field(data, "attribution", 2000));
  const sent = new Date().toISOString();
  const opt = (label: string, value: string | undefined) => (value ? `${label}: ${value}` : null);
  const clickIds = ["gclid", "fbclid", "msclkid", "li_fat_id"].filter((k) => source[k]).join(", ");
  const text = [
    "New demo request from the website",
    "",
    opt("Name", lead.name),
    opt("Work email", lead.email),
    opt("Company", lead.company),
    opt("Country", lead.country),
    opt("WhatsApp / phone", lead.phone),
    opt("Activity", lead.activity),
    opt("Team size", lead.teamSize),
    opt("Interested in", lead.interest),
    lead.message ? `\nMessage:\n${lead.message}` : null,
    "",
    "Where it came from",
    `Campaign: ${[source.utm_source, source.utm_medium, source.utm_campaign].filter(Boolean).join(" / ") || "none (direct, organic or untagged)"}`,
    opt("Keyword", source.utm_term),
    opt("Ad", source.utm_content),
    opt("Ad click id", clickIds),
    `Came from: ${source.referrer || "no referrer"}`,
    `Landing page: ${source.landing || "unknown"}`,
    `Site language: ${locale}`,
    `Sent: ${sent}`,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");

  let saved = false;
  let teamMailSent = false;
  const transport = smtp
    ? nodemailer.createTransport({ host: smtp.host, port: smtp.port, secure: smtp.port === 465, auth: { user: smtp.user, pass: smtp.pass }, connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000 })
    : null;

  if (transport && smtp) {
    try {
      await transport.sendMail({
        from: `"ROUTEL website" <${smtp.user}>`,
        to: process.env.LEADS_TO_EMAIL ?? site.email,
        replyTo: `"${lead.name.replace(/"/g, "")}" <${lead.email}>`,
        subject: `Demo request: ${lead.company}${lead.country ? ` (${lead.country})` : ""}`,
        text,
      });
      saved = teamMailSent = true;
    } catch (e) {
      console.error("demo request: the team e-mail failed", e);
    }
  }

  if (hook) {
    try {
      const res = await fetch(hook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...lead, ...source, locale, sent }),
        signal: AbortSignal.timeout(8000),
        redirect: "follow",
      });
      if (res.ok) saved = true;
      else console.error("demo request: the webhook answered", res.status);
    } catch (e) {
      console.error("demo request: the webhook failed", e);
    }
  }

  if (!saved) return { status: "error" };

  // The visitor's confirmation is a courtesy: if it fails, the request is still ours.
  if (transport && smtp && teamMailSent) {
    const ar = locale === "ar";
    try {
      await transport.sendMail({
        from: `"ROUTEL" <${smtp.user}>`,
        to: lead.email,
        replyTo: site.email,
        subject: ar ? "استلمنا طلب العرض التجريبي لـ ROUTEL" : "We received your ROUTEL demo request",
        text: ar
          ? `مرحباً ${lead.name}،\n\nشكراً لطلبك عرضاً تجريبياً لـ ROUTEL. استلمنا طلب ${lead.company}، وسنرد على هذا البريد خلال ${REPLY_WINDOW.ar} لنتفق على موعد مناسب.\n\nوإلى ذلك الحين يمكنك تصفّح دليل الاستخدام: ${site.url}/ar/docs\n\nROUTEL\n${site.email}`
          : `Hello ${lead.name},\n\nThanks for asking for a ROUTEL demo. We have received the request for ${lead.company} and will reply to this address within ${REPLY_WINDOW.en} to agree a time.\n\nIn the meantime you can browse the user guide: ${site.url}/docs\n\nROUTEL\n${site.email}`,
      });
    } catch (e) {
      console.error("demo request: the confirmation to the visitor failed", e);
    }
  }
  return { status: "ok" };
}
