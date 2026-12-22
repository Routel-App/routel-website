import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/legal/legal-page";
import { terms } from "@/lib/legal/terms";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const t = terms[await getLocale()];
  return { title: t.metaTitle, description: t.metaDescription, alternates: await pageAlternates("/terms", { ms: `${site.url}/terms/ms`, id: `${site.url}/terms/id` }) };
}

export default async function Page() {
  const locale = await getLocale();
  return <LegalPage locale={locale} doc={terms[locale]} other="privacy" />;
}
