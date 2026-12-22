import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import Link from "@/components/i18n/link";
import type { Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-server";
import { LeadTracker } from "./lead-tracker";

const copy = {
  en: {
    metaTitle: "Request received",
    eyebrow: "Request received",
    title: "Thank you. We'll be in touch within one business day.",
    lead: "We've received your request and will reply to the email you gave us to agree a time. The demo is twenty minutes, on one real shipment of yours.",
    stepsTitle: "What happens next",
    steps: [
      { title: "We read your request", text: "Your routes, your volumes and what you told us you want to see." },
      { title: "We email you a few times", text: "Pick the one that suits you, or suggest your own." },
      { title: "You see your own shipment", text: "From the quotation to the ledger, in ROUTEL, with the AI assistant doing the typing." },
    ],
    meanwhile: "Meanwhile",
    docs: "Read the user guide",
    solutions: "See the solutions",
    home: "Back to the home page",
  },
  ar: {
    metaTitle: "استلمنا طلبك",
    eyebrow: "استلمنا طلبك",
    title: "شكراً لك. سنتواصل معك خلال يوم عمل واحد.",
    lead: "استلمنا طلبك وسنرد على البريد الذي أعطيتنا إياه لنتفق على موعد. العرض عشرون دقيقة، على شحنة حقيقية واحدة من شحناتك.",
    stepsTitle: "ماذا يحدث الآن",
    steps: [
      { title: "نقرأ طلبك", text: "مسارات الشحن لديك، وأحجامك، وما ذكرتَ أنك تريد رؤيته." },
      { title: "نرسل لك عدة مواعيد", text: "اختر ما يناسبك، أو اقترح موعدك." },
      { title: "تشاهد شحنتك أنت", text: "من عرض السعر إلى دفتر الأستاذ، في ROUTEL، والمساعد الذكي يتولى الكتابة." },
    ],
    meanwhile: "وإلى ذلك الحين",
    docs: "اقرأ دليل الاستخدام",
    solutions: "شاهد الحلول",
    home: "العودة إلى الرئيسية",
  },
} satisfies Record<Locale, Record<string, unknown>>;

/** The page after a demo request: its own address, so an ad campaign can count visits to it as conversions. Not for search results. */
export async function generateMetadata(): Promise<Metadata> {
  return { title: copy[await getLocale()].metaTitle, robots: { index: false, follow: false } };
}

export default async function ThanksPage() {
  const t = copy[await getLocale()];
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="grid-fade absolute inset-0 -z-10" />
      <LeadTracker />
      <Container className="max-w-3xl py-20 sm:py-28">
        <Reveal>
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-spark-50 text-spark-600 ring-1 ring-spark-200">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-spark-600">{t.eyebrow}</p>
          <h1 className="font-display mt-3 text-balance text-4xl font-extrabold leading-[1.05] text-ink-900 sm:text-5xl">{t.title}</h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-fog-600">{t.lead}</p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <h2 className="font-display text-xl font-bold text-ink-900">{t.stepsTitle}</h2>
          <ol className="mt-5 space-y-4">
            {t.steps.map((s, i) => (
              <li key={s.title} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-card ring-1 ring-fog-200">
                <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-spark-400 text-[14px] font-bold text-ink-950">{i + 1}</span>
                <span>
                  <span className="block font-semibold text-ink-900">{s.title}</span>
                  <span className="mt-0.5 block text-[14px] leading-relaxed text-fog-600">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.14} className="mt-10">
          <p className="text-sm font-semibold text-fog-500">{t.meanwhile}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Button href="/docs" variant="secondary">
              {t.docs}
            </Button>
            <Button href="/solutions" variant="secondary">
              {t.solutions}
            </Button>
            <Link href="/" className="inline-flex h-11 items-center px-2 text-sm font-semibold text-ink-900 hover:text-spark-700">
              {t.home}
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
