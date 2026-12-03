import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { UseCaseHero } from "@/components/use-cases/UseCasePrimitives";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";
import { shareImage } from "@/lib/share-image";

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Lo que la prensa cuenta sobre cómo Zonda aplica IA e interoperabilidad para hacer más eficiente la gestión de la salud.",
    "What the press reports about how Zonda applies AI and interoperability to make health management more efficient.",
  );
}

function articles(locale: Locale) {
  return [
    {
      outlet: "El Cronista",
      date: tr(locale, "22 de enero de 2026", "January 22, 2026"),
      isoDate: "2026-01-22",
      title: tr(
        locale,
        "Healthtech: una startup argentina aplica la IA para generar ahorros en el sistema de salud",
        "Healthtech: an Argentine startup applies AI to generate savings in the health system",
      ),
      description: tr(
        locale,
        "El Cronista cuenta cómo Zonda, nacida en Argentina, conecta información clínica y operativa para hacer más eficiente la gestión de la salud.",
        "El Cronista reports how Zonda, founded in Argentina, connects clinical and operational information to make health management more efficient.",
      ),
      href: "https://www.cronista.com/infotechnology/entreprenerds/healthtech-una-startup-argentina-aplica-la-ia-para-generar-ahorros-en-el-sistema-de-salud/",
    },
    {
      outlet: "La Ribera Web",
      date: tr(locale, "25 de enero de 2026", "January 25, 2026"),
      isoDate: "2026-01-25",
      title: tr(
        locale,
        "Una startup argentina aplica la IA para generar ahorros en el sistema de salud",
        "An Argentine startup applies AI to generate savings in the health system",
      ),
      description: tr(
        locale,
        "Una mirada sobre la historia de Zonda y su misión de llevar infraestructura de datos de salud a toda Latinoamérica.",
        "A look at Zonda's story and its mission to bring health data infrastructure to all of Latin America.",
      ),
      href: "https://www.lariberaweb.com/una-startup-argentina-aplica-la-ia-para-generar-ahorros-en-el-sistema-de-salud/",
    },
  ];
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = tr(locale, "Zonda en las noticias");
  const description = pageDescription(locale);

  return {
    title,
    description,
    alternates: { canonical: "/news" },
    openGraph: {
      title: `${title} | Zonda Health`,
      description,
      url: "/news",
      locale: locale === "en" ? "en_US" : "es_AR",
      images: [shareImage],
    },
  };
}

export default async function NewsPage() {
  const locale = await getLocale();
  const description = pageDescription(locale);

  return (
    <main lang={locale} className="bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(locale, "Prensa", "Press")}
        title={tr(locale, "Zonda en las noticias")}
        copy={description}
        primary={{
          label: tr(locale, "Conocer la plataforma", "Explore the platform"),
          href: "/solutions",
        }}
      >
        <ul className="mt-12 grid w-full gap-6 text-left md:grid-cols-2">
          {articles(locale).map((article) => (
            <li key={article.href}>
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-lg border border-foreground bg-card p-6 outline-none transition-shadow hover:shadow-[0_16px_45px_rgba(21,27,43,0.1)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 sm:p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                  {article.outlet} ·{" "}
                  <time dateTime={article.isoDate}>{article.date}</time>
                </p>
                <h2 className="mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.025em] sm:text-2xl">
                  {article.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-muted-foreground">
                  {article.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold">
                  {tr(locale, "Leer la nota en", "Read the article in")}{" "}
                  {article.outlet}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </UseCaseHero>
    </main>
  );
}
