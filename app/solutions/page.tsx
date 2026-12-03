import type { Metadata } from "next";
import Link from "next/link";

import {
  DOCS_URL,
  industryGroups,
  isLiveRoute,
  useCaseGroups,
  type NavGroup,
  type NavLink,
} from "@/lib/navigation";
import {
  Card,
  CardCTA,
  CardContent,
  CardTitle,
} from "@/components/ui/card/card";
import { Pending } from "@/components/ui/pending/Pending";
import {
  FaqList,
  SectionIntro,
  UseCaseHero,
} from "@/components/use-cases/UseCasePrimitives";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Casos de uso y sectores sobre una misma capa de datos de salud: agentes de IA, atención multi-financiador, ciclo de ingresos, fraude y más.",
    "Use cases and sectors on one health data layer: AI agents, multi-payer care, the revenue cycle, fraud, and more.",
  );
}

function faqItems(locale: Locale) {
  return [
    {
      question: tr(
        locale,
        "¿Tengo que reemplazar mis sistemas actuales?",
        "Do you have to replace your current systems?",
      ),
      answer: tr(
        locale,
        "No. Zonda se conecta a lo que ya usás (HCE, facturación, ERP, sistemas de financiadores, planillas) y suma una capa de datos e inteligencia por encima.",
        "No. Zonda connects to what you already use (EHR, billing, ERP, payer systems, spreadsheets) and adds a data and intelligence layer on top.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Puedo empezar con una sola solución?",
        "Can you start with a single solution?",
      ),
      answer: tr(
        locale,
        "Sí. Podés arrancar por un caso de uso puntual y sumar otros sobre la misma base de datos, sin volver a integrar.",
        "Yes. You can start with one specific use case and add others on the same database, without integrating again.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Puedo construir mis propias herramientas?",
        "Can you build your own tools?",
      ),
      answer: (
        <>
          {tr(
            locale,
            "Sí. Todo lo que hace la plataforma está disponible vía API y eventos en tiempo real.",
            "Yes. Everything the platform does is available through the API and real-time events.",
          )}{" "}
          <Link
            href={DOCS_URL}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {tr(locale, "Ver desarrolladores", "See developers")}
          </Link>
        </>
      ),
    },
  ];
}

function SolutionCard({ item, locale }: { item: NavLink; locale: Locale }) {
  const Icon = item.icon;
  const live = isLiveRoute(item.href);
  const title = tr(locale, item.title);

  return (
    <li className="flex">
      <Card
        hoverable={live}
        href={live ? item.href : undefined}
        aria-label={live ? title : undefined}
        className={live ? "flex w-full flex-col" : "flex w-full flex-col opacity-70"}
      >
        <span className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#e2ebf7] bg-[#f5f9ff] text-[#1c3554]">
          {Icon ? (
            <Icon
              aria-hidden="true"
              className="relative size-[18px]"
              strokeWidth={1.6}
            />
          ) : null}
        </span>
        {live ? (
          <CardCTA
            aria-hidden
            tabIndex={-1}
            className="pointer-events-none"
          />
        ) : (
          <span className="absolute right-6 top-6 text-xs sm:right-8 sm:top-8">
            <Pending>{tr(locale, "Próximamente")}</Pending>
          </span>
        )}
        <CardTitle className="mt-5 max-w-none text-lg md:text-xl lg:text-xl">
          {title}
        </CardTitle>
        {item.description ? (
          <CardContent className="mt-3 text-muted-foreground">
            {tr(locale, item.description)}
          </CardContent>
        ) : null}
      </Card>
    </li>
  );
}

function SolutionGroups({
  groups,
  locale,
}: {
  groups: NavGroup[];
  locale: Locale;
}) {
  return (
    <div className="mt-12 grid gap-12">
      {groups.map((group) => (
        <section key={group.title} aria-labelledby={slug(group.title)}>
          <h3
            id={slug(group.title)}
            className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary"
          >
            {tr(locale, group.title)}
          </h3>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <SolutionCard key={item.href} item={item} locale={locale} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function slug(text: string) {
  return `grupo-${text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: tr(locale, "Soluciones"),
    description: pageDescription(locale),
  };
}

export default async function SolutionsPage() {
  const locale = await getLocale();

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(locale, "Soluciones")}
        title={tr(
          locale,
          "Una plataforma. Todo el sistema de salud conectado.",
          "One platform. The whole health system, connected.",
        )}
        copy={tr(
          locale,
          "Elegí por lo que querés resolver o por el tipo de organización que sos. Todas las soluciones corren sobre la misma capa de datos: identidad unificada, modelo canónico, transacción de salud conectada e integraciones con lo que ya usás.",
          "Choose by what you want to solve or by the kind of organization you are. Every solution runs on the same data layer: unified identity, a canonical model, a connected health transaction, and integrations with what you already use.",
        )}
        primary={{ label: tr(locale, "Contactar"), href: "/contact" }}
      />

      <section
        id="por-caso-de-uso"
        className="scroll-mt-24 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <SectionIntro title={tr(locale, "Por caso de uso")} />
          <SolutionGroups groups={useCaseGroups} locale={locale} />
        </div>
      </section>

      <section
        id="por-sector"
        className="scroll-mt-24 bg-muted/50 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <SectionIntro title={tr(locale, "Por sector")} />
          <SolutionGroups groups={industryGroups} locale={locale} />
        </div>
      </section>

      <FaqList title={tr(locale, "Preguntas frecuentes")} items={faqItems(locale)} />

      <CtaBanner
        title={tr(
          locale,
          "¿No sabés por dónde empezar?",
          "Not sure where to start?",
        )}
        subtitle={tr(
          locale,
          "Contanos tu operación y te proponemos el primer caso de uso con más impacto.",
          "Tell us about your operation and we'll suggest the first use case with the greatest impact.",
        )}
        buttonText={tr(locale, "Contactar")}
      />
    </main>
  );
}
