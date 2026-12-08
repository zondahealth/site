import type { Metadata } from "next";
import Image from "next/image";
import { Fingerprint, ShieldCheck, Sparkles, Users } from "lucide-react";

import { useCases } from "@/lib/navigation";
import {
  BenefitStories,
  CapabilityGrid,
  FaqList,
  FeatureShot,
  SplitFeature,
  UseCaseHero,
} from "@/components/use-cases/UseCasePrimitives";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";
import { shareImage } from "@/lib/share-image";

function pageTitle(locale: Locale) {
  return tr(locale, "Analítica de salud", "Health analytics");
}

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Conectá datos clínicos, operativos y financieros en una misma vista. Entendé cada indicador desde su origen hasta la decisión que habilita.",
    "Connect clinical, operational, and financial data in one view. Understand each indicator from its source to the decision it enables.",
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = pageTitle(locale);
  const description = pageDescription(locale);

  return {
    title,
    description,
    alternates: { canonical: "/use-cases/analytics" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/use-cases/analytics",
      locale: locale === "en" ? "en_US" : "es_AR",
      images: [shareImage],
    },
  };
}

const benefitImageSizes =
  "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

function getBenefits(locale: Locale) {
  return [
    {
      title: tr(
        locale,
        "Una vista para toda la organización",
        "One view for the whole organization",
      ),
      copy: tr(
        locale,
        "Clínica, operación, facturación e integraciones sobre el mismo modelo de datos, sin consolidaciones manuales.",
        "Clinical care, operations, billing, and integrations on the same data model, without manual consolidation.",
      ),
      media: (
        <Image
          src="/assets/solutions/analitics/benefit-1.png"
          alt={tr(
            locale,
            "Búsqueda de pacientes con tratamiento activo y procedimiento programado",
            "Search for patients with an active treatment and a scheduled procedure",
          )}
          fill
          className="object-cover"
          sizes={benefitImageSizes}
        />
      ),
    },
    {
      title: tr(
        locale,
        "Alertas con contexto para actuar",
        "Alerts with context to act",
      ),
      copy: tr(
        locale,
        "Detectá desvíos y tendencias antes de que se conviertan en un problema, con la información necesaria para entender qué pasó.",
        "Detect deviations and trends before they become a problem, with the information you need to understand what happened.",
      ),
      media: (
        <Image
          src="/assets/solutions/analitics/benefit-2.png"
          alt={tr(
            locale,
            "Comparación entre un hospital en el rango esperado y una sala con desvío",
            "Comparison between a hospital within the expected range and a ward with a deviation",
          )}
          fill
          className="object-cover"
          sizes={benefitImageSizes}
        />
      ),
    },
    {
      title: tr(
        locale,
        "Datos listos para cada destinatario",
        "Data ready for each audience",
      ),
      copy: tr(
        locale,
        "Compartí y exportá información para dirección, equipos operativos, financiadores o tus propias herramientas de BI.",
        "Share and export information for leadership, operations teams, payers, or your own BI tools.",
      ),
      media: (
        <Image
          src="/assets/solutions/analitics/benefit-3.png"
          alt={tr(
            locale,
            "Salidas en texto plano, PDF, CSV, HL7, FHIR y XML",
            "Outputs in plain text, PDF, CSV, HL7, FHIR, and XML",
          )}
          fill
          className="object-cover"
          sizes={benefitImageSizes}
        />
      ),
    },
  ];
}

