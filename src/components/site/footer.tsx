import Link from "@/components/i18n/link";
import { logoTagline, site } from "@/lib/site";
import { getModules } from "@/lib/modules";
import type { Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-server";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";

const platformSlugs = ["bookings", "business-partners", "crm", "quotations", "invoicing", "accounting", "bill-of-lading", "ai-assistant"];

const copy = {
  en: {
    platform: "Platform",
    allModules: "All modules",
    allFeatures: "All features",
    resources: "Resources",
    introduction: "Introduction",
    glossary: "Glossary",
    company: "Company",
    about: "About ROUTEL",
    pricing: "Pricing",
    demo: "Request a demo",
    terms: "Terms of use",
    privacy: "Privacy policy",
    blurb: "The Logistics & Supply Chain Platform, with the rules of the trade built in. Built from the system a working freight forwarder runs on every day.",
    rights: "All rights reserved.",
    origin: "Grown inside a working freight forwarder in Malaysia.",
    contact: "Contact",
  },
  ar: {
    platform: "المنصة",
    allModules: "جميع الوحدات",
    allFeatures: "جميع الميزات",
    resources: "الموارد",
    introduction: "مقدمة",
    glossary: "المصطلحات",
    company: "الشركة",
    about: "عن ROUTEL",
    pricing: "الأسعار",
    demo: "اطلب عرضاً تجريبياً",
    terms: "شروط الاستخدام",
    privacy: "سياسة الخصوصية",
    blurb: "منصة الخدمات اللوجستية وسلاسل الإمداد، وقواعد المهنة مدمجة فيها. بُني من النظام الذي تعمل عليه شركة شحن قائمة كل يوم.",
    rights: "جميع الحقوق محفوظة.",
    origin: "نشأ داخل شركة شحن عاملة في ماليزيا.",
    contact: "تواصل معنا",
  },
} satisfies Record<Locale, Record<string, string>>;

export async function Footer() {
  const locale = await getLocale();
  const t = copy[locale];
  const modules = getModules(locale);

  const columns = [
    {
      heading: t.platform,
      links: [
        ...platformSlugs
          .map((slug) => modules.find((m) => m.slug === slug))
          .filter((m): m is NonNullable<typeof m> => Boolean(m))
          .map((m) => ({ label: m.name, href: `/platform/${m.slug}` })),
        { label: t.allModules, href: "/platform" },
        { label: t.allFeatures, href: "/features" },
      ],
    },
    {
      heading: t.resources,
      links: [
        { label: t.introduction, href: "/docs" },
        { label: t.glossary, href: "/glossary" },
      ],
    },
    {
      heading: t.company,
      links: [
        { label: t.about, href: "/about" },
        { label: t.pricing, href: "/pricing" },
        { label: t.demo, href: "/demo" },
        { label: t.terms, href: "/terms" },
        { label: t.privacy, href: "/privacy" },
      ],
    },
  ];

  return (
    <footer className="bg-ink-950 pt-16 text-white/70">
      <Container className="pb-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo inverse tagline={logoTagline[locale]} />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {t.blurb}
            </p>
            <p className="mt-4 text-sm text-white/60">
              {t.contact}:{" "}
              <a href={`mailto:${site.email}`} dir="ltr" className="font-medium text-white/80 transition-colors hover:text-white">
                {site.email}
              </a>
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold text-white">{col.heading}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} <span dir="ltr">{site.legalName}</span>. {t.rights}
          </p>
          <p>{t.origin}</p>
        </div>
      </Container>
    </footer>
  );
}
