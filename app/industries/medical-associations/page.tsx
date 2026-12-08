import type { Metadata } from "next";
import Image from "next/image";

import {
  BenefitStories,
  FaqList,
  FeatureShot,
  SplitFeature,
  UseCaseHero,
} from "@/components/use-cases/UseCasePrimitives";
import { IndustryProducts } from "@/components/industries/IndustryProducts";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";
import { shareImage } from "@/lib/share-image";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = tr(locale, "Asociaciones médicas", "Medical associations");
  const description = tr(
    locale,
    "Una plataforma para representar a los profesionales, operar con todos los financiadores y seguir cada prestación hasta su liquidación.",
    "A platform to represent professionals, work with every payer, and follow each service through to settlement.",
  );

  return {
    title,
    description,
    alternates: { canonical: "/industries/medical-associations" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/industries/medical-associations",
      locale: locale === "en" ? "en_US" : "es_AR",
      images: [shareImage],
    },
  };
}

const benefitImageSizes =
  "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

function benefits(locale: Locale) {
  return [
    {
      title: tr(
        locale,
        "Un padrón que acompaña a cada socio",
        "A roster that stays with every member",
      ),
      copy: tr(
        locale,
        "Credenciales, matrículas, especialidades y vínculos de trabajo en una identidad que se mantiene actualizada.",
        "Credentials, licenses, specialties, and work relationships in an identity that stays up to date.",
      ),
      href: "/use-cases/identity",
      cta: tr(locale, "Ver identidad", "See identity"),
      media: (
        <Image
          src="/assets/industries/medical-associations/benefit-1.png"
          alt={tr(
            locale,
            "Padrón de profesionales con matrículas, especialidades, credenciales y vencimientos.",
            "Professional roster with licenses, specialties, credentials, and expirations.",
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
        "Una sola conexión para todos los financiadores",
        "One connection for every payer",
      ),
      copy: tr(
        locale,
        "Los socios trabajan sobre un flujo común aunque cada cobertura tenga reglas, autorizaciones y nomencladores distintos.",
        "Members work on a shared flow even when each plan has different rules, authorizations, and fee schedules.",
      ),
      href: "/use-cases/multi-payer-care",
      cta: tr(
        locale,
        "Ver atención multi-financiador",
        "See multi-payer care",
      ),
      media: (
        <Image
          src="/assets/industries/medical-associations/benefit-2.png"
          alt={tr(
            locale,
            "Profesional y asociación conectados a múltiples financiadores en un flujo común.",
            "Professional and association connected to multiple payers in a shared flow.",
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
        "Liquidaciones que se pueden explicar",
        "Settlements you can explain",
      ),
      copy: tr(
        locale,
        "Prestaciones, convenios, respuestas y pagos conectados para saber qué corresponde liquidar a cada profesional.",
        "Services, agreements, responses, and payments connected so you know what to settle for each professional.",
      ),
      href: "/use-cases/revenue-cycle",
      cta: tr(locale, "Ver ciclo de ingresos", "See revenue cycle"),
      media: (
        <Image
          src="/assets/industries/medical-associations/benefit-3.png"
          alt={tr(
            locale,
            "Liquidación a profesionales vinculada a prestaciones, convenios, respuestas y pagos.",
            "Professional settlement linked to services, agreements, responses, and payments.",
          )}
          fill
          className="object-cover"
          sizes={benefitImageSizes}
        />
      ),
    },
  ];
}

function features(locale: Locale) {
  return [
    {
      title: tr(
        locale,
        "La asociación conoce a cada profesional más allá de una planilla",
        "The association knows each professional beyond a spreadsheet",
      ),
      copy: tr(
        locale,
        "El padrón no es sólo una lista de socios. Es la base para credencializar, ofrecer mejores herramientas y habilitar a cada profesional a operar con la información correcta.",
        "The roster is not only a member list. It is the foundation for credentialing, offering better tools, and enabling each professional to work with the right information.",
      ),
      details: [
        [
          tr(locale, "Un perfil por profesional", "A profile per professional"),
          tr(
            locale,
            "Matrícula, especialidades, credenciales, sedes y organizaciones en una misma identidad.",
            "License, specialties, credentials, sites, and organizations in one identity.",
          ),
        ],
        [
          tr(locale, "Vencimientos visibles", "Expirations in view"),
          tr(
            locale,
            "Alertas para documentación y credenciales que requieren seguimiento antes de afectar la operación.",
            "Alerts for documentation and credentials that need follow-up before they affect operations.",
          ),
        ],
        [
          tr(locale, "Servicios que llegan al socio", "Services that reach the member"),
          tr(
            locale,
            "La asociación puede habilitar herramientas y accesos sin reconstruir datos en cada alta.",
            "The association can enable tools and access without rebuilding data on every enrollment.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Perfil profesional de una asociación con matrícula, especialidades, credenciales y estado de habilitación.",
        "Association professional profile with license, specialties, credentials, and credentialing status.",
      ),
    },
    {
      title: tr(
        locale,
        "Todos los financiadores, una operación para los socios",
        "Every payer, one operation for members",
      ),
      copy: tr(
        locale,
        "La asociación puede centralizar convenios y conexiones con obras sociales y prepagas para que los profesionales no tengan que aprender un circuito distinto por cada cobertura.",
        "The association can centralize agreements and connections with health plans and prepaid health plans so professionals do not have to learn a different process for each plan.",
      ),
      details: [
        [
          tr(locale, "Convenios en un solo lugar", "Agreements in one place"),
          tr(
            locale,
            "Las condiciones, prácticas y reglas de cada financiador forman parte de la operación compartida.",
            "Each payer's terms, procedures, and rules are part of the shared operation.",
          ),
        ],
        [
          tr(locale, "Una carga por prestación", "One entry per service"),
          tr(
            locale,
            "El profesional registra una vez y el flujo aplica lo que necesita cada cobertura.",
            "The professional records once and the flow applies what each plan needs.",
          ),
        ],
        [
          tr(
            locale,
            "Validaciones antes de presentar",
            "Validations before submission",
          ),
          tr(
            locale,
            "Autorizaciones, requisitos y documentación visibles cuando todavía es posible resolverlos.",
            "Authorizations, requirements, and documentation visible while they can still be resolved.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Asociación médica conectada a obras sociales y prepagas con convenios, autorizaciones y prácticas.",
        "Medical association connected to health plans and prepaid health plans with agreements, authorizations, and procedures.",
      ),
    },
    {
      title: tr(
        locale,
        "De la prestación al pago del profesional, sin perder el hilo",
        "From the service to the professional's payment, without losing the thread",
      ),
      copy: tr(
        locale,
        "La asociación puede acompañar todo el ciclo: lo que se realizó, se presentó, fue aceptado o observado, se cobró y corresponde liquidar a cada socio.",
        "The association can follow the whole cycle: what was performed, submitted, accepted or flagged, collected, and what should be settled for each member.",
      ),
      details: [
        [
          tr(locale, "Facturación centralizada", "Centralized billing"),
          tr(
            locale,
            "Las prestaciones de los socios se organizan y presentan con su vínculo al financiador y al convenio.",
            "Members' services are organized and submitted with their link to the payer and the agreement.",
          ),
        ],
        [
          tr(locale, "Diferencias con contexto", "Discrepancies with context"),
          tr(
            locale,
            "Débitos, observaciones y reclamos conservan la prestación y la regla que los explican.",
            "Denials, notes, and appeals keep the service and the rule that explain them.",
          ),
        ],
        [
          tr(locale, "Liquidación trazable", "Traceable settlement"),
          tr(
            locale,
            "Cada importe pagado a un profesional se puede recorrer hasta la atención y la respuesta que lo originaron.",
            "Every amount paid to a professional can be traced back to the care and the response that originated it.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Recorrido trazable de una prestación desde la atención, facturación y cobro hasta la liquidación al profesional.",
        "Traceable path of a service from care, billing, and collection through settlement to the professional.",
      ),
    },
    {
      title: tr(
        locale,
        "Mejor servicio para los socios, mejor control para la asociación",
        "Better service for members, better control for the association",
      ),
      copy: tr(
        locale,
        "Cuando los datos, los convenios y los procesos están conectados, la asociación puede ofrecer herramientas concretas y detectar dónde hace falta acompañar o intervenir.",
        "When data, agreements, and processes are connected, the association can offer concrete tools and see where it needs to support or step in.",
      ),
      details: [
        [
          tr(
            locale,
            "Operación digital para cada socio",
            "Digital operations for every member",
          ),
          tr(
            locale,
            "Agenda, pacientes, registros y prestaciones para quienes todavía trabajan con papel o sistemas aislados.",
            "Scheduling, patients, records, and services for those who still work on paper or isolated systems.",
          ),
        ],
        [
          tr(
            locale,
            "Señales para cuidar el ciclo",
            "Signals to protect the cycle",
          ),
          tr(
            locale,
            "Desvíos, inconsistencias y excepciones visibles antes de convertirse en pérdidas o reclamos.",
            "Deviations, inconsistencies, and exceptions visible before they become losses or disputes.",
          ),
        ],
        [
          tr(locale, "Información para decidir", "Information to decide"),
          tr(
            locale,
            "Actividad, ingresos y desempeño por profesional, práctica, financiador o período.",
            "Activity, revenue, and performance by professional, procedure, payer, or period.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Tablero de asociación médica con actividad de socios, prestaciones, ingresos y alertas operativas.",
        "Medical association dashboard with member activity, services, revenue, and operational alerts.",
      ),
    },
  ];
}

function faqItems(locale: Locale) {
  return [
    {
      question: tr(
        locale,
        "¿Los socios tienen que usar un sistema distinto por financiador?",
        "Do members have to use a different system for each payer?",
      ),
      answer: tr(
        locale,
        "No. La asociación puede centralizar las conexiones y reglas para que los socios trabajen sobre un flujo común.",
        "No. The association can centralize connections and rules so members work on a shared flow.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Podemos mantener nuestro sistema de facturación actual?",
        "Can we keep our current billing system?",
      ),
      answer: tr(
        locale,
        "Sí. Zonda puede complementar los sistemas existentes mediante API, conectores o intercambio de archivos.",
        "Yes. Zonda can complement existing systems through an API, connectors, or file exchange.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué pasa con los socios que todavía trabajan en papel?",
        "What about members who still work on paper?",
      ),
      answer: tr(
        locale,
        "Pueden empezar con herramientas simples para agenda, pacientes y registros, mientras la asociación mantiene el contexto operativo y administrativo conectado.",
        "They can start with simple tools for scheduling, patients, and records, while the association keeps operational and administrative context connected.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Cómo se calcula una liquidación?",
        "How is a settlement calculated?",
      ),
      answer: tr(
        locale,
        "La prestación, el convenio, la respuesta del financiador y el cobro mantienen su vínculo para que cada liquidación pueda entenderse y auditarse.",
        "The service, the agreement, the payer's response, and the collection stay linked so each settlement can be understood and audited.",
      ),
    },
  ];
}

function Details({ items }: { items: string[][] }) {
  return (
    <dl className="mt-8 grid max-w-lg gap-6">
      {items.map(([title, copy]) => (
        <div key={title}>
          <dt className="text-sm font-semibold text-foreground">{title}</dt>
          <dd className="mt-1 text-sm leading-6 text-muted-foreground">
            {copy}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default async function MedicalAssociationsPage() {
  const locale = await getLocale();
  const description = tr(
    locale,
    "Una plataforma para representar a los profesionales, operar con todos los financiadores y seguir cada prestación hasta su liquidación.",
    "A platform to represent professionals, work with every payer, and follow each service through to settlement.",
  );

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(locale, "Asociaciones médicas", "Medical associations")}
        title={tr(
          locale,
          "Tus socios, sus convenios y sus ingresos, conectados",
          "Your members, their agreements, and their revenue, connected",
        )}
        copy={description}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        mediaClassName="overflow-visible"
        media={
          <div className="relative w-full px-4 pb-6 lg:h-full lg:px-0 lg:pb-0">
            <Image
              src="/assets/industries/medical-associations/hero.png"
              alt={tr(
                locale,
                "Hipócrates conversando con un grupo de médicos alrededor de una mesa",
                "Hippocrates talking with a group of physicians around a table",
              )}
              width={1871}
              height={882}
              priority
              sizes="(min-width: 1024px) 1680px, 100vw"
              className="absolute top-1/2 left-1/2 h-auto w-[min(130.24%,722px)] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain object-left sm:w-[min(103.84%,950px)] lg:top-auto lg:bottom-0 lg:left-[-1rem] lg:h-[75.68%] lg:w-auto lg:translate-x-0 lg:translate-y-[2%] max-lg:static max-lg:inset-auto max-lg:mx-auto max-lg:block max-lg:h-auto max-lg:w-full max-lg:max-w-full max-lg:translate-none max-lg:object-contain max-lg:object-center"
            />
          </div>
        }
      />
      <BenefitStories
        title={tr(
          locale,
          "Una asociación puede hacer mucho más por sus profesionales.",
          "An association can do much more for its professionals.",
        )}
        copy={tr(
          locale,
          "Zonda conecta el padrón, los convenios y el ciclo de ingresos para que la asociación ofrezca una mejor operación a sus socios y mantenga visibilidad de punta a punta.",
          "Zonda connects the roster, the agreements, and the revenue cycle so the association can offer its members a better operation and keep end-to-end visibility.",
        )}
        items={benefits(locale)}
      />
      {features(locale).map((feature, index) => (
        <SplitFeature
          key={feature.title}
          title={feature.title}
          copy={feature.copy}
          mediaSide={index % 2 ? "left" : "right"}
          media={
            <FeatureShot
              src={`/assets/industries/medical-associations/feature-${index + 1}.png`}
              alt={feature.label}
            />
          }
        >
          <Details items={feature.details} />
        </SplitFeature>
      ))}
      <FaqList items={faqItems(locale)} />
      <IndustryProducts
        title={tr(
          locale,
          "Del padrón del socio a la liquidación.",
          "From the member roster to settlement.",
        )}
        subtitle={tr(
          locale,
          "Identidad, financiadores, ingresos y operación digital para toda la asociación.",
          "Identity, payers, revenue, and digital operations for the whole association.",
        )}
        keys={["identity", "multi-payer-care", "revenue-cycle", "operations"]}
      />
      <CtaBanner
        title={tr(
          locale,
          "Convertí la representación profesional en una operación conectada",
          "Turn professional representation into a connected operation",
        )}
        subtitle={tr(
          locale,
          "Una sola plataforma para acompañar a los socios, operar con financiadores y seguir cada ingreso hasta su liquidación.",
          "One platform to support members, work with payers, and follow every payment through to settlement.",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
