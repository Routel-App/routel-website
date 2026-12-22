import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import { DocPage } from "@/components/docs/doc-page";
import { allDocPages, INDEX_SLUG, readDoc } from "@/lib/docs";
import { getLocale } from "@/lib/locale-server";

export const dynamicParams = false;

export function generateStaticParams() {
  return allDocPages()
    .filter((d) => d.slug !== INDEX_SLUG)
    .map((d) => ({ slug: [d.slug] }));
}

export async function generateMetadata(props: PageProps<"/[lang]/docs/[...slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const locale = await getLocale();
  const doc = readDoc(slug.join("/"), locale);
  if (!doc) return {};
  return { title: `${doc.frontmatter.title} · ${locale === "ar" ? "التوثيق" : "Docs"}`, description: doc.frontmatter.description, alternates: await pageAlternates(`/docs/${slug.join("/")}`) };
}

export default async function DocsSlugPage(props: PageProps<"/[lang]/docs/[...slug]">) {
  const { slug } = await props.params;
  const key = slug.join("/");
  const doc = readDoc(key, await getLocale());
  if (!doc) notFound();
  return <DocPage slug={key} source={doc.source} frontmatter={doc.frontmatter} />;
}
