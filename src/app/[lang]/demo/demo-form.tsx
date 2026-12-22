"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "@/components/i18n/link";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeHref, type Locale } from "@/lib/i18n";
import { readAttribution } from "@/lib/attribution";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { submitDemoRequest, type DemoField, type DemoResult } from "./actions";

/**
 * The demo request. The form sends it to the server (actions.ts), which mails
 * it to the team and confirms to the visitor; then the visitor lands on the
 * thank-you page, which is also where the ad conversion is counted. Until the
 * mailbox is connected (docs/leads.md) the server answers "fallback" and the
 * form does what the site always did: it opens the visitor's own mail app
 * with the message written, and shows the address for anyone without one.
 */

type Field = DemoField;

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+0-9 ()-]{5,40}$/;
/** Cloudflare Turnstile, when its site key is set at build time; the server checks the answer. */
const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const inputCls =
  "h-11 w-full rounded-xl border border-fog-200 bg-white px-3.5 text-[15px] text-ink-900 shadow-[inset_0_1px_2px_rgb(11_20_38/0.03)] placeholder:text-fog-400 transition-[border-color,box-shadow] focus:border-spark-500 focus:outline-none focus:ring-4 focus:ring-spark-100";

const copy = {
  en: {
    honeypot: "Website",
    optional: "optional",
    name: "Your name",
    namePh: "Sara Ahmad",
    email: "Work email",
    company: "Company",
    companyPh: "Your forwarding company",
    country: "Country",
    countryPh: "Qatar",
    phone: "WhatsApp or phone",
    phonePh: "+974 5555 0000",
    activity: "What does your company do?",
    activityPh: "Choose one",
    activities: ["Freight forwarder", "NVOCC", "Shipping agency", "Customs broker", "Warehouse or 3PL", "Other"],
    teamSize: "Team size",
    teamSizePh: "How many people will use ROUTEL?",
    sizes: ["1 to 5", "6 to 20", "21 to 50", "More than 50"],
    message: "What would you like to see?",
    messagePh: "Tell us about your routes, volumes, or the part of your process that hurts the most.",
    submit: "Request the demo",
    sending: "Sending…",
    privacy: "We use your details only to arrange the demo and reply to you. No newsletter, no drip campaign.",
    privacyLink: "Privacy policy",
    errName: "Please tell us your name.",
    errEmail: "Enter a valid work email.",
    errCompany: "Please tell us your company.",
    errPhone: "Use digits, spaces and + only.",
    errMessage: "Keep the message under 2000 characters.",
    errSend: "We couldn't send your request. Please try again, or write to us at {email}.",
    errCaptcha: "We couldn't confirm you're a person. Please try again.",
    fix: "A few fields need attention.",
    opened: "Your email app should now show the message",
    openedBody: "Check it and press send. If nothing opened, write to us directly at {email}.",
    again: "Open it again",
    edit: "Change the details",
    subject: "Demo request: {company}",
    bodyIntro: "Hello,\n\nI'd like a demo of ROUTEL.",
    bodyName: "Name",
    bodyEmail: "Work email",
    bodyCompany: "Company",
    bodyCountry: "Country",
    bodyPhone: "WhatsApp / phone",
    bodyActivity: "Activity",
    bodyTeam: "Team size",
    bodyPlan: "Interested in",
    bodyMessage: "What I'd like to see",
  },
  ar: {
    honeypot: "الموقع الإلكتروني",
    optional: "اختياري",
    name: "اسمك",
    namePh: "سارة أحمد",
    email: "بريد العمل الإلكتروني",
    company: "الشركة",
    companyPh: "اسم شركة الشحن الخاصة بك",
    country: "الدولة",
    countryPh: "قطر",
    phone: "واتساب أو الهاتف",
    phonePh: "+974 5555 0000",
    activity: "ما نشاط شركتك؟",
    activityPh: "اختر واحداً",
    activities: ["وكيل شحن", "ناقل غير مالك للسفن (NVOCC)", "وكالة ملاحية", "مخلّص جمركي", "مستودعات أو 3PL", "أخرى"],
    teamSize: "حجم الفريق",
    teamSizePh: "كم شخصاً سيستخدم ROUTEL؟",
    sizes: ["من 1 إلى 5", "من 6 إلى 20", "من 21 إلى 50", "أكثر من 50"],
    message: "ما الذي تود أن تراه؟",
    messagePh: "أخبرنا عن مسارات الشحن لديك، أو أحجام شحناتك، أو الجزء الأكثر إرهاقاً في عملياتك.",
    submit: "اطلب العرض التجريبي",
    sending: "جارٍ الإرسال…",
    privacy: "نستخدم بياناتك فقط لترتيب العرض التجريبي والرد عليك. لا نشرات بريدية ولا رسائل تسويقية متتابعة.",
    privacyLink: "سياسة الخصوصية",
    errName: "يرجى إخبارنا باسمك.",
    errEmail: "أدخل بريداً إلكترونياً صالحاً للعمل.",
    errCompany: "يرجى إخبارنا باسم شركتك.",
    errPhone: "استخدم الأرقام والمسافات وعلامة + فقط.",
    errMessage: "يجب ألا تتجاوز الرسالة 2000 حرف.",
    errSend: "تعذّر إرسال طلبك. حاول مرة أخرى، أو راسلنا على {email}.",
    errCaptcha: "تعذّر التأكد من أنك شخص حقيقي. حاول مرة أخرى.",
    fix: "بعض الحقول تحتاج إلى مراجعة.",
    opened: "يُفترض أن تظهر الرسالة الآن في تطبيق البريد",
    openedBody: "راجعها واضغط «إرسال». وإن لم يُفتح شيء، راسلنا مباشرة على {email}.",
    again: "افتحها مرة أخرى",
    edit: "عدّل البيانات",
    subject: "طلب عرض تجريبي: {company}",
    bodyIntro: "مرحباً،\n\nأود مشاهدة عرض تجريبي لـ ROUTEL.",
    bodyName: "الاسم",
    bodyEmail: "بريد العمل",
    bodyCompany: "الشركة",
    bodyCountry: "الدولة",
    bodyPhone: "واتساب / هاتف",
    bodyActivity: "النشاط",
    bodyTeam: "حجم الفريق",
    bodyPlan: "ما يهمني",
    bodyMessage: "ما أود رؤيته",
  },
} satisfies Record<Locale, Record<string, string | string[]>>;

