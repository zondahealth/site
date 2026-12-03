import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { testimonials } from "@/components/testimonials/stories";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { UseCaseHero } from "@/components/use-cases/UseCasePrimitives";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Internación domiciliaria, una red de prestadores y la continuidad cuando el sistema de un financiador no responde.",
    "Home health, a provider network, and continuity when a payer's system does not respond.",
  );
}

function storyTitle(locale: Locale, id: string, title: string) {
  const english: Record<string, string> = {
    interdom: "Interdom transforms its organization and runs more efficiently",
    ams: "From a fragmented operation to a revenue cycle connected end to end",
    pami: "When systems fail, care should not stop",
  };

  return tr(locale, title, english[id]);
}

function storySummary(locale: Locale, id: string, summary: string) {
  const english: Record<string, string> = {
    interdom: "Home health · −23% operating costs",
    ams: "Case study · Revenue cycle",
    pami: "Case study · Operational continuity",
  };

  return tr(locale, summary, english[id]);
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: tr(locale, "Historias de clientes"),
    description: pageDescription(locale),
  };
}

export default async function CustomerStoriesPage() {
  const locale = await getLocale();
  const [featuredStory, ...otherStories] = testimonials;
  const description = pageDescription(locale);

  return (
    <main lang={locale} className="min-h-screen bg-background text-foreground">
      <UseCaseHero
        title={tr(
          locale,
          "Historias de cómo se usa Zonda.",
          "Stories of how Zonda is used.",
        )}
        copy={description}
        primary={{ label: tr(locale, "Contactar"), href: "/contact" }}
      >
        {featuredStory?.href ? (
          <Link
            href={featuredStory.href}
            className="group mt-12 grid w-full overflow-hidden rounded-lg border border-foreground bg-[#f1f5fc] outline-none transition-shadow hover:shadow-[0_20px_60px_rgba(21,27,43,0.14)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 text-left lg:grid-cols-[3fr_2fr]"
          >
            <div className="relative aspect-[1425/847] overflow-hidden bg-[#dce7f7] lg:aspect-auto">
              <Image
                src={featuredStory.image}
                alt={tr(
                  locale,
                  "Equipo de Interdom en una jornada de trabajo",
                  "The Interdom team during a workday",
                )}
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
              />
            </div>
            <div className="flex flex-col justify-center px-7 py-9 sm:px-12 sm:py-12 lg:px-10 lg:py-10">
              <h2 className="max-w-md font-display text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-3xl">
                {storyTitle(locale, featuredStory.id, featuredStory.title)}
              </h2>
              <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">
                {tr(
                  locale,
                  "Cómo Interdom pasó de auditar de memoria a controlar el consumo por diagnóstico y las visitas que de verdad ocurrieron.",
                  "How Interdom went from auditing from memory to controlling consumption by diagnosis and the visits that actually happened.",
                )}
              </p>
              <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-foreground px-5 py-2.5 text-sm font-semibold transition-colors group-hover:bg-foreground group-hover:text-background">
                {tr(locale, "Leer la historia", "Read the story")}
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </div>
          </Link>
        ) : null}
      </UseCaseHero>

      <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              {tr(
                locale,
                "Resultados que mantienen la atención en movimiento.",
                "Results that keep care moving.",
              )}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {otherStories.map((story) => (
              <Link
                key={story.id}
                href={story.href ?? "/customer-stories"}
                className="group overflow-hidden rounded-lg border border-foreground bg-card outline-none transition-shadow hover:shadow-[0_16px_45px_rgba(21,27,43,0.1)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                  <Image
                    src={story.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                    {story.summary
                      ? storySummary(locale, story.id, story.summary)
                      : null}
                  </p>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.025em] sm:text-2xl">
                    {storyTitle(locale, story.id, story.title)}
                  </h3>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                    {tr(locale, "Leer la historia", "Read the story")}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title={tr(
          locale,
          "¿Querés que tu historia sea la próxima?",
          "Want your story to be the next one?",
        )}
        subtitle={tr(
          locale,
          "Contanos qué querés resolver y lo vemos juntos.",
          "Tell us what you want to solve and we'll look at it with you.",
        )}
        buttonText={tr(locale, "Hablemos", "Let's talk")}
      />
    </main>
  );
}
