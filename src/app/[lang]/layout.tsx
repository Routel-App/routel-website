import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "../globals.css";
import { site, siteCopy } from "@/lib/site";
import { dirFor, locales } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-server";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { AttributionCapture } from "@/components/site/attribution-capture";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const copy = siteCopy[locale];
  const title = `${site.name} – ${copy.tagline}`;
  // The share image (1200×630) is the same on every page and in both languages.
  const image = {
    url: "/brand/og-image.jpg",
    width: 1200,
    height: 630,
    alt: "ROUTEL: the operating system that knows shipping the way its experts do",
  };
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s — ${site.name}` },
    description: copy.description,
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description: copy.description,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: copy.description, images: [image] },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#121316",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  return (
    <html lang={locale} dir={dirFor(locale)} className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Before first paint: lets CSS hold scroll reveals back only when JS will run them (components/motion/reveal.tsx). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-full flex-col">
        <LocaleProvider locale={locale}>
          <AttributionCapture />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LocaleProvider>
        {/* Google Analytics (GA4). Page views on client-side navigation come from GA4's enhanced measurement. */}
        {site.gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.gaId}');`}
            </Script>
          </>
        ) : null}
        <Analytics />
      </body>
    </html>
  );
}
