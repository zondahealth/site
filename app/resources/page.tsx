import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import { Testimonials } from "@/components/testimonials/Testimonials";
import { Banner } from "@/components/ui/banner/banner";
import { Button } from "@/components/ui/button/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder/ImagePlaceholder";
import { Pending } from "@/components/ui/pending/Pending";
import {
  Story,
  StoryList,
  StoryMedia,
  StoryTitle,
} from "@/components/ui/story/story";
import { SectionIntro } from "@/components/use-cases/UseCasePrimitives";
import { DEVELOPERS_URL, isLiveRoute } from "@/lib/navigation";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Guías, casos de clientes y novedades sobre interoperabilidad, fraude, ciclo de ingresos e IA en salud.",
    "Guides, customer stories, and news on interoperability, fraud, the revenue cycle, and AI in health.",
  );
}

// Los artículos todavía no existen: se muestran sin link y como "Próximamente". No crear páginas de blog vacías.
// Archivo final sugerido de cada portada: public/assets/resources/article-N.png
function articles(locale: Locale): { title: ReactNode; imageLabel: string }[] {
  return [
    {
      title: tr(
        locale,
        "Interoperabilidad en salud: guía práctica para Latinoamérica",
        "Interoperability in health: a practical guide for Latin America",
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «Interoperabilidad en salud: guía práctica para Latinoamérica»:…",
        "Editorial cover for the article “Interoperability in health: a practical guide for Latin America”:…",
      ),
    },
    {
      title: tr(
        locale,
        "FHIR vs. HL7v2: qué conviene en cada caso",
        "FHIR vs. HL7v2: what fits each case",
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «FHIR vs. HL7v2: qué conviene en cada caso»: composición con una…",
        "Editorial cover for the article “FHIR vs. HL7v2: what fits each case”: a composition with a…",
      ),
    },
    {
      title: tr(
        locale,
        "Cómo detectar fraude en internación domiciliaria",
        "How to detect fraud in home health",
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «Cómo detectar fraude en internación domiciliaria»: composición con una…",
        "Editorial cover for the article “How to detect fraud in home health”: a composition with a…",
      ),
    },
    {
      title: tr(
        locale,
        "Credencialización de prestadores: por qué tu médico carga la matrícula diez veces",
        "Provider credentialing: why your doctor enters their license ten times",
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «Credencialización de prestadores: por qué tu médico carga la matrícula…",
        "Editorial cover for the article “Provider credentialing: why your doctor enters their license…",
      ),
    },
    {
      title: tr(
        locale,
        "IA en salud: por qué empieza por datos normalizados",
        "AI in health: why it starts with normalized data",
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «IA en salud: por qué empieza por datos normalizados»: composición con…",
        "Editorial cover for the article “AI in health: why it starts with normalized data”: a composition with…",
      ),
    },
    {
      title: tr(
        locale,
        "Segmentación poblacional para programas de crónicos",
        "Population segmentation for chronic-care programs",
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «Segmentación poblacional para programas de crónicos»: composición con…",
        "Editorial cover for the article “Population segmentation for chronic-care programs”: a composition with…",
      ),
    },
    {
      title: tr(
        locale,
        "Débitos evitables: cómo validar prestaciones antes de facturar",
        "Avoidable debits: how to validate services before billing",
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «Débitos evitables: cómo validar prestaciones antes de facturar»:…",
        "Editorial cover for the article “Avoidable debits: how to validate services before billing”:…",
      ),
    },
    {
      title: tr(
        locale,
        "Un profesional, diez financiadores: cómo simplificar la atención multi-financiador",
        "One professional, ten payers: how to simplify multi-payer care",
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «Un profesional, diez financiadores: cómo simplificar la atención…",
        "Editorial cover for the article “One professional, ten payers: how to simplify care…",
      ),
    },
    {
      title: tr(
        locale,
        "Agentes de IA en salud: por qué necesitan contexto, no solo datos",
        "AI agents in health: why they need context, not only data",
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «Agentes de IA en salud: por qué necesitan contexto, no solo datos»:…",
        "Editorial cover for the article “AI agents in health: why they need context, not only data”:…",
      ),
    },
    {
      title: (
        <>
          {tr(
            locale,
            "Del papel a la operación digital en 30 días",
            "From paper to digital operations in 30 days",
          )}{" "}
          <Pending>{tr(locale, "PLAZO A VALIDAR", "TIMELINE TO CONFIRM")}</Pending>
        </>
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «Del papel a la operación digital en 30 días ⟦PLAZO A VALIDAR⟧»:…",
        "Editorial cover for the article “From paper to digital operations in 30 days ⟦TIMELINE TO CONFIRM⟧”:…",
      ),
    },
    {
      title: tr(
        locale,
        "LOINC e ICD-10 explicados para equipos no técnicos",
        "LOINC and ICD-10 explained for non-technical teams",
      ),
      imageLabel: tr(
        locale,
        "Portada editorial para el artículo «LOINC e ICD-10 explicados para equipos no técnicos»: composición con…",
        "Editorial cover for the article “LOINC and ICD-10 explained for non-technical teams”: a composition with…",
      ),
    },
  ];
}