function FeatureDetails({
  items,
}: {
  items: { title: string; copy: string }[];
}) {
  return (
    <dl className="mt-8 grid max-w-lg gap-6">
      {items.map((item) => (
        <div key={item.title}>
          <dt className="text-sm font-semibold text-foreground">
            {item.title}
          </dt>
          <dd className="mt-1 text-sm leading-6 text-muted-foreground">
            {item.copy}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function useCaseDescription(href: string) {
  return useCases.find((item) => item.href === href)?.description ?? "";
}

function getCapabilities(locale: Locale) {
  return [
    {
      title: tr(locale, "Agentes de IA"),
      href: "/use-cases/ai-agents",
      icon: Sparkles,
    },
    { title: tr(locale, "Identidad"), href: "/use-cases/identity", icon: Fingerprint },
    {
      title: tr(locale, "Fraude", "Fraud"),
      href: "/use-cases/fraud-risk-prevention",
      icon: ShieldCheck,
    },
    {
      title: tr(locale, "Segmentación poblacional"),
      href: "/use-cases/population-segmentation",
      icon: Users,
    },
  ].map((item) => ({
    ...item,
    copy: tr(locale, useCaseDescription(item.href)),
  }));
}

function getFaqItems(locale: Locale) {
  return [
    {
      question: tr(
        locale,
        "¿Puedo conectar mi propia herramienta de BI?",
        "Can I connect my own BI tool?",
      ),
      answer: tr(
        locale,
        "Sí. Los datos normalizados están disponibles vía API REST y exportación en múltiples formatos.",
        "Yes. Normalized data is available through a REST API and export in multiple formats.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Puedo ver varias entidades jurídicas en un solo tablero?",
        "Can I see several legal entities on one dashboard?",
      ),
      answer: tr(
        locale,
        "Sí. Zonda es multi-entidad: consolidás holding, entidades y sedes sin perder trazabilidad.",
        "Yes. Zonda is multi-entity: you consolidate the holding company, entities, and sites without losing traceability.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué tan actualizados están los datos?",
        "How up to date is the data?",
      ),
      answer: tr(
        locale,
        "Los tableros y las alertas se actualizan a medida que Zonda recibe y procesa información. La frecuencia final depende de cómo esté conectada cada fuente.",
        "Dashboards and alerts update as Zonda receives and processes information. The final frequency depends on how each source is connected.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Puedo saber de dónde sale un indicador?",
        "Can I see where an indicator comes from?",
      ),
      answer: tr(
        locale,
        "Sí. Cada métrica puede recorrerse hacia atrás hasta las transacciones, eventos y fuentes que la componen. Así podés validar un resultado y entender qué cambió.",
        "Yes. Each metric can be traced back to the transactions, events, and sources that make it up. You can validate a result and understand what changed.",
      ),
    },
  ];
}

export default async function AnalyticsPage() {
  const locale = await getLocale();
  const description = pageDescription(locale);

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        title={tr(
          locale,
          "Entendé toda tu operación de salud, de punta a punta",
          "Understand your entire health operation, end to end",
        )}
        copy={description}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        mediaClassName="overflow-visible"
        media={
          <div className="flex h-auto w-full items-end justify-center px-4 pt-2 lg:h-full lg:justify-start lg:px-0 lg:pt-28">
            <Image
              src="/assets/solutions/analitics/hero.png"
              alt={tr(
                locale,
                "Tablero de Médica Salud con ingresos y egresos en vivo y la evolución de los últimos 12 meses",
                "Médica Salud dashboard with live revenue and expenses and the trend over the last 12 months",
              )}
              width={1668}
              height={943}
              priority
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="h-auto w-full max-w-none lg:w-[1000px] lg:shrink-0"
            />
          </div>
        }
      />

      <BenefitStories
        title={tr(
          locale,
          "Lo que necesitás para decidir con datos.",
          "What you need to decide with data.",
        )}
        copy={tr(
          locale,
          "Una capa analítica que no separa lo clínico de lo operativo ni lo financiero. Podés explorar lo que pasa, detectar desvíos y volver siempre al dato que lo explica.",
          "An analytics layer that does not separate the clinical from the operational or the financial. You can explore what is happening, detect deviations, and always return to the data that explains them.",
        )}
        items={getBenefits(locale)}
      />

      <SplitFeature
        title={tr(
          locale,
          "Una lectura de la operación para cada nivel de decisión",
          "A reading of operations for every decision level",
        )}
        copy={tr(
          locale,
          "Dirección, coordinación y equipos de atención pueden trabajar sobre la misma información, con el nivel de detalle que necesitan para decidir y actuar.",
          "Leadership, coordination, and care teams can work from the same information, with the level of detail they need to decide and act.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/analitics/feature-1.png"
            alt={tr(
              locale,
              "Panel de salud con pacientes, procedimientos y tratamientos según el estado clínico",
              "Health panel with patients, procedures, and treatments by clinical status",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "De la red al detalle", "From the network to the detail"),
              copy: tr(
                locale,
                "Vistas por holding, entidad jurídica, sede, servicio, profesional o paciente.",
                "Views by holding company, legal entity, site, service, professional, or patient.",
              ),
            },
            {
              title: tr(
                locale,
                "Todos los datos, una misma lectura",
                "All the data, one reading",
              ),
              copy: tr(
                locale,
                "Indicadores clínicos, operativos y financieros conectados en el mismo tablero.",
                "Clinical, operational, and financial indicators connected on the same dashboard.",
              ),
            },
            {
              title: tr(locale, "El contexto justo", "Just the right context"),
              copy: tr(
                locale,
                "Filtrá por período, financiador, especialidad, territorio o cualquier dimensión relevante.",
                "Filter by period, payer, specialty, territory, or any relevant dimension.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Detectá lo que cambió antes de que se vuelva urgente",
          "Detect what changed before it becomes urgent",
        )}
        mediaSide="left"
        copy={tr(
          locale,
          "Las alertas no deberían ser solo una señal roja. Zonda ayuda a identificar el desvío, entender a quién afecta y seguir qué se hizo para resolverlo.",
          "Alerts should be more than a red flag. Zonda helps you identify the deviation, see who it affects, and follow what was done to resolve it.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/analitics/feature-2.png"
            alt={tr(
              locale,
              "Anomalía detectada por un monto y una ubicación sospechosa",
              "Anomaly detected from an amount and a suspicious location",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Señales operativas", "Operational signals"),
              copy: tr(
                locale,
                "Tiempos de espera, picos de consultas, capacidad o desvíos de facturación que salen de rango.",
                "Wait times, visit spikes, capacity, or billing deviations that fall outside the range.",
              ),
            },
            {
              title: tr(
                locale,
                "Patrones que no se ven en una planilla",
                "Patterns a spreadsheet cannot show",
              ),
              copy: tr(
                locale,
                "Tendencias clínicas y operativas detectadas al cruzar múltiples fuentes y períodos.",
                "Clinical and operational trends detected by crossing multiple sources and periods.",
              ),
            },
            {
              title: tr(
                locale,
                "Seguimiento de cada excepción",
                "Follow-up on every exception",
              ),
              copy: tr(
                locale,
                "Historial de la alerta, su contexto y las acciones tomadas para resolverla.",
                "The alert's history, its context, and the actions taken to resolve it.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Cada número se puede seguir hasta su origen",
          "Every number can be traced to its source",
        )}
        copy={tr(
          locale,
          "La analítica es confiable cuando el camino del dato también es visible. Zonda permite observar cómo entra la información, cómo se transforma y dónde impacta.",
          "Analytics is trustworthy when the path of the data is visible too. Zonda lets you see how information comes in, how it is transformed, and where it has an impact.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/analitics/feature-3.png"
            alt={tr(
              locale,
              "Profesional conectado a documentación, medicación, agenda, institución y prácticas, con dos fuentes desconectadas",
              "Professional connected to documentation, medication, schedule, institution, and practices, with two disconnected sources",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Integraciones bajo observación",
                "Integrations under watch",
              ),
              copy: tr(
                locale,
                "Volumen de transacciones, estado y performance de cada conexión activa.",
                "Transaction volume, status, and performance of each active connection.",
              ),
            },
            {
              title: tr(locale, "Calidad por fuente", "Quality by source"),
              copy: tr(
                locale,
                "Identificá campos incompletos, inconsistencias y cambios en los datos antes de que afecten un reporte.",
                "Identify incomplete fields, inconsistencies, and changes in the data before they affect a report.",
              ),
            },
            {
              title: tr(
                locale,
                "Trazabilidad hasta el evento",
                "Traceability back to the event",
              ),
              copy: tr(
                locale,
                "Desde un indicador podés volver a las transacciones, eventos y fuentes que explican ese resultado.",
                "From an indicator you can go back to the transactions, events, and sources that explain that result.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <CapabilityGrid
        title={tr(
          locale,
          "Una capa de datos que habilita más decisiones",
          "A data layer that enables more decisions",
        )}
        items={getCapabilities(locale)}
      />

      <FaqList items={getFaqItems(locale)} />

      <CtaBanner
        title={tr(
          locale,
          "Convertí información dispersa en decisiones trazables",
          "Turn scattered information into traceable decisions",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