const sizeValues = ["1-5", "6-20", "21-50", "50+"];
const activityValues = ["forwarder", "nvocc", "agency", "customs", "warehouse", "other"];

function FieldBox({ label, name, error, optional, children }: { label: string; name: string; error?: string; optional?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink-900">
        {label}
        {optional ? <span className="ms-1.5 text-xs font-normal text-fog-400">({optional})</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const fill = (s: string, values: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => values[k] ?? "");

export function DemoForm({ plan }: { plan?: string }) {
  const locale = useLocale();
  const t = copy[locale];
  const router = useRouter();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [mailto, setMailto] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const emailLink = (
    <a href={`mailto:${site.email}`} dir="ltr" className="font-semibold text-spark-700 hover:text-spark-800">
      {site.email}
    </a>
  );
  const withEmail = (s: string) => {
    const [before, after] = s.split("{email}");
    return (
      <>
        {before}
        {emailLink}
        {after}
      </>
    );
  };

  /** The old way, until the server can send: the visitor's own mail app, with the message written. */
  const openMailApp = (data: FormData) => {
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const size = sizeValues.indexOf(get("teamSize"));
    const act = activityValues.indexOf(get("activity"));
    const lines = [
      t.bodyIntro,
      "",
      `${t.bodyName}: ${get("name")}`,
      `${t.bodyEmail}: ${get("email")}`,
      `${t.bodyCompany}: ${get("company")}`,
      get("country") ? `${t.bodyCountry}: ${get("country")}` : "",
      get("phone") ? `${t.bodyPhone}: ${get("phone")}` : "",
      act >= 0 ? `${t.bodyActivity}: ${t.activities[act]}` : "",
      size >= 0 ? `${t.bodyTeam}: ${t.sizes[size]}` : "",
      plan ? `${t.bodyPlan}: ${plan}` : "",
      get("message") ? `\n${t.bodyMessage}:\n${get("message")}` : "",
    ].filter((l, i) => i < 2 || l !== "");
    const url = `mailto:${site.email}?subject=${encodeURIComponent(fill(t.subject, { company: get("company") }))}&body=${encodeURIComponent(lines.join("\n"))}`;
    setMailto(url);
    window.location.href = url;
  };

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    if (get("website")) return; // bots fill the hidden field
    const next: Partial<Record<Field, string>> = {};
    if (get("name").length < 2) next.name = t.errName;
    if (!EMAIL_RE.test(get("email"))) next.email = t.errEmail;
    if (get("company").length < 2) next.company = t.errCompany;
    if (get("phone") && !PHONE_RE.test(get("phone"))) next.phone = t.errPhone;
    if (get("message").length > 2000) next.message = t.errMessage;
    setErrors(next);
    setNotice(null);
    if (Object.keys(next).length) return;

    data.set("formTime", String(startedAt.current));
    data.set("attribution", readAttribution());
    data.set("locale", locale);
    if (plan) data.set("plan", plan);

    startTransition(async () => {
      let result: DemoResult;
      try {
        result = await submitDemoRequest(data);
      } catch {
        result = { status: "error" };
      }
      if (result.status === "ok") {
        router.push(localizeHref("/demo/thanks", locale));
        return;
      }
      if (result.status === "fallback") {
        openMailApp(data);
        return;
      }
      if (result.status === "invalid") {
        const labels: Record<Field, string> = { name: t.errName, email: t.errEmail, company: t.errCompany, phone: t.errPhone, message: t.errMessage };
        setErrors(Object.fromEntries(result.fields.map((f) => [f, labels[f]])));
        return;
      }
      setNotice(result.status === "captcha" ? t.errCaptcha : t.errSend);
      window.turnstile?.reset();
    });
  };

  if (mailto) {
    return (
      <div className="rounded-2xl border border-spark-200 bg-spark-50 p-8 text-center">
        <Mail className="mx-auto h-10 w-10 text-spark-600" strokeWidth={1.75} />
        <h2 className="font-display mt-4 text-xl font-bold text-ink-900">{t.opened}</h2>
        <p className="mt-2 text-sm text-fog-600">{withEmail(t.openedBody)}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={mailto} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink-900 px-5 text-sm font-medium text-white hover:bg-ink-800">
            {t.again}
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </a>
          <Button type="button" variant="secondary" size="md" onClick={() => setMailto(null)}>
            {t.edit}
          </Button>
        </div>
      </div>
    );
  }

  const e = errors;
  const hasErrors = Object.keys(e).length > 0;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Honeypot: hidden from people, attractive to bots. */}
      <div className="absolute -start-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
        <label>
          {t.honeypot} <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldBox label={t.name} name="name" error={e.name}>
          <input id="name" name="name" required autoComplete="name" className={cn(inputCls, e.name && "border-red-400")} placeholder={t.namePh} />
        </FieldBox>
        <FieldBox label={t.email} name="email" error={e.email}>
          <input id="email" name="email" type="email" dir="ltr" required autoComplete="email" className={cn(inputCls, e.email && "border-red-400")} placeholder="sara@yourforwarder.com" />
        </FieldBox>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldBox label={t.company} name="company" error={e.company}>
          <input id="company" name="company" required autoComplete="organization" className={cn(inputCls, e.company && "border-red-400")} placeholder={t.companyPh} />
        </FieldBox>
        <FieldBox label={t.country} name="country" optional={t.optional}>
          <input id="country" name="country" autoComplete="country-name" className={inputCls} placeholder={t.countryPh} />
        </FieldBox>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldBox label={t.phone} name="phone" error={e.phone} optional={t.optional}>
          <input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" className={cn(inputCls, e.phone && "border-red-400")} placeholder={t.phonePh} />
        </FieldBox>
        <FieldBox label={t.activity} name="activity" optional={t.optional}>
          <select id="activity" name="activity" className={cn(inputCls, "appearance-none")} defaultValue="">
            <option value="" disabled>
              {t.activityPh}
            </option>
            {activityValues.map((v, i) => (
              <option key={v} value={v}>
                {t.activities[i]}
              </option>
            ))}
          </select>
        </FieldBox>
      </div>

      <FieldBox label={t.teamSize} name="teamSize" optional={t.optional}>
        <select id="teamSize" name="teamSize" className={cn(inputCls, "appearance-none")} defaultValue="">
          <option value="" disabled>
            {t.teamSizePh}
          </option>
          {sizeValues.map((v, i) => (
            <option key={v} value={v}>
              {t.sizes[i]}
            </option>
          ))}
        </select>
      </FieldBox>

      <FieldBox label={t.message} name="message" error={e.message} optional={t.optional}>
        <textarea id="message" name="message" rows={4} className={cn(inputCls, "h-auto py-3")} placeholder={t.messagePh} />
      </FieldBox>

      {turnstileKey ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile" data-sitekey={turnstileKey} data-language={locale} />
        </>
      ) : null}

      {hasErrors ? (
        <p role="alert" className="text-sm text-red-600">
          {t.fix}
        </p>
      ) : null}
      {notice ? (
        <p role="alert" className="text-sm text-red-600">
          {withEmail(notice)}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={pending}>
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 rtl:-scale-x-100" />}
        {pending ? t.sending : t.submit}
      </Button>
      <p className="text-xs leading-relaxed text-fog-500">
        {t.privacy}{" "}
        <Link href="/privacy" className="font-medium text-fog-700 underline underline-offset-2 hover:text-ink-900">
          {t.privacyLink}
        </Link>
      </p>
    </form>
  );
}