function topics(locale: Locale) {
  return [
    {
      label: tr(locale, "Interoperabilidad", "Interoperability"),
      href: "/use-cases/ai-agents",
    },
    {
      label: tr(locale, "Fraude y riesgo", "Fraud and risk"),
      href: "/use-cases/fraud-risk-prevention",
    },
    { label: tr(locale, "Ciclo de ingresos"), href: "/use-cases/revenue-cycle" },
    {
      label: tr(locale, "Agentes de inteligencia", "Intelligence agents"),
      href: "/use-cases/ai-agents",
    },
    {
      label: tr(locale, "Identidad y credenciales", "Identity and credentials"),
      href: "/use-cases/identity",
    },
    {
      label: tr(locale, "Sector público"),
      href: "/industries/government-public-sector",
    },
    {
      label: tr(locale, "Internación domiciliaria"),
      href: "/industries/home-health",
    },
  ].filter((topic) => isLiveRoute(topic.href));
}

const sectionClassName = "px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: tr(locale, "Recursos"),
    description: pageDescription(locale),
  };
}

export default async function ResourcesPage() {
  const locale = await getLocale();
  const topicLinks = topics(locale);

  return (
    <main
      lang={locale}
      className="min-h-screen overflow-x-clip bg-background text-foreground"
    >
      <section className="px-6 pb-12 pt-32 text-center sm:px-10 sm:pt-40 lg:px-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            {tr(
              locale,
              "Recursos para la salud conectada",
              "Resources for connected health",
            )}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            {tr(
              locale,
              "Guías, casos de clientes y novedades para organizaciones de salud de Latinoamérica.",
              "Guides, customer stories, and news for health organizations in Latin America.",
            )}
          </p>
          <div className="mt-9 flex flex-wrap items-start justify-center gap-3">
            <Button variant="black" asChild>
              <Link href="#historias">
                {tr(locale, "Ver historias de clientes", "See customer stories")}
              </Link>
            </Button>
            {/* Habilitar cuando exista la URL del newsletter */}
            <div className="flex flex-col items-center gap-1.5">
              <Button variant="outline" disabled>
                {tr(locale, "Suscribite al newsletter", "Subscribe to the newsletter")}
              </Button>
              <span className="text-xs">
                <Pending>{tr(locale, "URL A DEFINIR", "URL TO BE DEFINED")}</Pending>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClassName}>
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title={tr(locale, "Artículos destacados", "Featured articles")}
          />
          <StoryList className="mt-12">
            {articles(locale).map((article, index) => (
              <Story key={index}>
                <StoryMedia>
                  <ImagePlaceholder
                    width={1280}
                    height={720}
                    label={article.imageLabel}
                    fill
                  />
                </StoryMedia>
                <StoryTitle>{article.title}</StoryTitle>
                <span className="self-start text-sm">
                  <Pending>{tr(locale, "Próximamente")}</Pending>
                </span>
              </Story>
            ))}
          </StoryList>
        </div>
      </section>

      <section id="historias" className={`scroll-mt-24 ${sectionClassName}`}>
        <div className="mx-auto max-w-7xl">
          <SectionIntro title={tr(locale, "Historias de clientes")} />
          <Testimonials className="mt-12" />
          {isLiveRoute("/customer-stories") ? (
            <Link
              href="/customer-stories"
              className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {tr(locale, "Ver todas las historias →", "See all stories →")}
            </Link>
          ) : null}
        </div>
      </section>

      {topicLinks.length > 0 ? (
        <section className={sectionClassName}>
          <div className="mx-auto max-w-7xl">
            <SectionIntro title={tr(locale, "Por tema", "By topic")} />
            <ul className="mt-8 flex flex-wrap gap-3">
              {topicLinks.map((topic) => (
                <li key={topic.href + topic.label}>
                  <Link
                    href={topic.href}
                    className="inline-flex rounded-full border border-border px-4 py-2 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                  >
                    {topic.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <Banner
          variant="dark"
          className="mx-auto flex min-h-[400px] max-w-7xl flex-col p-0 sm:p-0 lg:justify-center"
        >
          <div className="relative z-10 max-w-xl p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#77dcff]">
              {tr(locale, "Reporte", "Report")}
            </p>
            <h2 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-3xl">
              <Pending>
                {tr(
                  locale,
                  'TÍTULO A DEFINIR: p. ej. "El estado de la interoperabilidad en salud en Latinoamérica 2026"',
                  'TITLE TO BE DEFINED: e.g. "The state of health interoperability in Latin America 2026"',
                )}
              </Pending>
            </h2>
            <p className="mt-4 text-base leading-7 text-white/70">
              <Pending>
                {tr(locale, "DESCRIPCIÓN A DEFINIR", "DESCRIPTION TO BE DEFINED")}
              </Pending>
            </p>
            {/* Habilitar cuando exista la URL del reporte */}
            <Button variant="inverse" disabled className="mt-8">
              {tr(locale, "Descargar reporte", "Download the report")}
            </Button>
          </div>
          {/* Archivo final sugerido: public/assets/resources/report-banner.png */}
          <div className="relative aspect-[2304/800] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
            <ImagePlaceholder
              tone="dark"
              width={2304}
              height={800}
              label={tr(
                locale,
                "Banner apaisado oscuro (#0e3c75): portada de un reporte impreso en perspectiva a la derecha, con gráficos…",
                "Dark landscape banner (#0e3c75): cover of a printed report in perspective on the right, with charts…",
              )}
              fill
            />
          </div>
        </Banner>
      </section>

      <section id="novedades" className={`scroll-mt-24 ${sectionClassName}`}>
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title={tr(locale, "Novedades", "What's new")}
            copy={
              <Pending>
                {tr(
                  locale,
                  "CHANGELOG / LANZAMIENTOS A DEFINIR",
                  "CHANGELOG / LAUNCHES TO BE DEFINED",
                )}
              </Pending>
            }
          />
        </div>
      </section>

      <section className={sectionClassName}>
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title={tr(locale, "Para desarrolladores", "For developers")}
            copy={tr(
              locale,
              "Documentación, quickstart y referencia de la API.",
              "Documentation, a quickstart, and the API reference.",
            )}
          />
          <Link
            href={DEVELOPERS_URL}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            {tr(locale, "Ir a Desarrolladores", "Go to Developers")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <CtaBanner
        title={tr(
          locale,
          "¿Querés que tu caso sea el próximo?",
          "Want your story to be next?",
        )}
        buttonText={tr(locale, "Hablemos", "Let's talk")}
      />
    </main>
  );
}
