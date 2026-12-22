import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/legal/legal-page";
import { privacy } from "@/lib/legal/privacy";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const t = privacy[await getLocale()];
  return { title: t.metaTitle, description: t.metaDescription, alternates: await pageAlternates("/privacy", { ms: `${site.url}/privacy/ms`, id: `${site.url}/privacy/id` }) };
}

export default async function Page() {
  const locale = await getLocale();
  return <LegalPage locale={locale} doc={privacy[locale]} other="terms" />;
}
