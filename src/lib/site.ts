import type { Locale } from "./i18n";

export const site = {
  name: "ROUTEL",
  /**
   * The platform's one legal name (founder's decision, 2026-11-28): used
   * wherever the site names the legal party — the terms, the privacy
   * policy, the footer's copyright line and the organization data. Kept in
   * Latin script on the Arabic pages too. "ROUTEL" stays the short brand.
   */
  legalName: "ROUTEL – Logistics & Supply Chain Platform",
  /**
   * The public address, with www: routel.app (no www) redirects to it, so it is
   * the one address every canonical link, sitemap entry and share image uses.
   * A NEXT_PUBLIC_SITE_URL that names the bare domain is read as the www one.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.routel.app").replace(/^(https?:\/\/)routel\.app/, "$1www.routel.app").replace(/\/$/, ""),
  cta: { href: "/demo" },
  /** The public contact address, shown in the footer and on the About page. */
  email: "info@routel.app",
  /** Google Analytics 4 measurement ID; empty disables the tag. */
  gaId: "G-CK0B8P2GN4",
} as const;

type SiteCopy = {
  tagline: string;
  description: string;
  /** `hint` shows as a hover card under the link (and under it in the mobile menu). */
  nav: Array<{ label: string; href: string; hint?: string }>;
  /** The assistant's one-line pitch, used in the hero, the navbar and the product menu. */
  aiTagline: string;
  ctaLabel: string;
};

/** The product line under the wordmark in the navbar and footer. */
export const logoTagline: Record<Locale, string> = { en: "Logistics & Supply Chain", ar: "اللوجستيات وسلاسل الإمداد" };

export const siteCopy: Record<Locale, SiteCopy> = {
  en: {
    tagline: "Logistics & Supply Chain Platform",
    description:
      "ROUTEL is a Logistics & Supply Chain Platform with the rules of the trade built in: sea and air freight, consolidation and LCL, customs, documents, finance and accounting in one place, and an AI assistant that acts after you confirm.",
    nav: [
      { label: "AI Assistant", href: "/platform/ai-assistant", hint: "Built into ROUTEL: reads, drafts and acts after you confirm" },
      { label: "Pricing", href: "/pricing" },
      { label: "Company", href: "/about" },
    ],
    ctaLabel: "Request a demo",
    aiTagline: "ROUTEL's built-in AI assistant reads, drafts and acts after you confirm",
  },
  ar: {
    tagline: "منصة الخدمات اللوجستية وسلاسل الإمداد",
    description:
      "ROUTEL منصة للخدمات اللوجستية وسلاسل الإمداد، وقواعد المهنة مدمجة فيها: الشحن البحري والجوي، والتجميع وLCL، والتخليص الجمركي، والمستندات، والمالية والمحاسبة في مكان واحد، ومساعد ذكي ينفّذ بعد تأكيدك.",
    nav: [
      { label: "المساعد الذكي", href: "/platform/ai-assistant", hint: "مدمج في ROUTEL: يقرأ ويجهّز وينفّذ بعد تأكيدك" },
      { label: "الأسعار", href: "/pricing" },
      { label: "الشركة", href: "/about" },
    ],
    ctaLabel: "اطلب عرضاً تجريبياً",
    aiTagline: "مساعد ذكي مدمج في ROUTEL يقرأ ويجهّز وينفّذ بعد تأكيدك",
  },
};
