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
  const title = tr(locale, "Hospitales", "Hospitals");
  const description = tr(
    locale,
    "Conectá HIS, laboratorios, facturación y servicios clínicos en una capa común. Sin reemplazar lo que ya funciona.",
    "Connect your HIS, laboratories, billing, and clinical services in one shared layer. Without replacing what already works.",
  );

  return {
    title,
    description,
    alternates: { canonical: "/industries/hospitals" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/industries/hospitals",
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
        "Interoperabilidad que sirve a la operación",
        "Interoperability that serves operations",
      ),
      copy: tr(
        locale,
        "HIS, LIS, RIS, ERP, facturación y sistemas externos conectados sin obligar a reemplazar cada herramienta.",
        "HIS, LIS, RIS, ERP, billing, and external systems connected without forcing you to replace each tool.",
      ),
      href: "/use-cases/ai-agents",
      cta: tr(locale, "Ver agentes de IA", "See AI agents"),
      media: (
        <Image
          src="/assets/industries/hospitals/benefit-1.png"
          alt={tr(
            locale,
            "Sistemas hospitalarios y fuentes externas conectados a una capa común de datos.",
            "Hospital systems and external sources connected to a shared data layer.",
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
        "Registros que mantienen el contexto clínico",
        "Records that keep clinical context",
      ),
      copy: tr(
        locale,
        "Notas, resultados, medicaciones y prestaciones disponibles en un perfil longitudinal, aunque provengan de distintos servicios.",
        "Notes, results, medications, and services available in a longitudinal profile, even when they come from different departments.",
      ),
      href: "/use-cases/identity",
      cta: tr(locale, "Ver identidad", "See identity"),
      media: (
        <Image
          src="/assets/industries/hospitals/benefit-2.png"
          alt={tr(
            locale,
            "Historia clínica hospitalaria que reúne notas, estudios, tratamientos y prestaciones.",
            "Hospital medical record that brings together notes, studies, treatments, and services.",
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
        "Una operación que se puede ver y explicar",
        "An operation you can see and explain",
      ),
      copy: tr(
        locale,
        "Tiempos, ocupación, actividad, ingresos y excepciones conectados con los eventos que los originan.",
        "Wait times, occupancy, activity, revenue, and exceptions connected to the events that caused them.",
      ),
      href: "/use-cases/analytics",
      cta: tr(locale, "Ver analítica", "See analytics"),
      media: (
        <Image
          src="/assets/industries/hospitals/benefit-3.png"
          alt={tr(
            locale,
            "Tablero hospitalario que conecta actividad clínica, operación, ingresos y alertas.",
            "Hospital dashboard that connects clinical activity, operations, revenue, and alerts.",
          )}
          fill
          className="object-cover"
          sizes={benefitImageSizes}
        />
      ),
    },
  ];
}

function faqItems(locale: Locale) {
  return [
    {
      question: tr(locale, "¿Tengo que cambiar mi HIS?", "Do I have to change my HIS?"),
      answer: tr(
        locale,
        "No. Zonda se integra con los sistemas actuales y crea una capa común para conectar datos, procesos y decisiones entre servicios.",
        "No. Zonda integrates with your current systems and creates a shared layer to connect data, processes, and decisions across departments.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué estándares soporta?",
        "Which standards does it support?",
      ),
      answer: tr(
        locale,
        "FHIR R4, HL7v2, CSV, API REST; normalización LOINC e ICD-10.",
        "FHIR R4, HL7v2, CSV, REST API; LOINC and ICD-10 normalization.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué sistemas puede conectar un hospital?",
        "Which systems can a hospital connect?",
      ),
      answer: tr(
        locale,
        "HIS, LIS, RIS, ERP, facturación, farmacias, catálogos de medicamentos, sistemas de financiadores y otras fuentes clínicas u operativas.",
        "HIS, LIS, RIS, ERP, billing, pharmacies, medication catalogs, payer systems, and other clinical or operational sources.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Puede ayudar a detectar inconsistencias o riesgo?",
        "Can it help detect inconsistencies or risk?",
      ),
      answer: tr(
        locale,
        "Sí. Al vincular autorización, atención, documentación, facturación y pago, Zonda hace visibles inconsistencias y señales de riesgo para que los equipos puedan revisarlas con contexto.",
        "Yes. By linking authorization, care, documentation, billing, and payment, Zonda makes inconsistencies and risk signals visible so teams can review them with context.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Cómo se gestionan los permisos?",
        "How are permissions managed?",
      ),
      answer: tr(
        locale,
        "Con permisos granulares por rol, servicio y sede, y auditoría de quién accedió o realizó cada acción.",
        "With granular permissions by role, department, and site, and an audit of who accessed or performed each action.",
      ),
    },
  ];
}

function features(locale: Locale) {
  return [
    {
      title: tr(
        locale,
        "Todos los sistemas siguen hablando, pero dejan de trabajar aislados",
        "Every system keeps talking, but they stop working in isolation",
      ),
      copy: tr(
        locale,
        "Un hospital no necesita una herramienta más: necesita que las que ya usa compartan contexto. Zonda conecta los datos de origen y los organiza alrededor de pacientes, profesionales, prestaciones y organizaciones.",
        "A hospital does not need another tool: it needs the ones it already uses to share context. Zonda connects source data and organizes it around patients, professionals, services, and organizations.",
      ),
      details: [
        {
          title: tr(
            locale,
            "Conexiones que respetan tu arquitectura",
            "Connections that respect your architecture",
          ),
          copy: tr(
            locale,
            "HIS, LIS, RIS, ERP, facturación, farmacia, catálogos de medicamentos y financiadores en una misma capa operativa.",
            "HIS, LIS, RIS, ERP, billing, pharmacy, medication catalogs, and payers in one operational layer.",
          ),
        },
        {
          title: tr(
            locale,
            "Un idioma común para cada fuente",
            "A common language for every source",
          ),
          copy: tr(
            locale,
            "FHIR R4, HL7v2, CSV y APIs normalizados para que un dato pueda usarse fuera del sistema que lo originó.",
            "FHIR R4, HL7v2, CSV, and APIs normalized so a data point can be used outside the system that created it.",
          ),
        },
        {
          title: tr(locale, "Sin reemplazar el HIS", "Without replacing the HIS"),
          copy: tr(
            locale,
            "Zonda complementa los procesos actuales y habilita nuevos flujos donde hoy hay información fragmentada.",
            "Zonda complements current processes and enables new flows where information is fragmented today.",
          ),
        },
      ],
      src: "/assets/industries/hospitals/feature-1.png",
      alt: tr(
        locale,
        "Sistemas hospitalarios, laboratorios, farmacia, facturación y financiadores conectados a un modelo común.",
        "Hospital systems, laboratories, pharmacy, billing, and payers connected to a shared model.",
      ),
    },
    {
      title: tr(
        locale,
        "El registro clínico deja de ser texto perdido",
        "The clinical record stops being lost text",
      ),
      copy: tr(
        locale,
        "La información que se genera durante la atención puede quedar disponible para el siguiente profesional, el siguiente servicio y las decisiones que ocurren después del alta.",
        "Information generated during care can stay available for the next professional, the next department, and the decisions that happen after discharge.",
      ),
      details: [
        {
          title: tr(
            locale,
            "Notas que se vuelven información usable",
            "Notes that become usable information",
          ),
          copy: tr(
            locale,
            "Evoluciones y observaciones en lenguaje natural transformadas en contexto clínico estructurado.",
            "Progress notes and observations in natural language turned into structured clinical context.",
          ),
        },
        {
          title: tr(
            locale,
            "Un perfil para cada paciente",
            "A profile for every patient",
          ),
          copy: tr(
            locale,
            "Resultados, medicaciones, alergias, condiciones y alertas en una lectura longitudinal.",
            "Results, medications, allergies, conditions, and alerts in one longitudinal view.",
          ),
        },
        {
          title: tr(
            locale,
            "Continuidad entre servicios y sedes",
            "Continuity across departments and sites",
          ),
          copy: tr(
            locale,
            "El equipo que recibe al paciente accede al contexto relevante sin reconstruir su historia desde cero.",
            "The team receiving the patient gets the relevant context without rebuilding the history from scratch.",
          ),
        },
      ],
      src: "/assets/industries/hospitals/feature-2.png",
      alt: tr(
        locale,
        "Perfil clínico hospitalario que reúne evoluciones, estudios, medicaciones y alertas del paciente.",
        "Hospital clinical profile that brings together the patient's progress notes, studies, medications, and alerts.",
      ),
    },
    {
      title: tr(
        locale,
        "La operación hospitalaria se vuelve visible antes de que haya que preguntar",
        "Hospital operations become visible before anyone has to ask",
      ),
      copy: tr(
        locale,
        "Los datos clínicos, operativos y financieros pueden leerse juntos para entender qué está pasando en guardia, internación, consultorios y servicios de apoyo.",
        "Clinical, operational, and financial data can be read together to understand what is happening in the emergency department, inpatient units, clinics, and support services.",
      ),
      details: [
        {
          title: tr(
            locale,
            "Señales para cada nivel de decisión",
            "Signals for every decision level",
          ),
          copy: tr(
            locale,
            "Tiempos de espera, ocupación, actividad, prestaciones e ingresos por sede, servicio o equipo.",
            "Wait times, occupancy, activity, services, and revenue by site, department, or team.",
          ),
        },
        {
          title: tr(locale, "Alertas con contexto", "Alerts with context"),
          copy: tr(
            locale,
            "Desvíos de operación, demanda o facturación que permiten ver dónde actuar y qué los explica.",
            "Deviations in operations, demand, or billing that show where to act and what explains them.",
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
            "Desde un indicador hasta las transacciones y fuentes que lo componen, sin depender de una planilla paralela.",
            "From an indicator to the transactions and sources that make it up, without a parallel spreadsheet.",
          ),
        },
      ],
      src: "/assets/industries/hospitals/feature-3.png",
      alt: tr(
        locale,
        "Tablero hospitalario de actividad, ocupación, tiempos de atención e ingresos con alertas explicables.",
        "Hospital dashboard of activity, occupancy, care times, and revenue with explainable alerts.",
      ),
    },
    {
      title: tr(
        locale,
        "Cada prestación puede verificarse antes de convertirse en una diferencia",
        "Every service can be verified before it becomes a discrepancy",
      ),
      copy: tr(
        locale,
        "Cuando autorización, atención, documentación, facturación y pago conservan su vínculo, los equipos pueden prevenir errores, débitos y situaciones de riesgo con evidencia en lugar de intuición.",
        "When authorization, care, documentation, billing, and payment keep their link, teams can prevent errors, denials, and risk situations with evidence instead of intuition.",
      ),
      details: [
        {
          title: tr(
            locale,
            "Controles dentro del flujo",
            "Checks inside the flow",
          ),
          copy: tr(
            locale,
            "Cobertura, autorización, documentación y reglas del financiador visibles antes de presentar una prestación.",
            "Coverage, authorization, documentation, and payer rules visible before you submit a service.",
          ),
        },
        {
          title: tr(locale, "Riesgo investigable", "Risk you can investigate"),
          copy: tr(
            locale,
            "Inconsistencias y comportamientos atípicos con el contexto necesario para una revisión informada.",
            "Inconsistencies and unusual patterns with the context needed for an informed review.",
          ),
        },
        {
          title: tr(locale, "Del evento al ingreso", "From the event to revenue"),
          copy: tr(
            locale,
            "Cada importe conserva el recorrido que lo explica, desde la atención hasta el cobro y la liquidación.",
            "Every amount keeps the path that explains it, from care through collection and settlement.",
          ),
        },
      ],
      src: "/assets/industries/hospitals/feature-4.png",
      alt: tr(
        locale,
        "Recorrido de una prestación hospitalaria desde la autorización y atención hasta la facturación, cobro y auditoría.",
        "Path of a hospital service from authorization and care through billing, collection, and audit.",
      ),
    },
    {
      title: tr(
        locale,
        "Identidades, equipos y permisos que reflejan el hospital real",
        "Identities, teams, and permissions that reflect the real hospital",
      ),
      copy: tr(
        locale,
        "La forma en que está organizado un hospital determina cómo debe circular la información. Zonda modela esa estructura para que cada equipo pueda actuar sobre lo que le corresponde.",
        "How a hospital is organized determines how information should move. Zonda models that structure so each team can act on what belongs to them.",
      ),
      details: [
        {
          title: tr(
            locale,
            "Una identidad para cada persona",
            "One identity for every person",
          ),
          copy: tr(
            locale,
            "Pacientes sin duplicados y profesionales con matrícula, especialidades y credenciales conectadas.",
            "Patients without duplicates, and professionals with license, specialties, and credentials connected.",
          ),
        },
        {
          title: tr(
            locale,
            "Estructura multi-sede y multi-servicio",
            "Multi-site, multi-department structure",
          ),
          copy: tr(
            locale,
            "Holding, entidades jurídicas, hospitales, servicios y equipos representados en su jerarquía real.",
            "Holding company, legal entities, hospitals, departments, and teams represented in their real hierarchy.",
          ),
        },
        {
          title: tr(locale, "Accesos trazables", "Traceable access"),
          copy: tr(
            locale,
            "Permisos por rol, servicio y sede con auditoría de quién vio o modificó información.",
            "Permissions by role, department, and site, with an audit of who viewed or changed information.",
          ),
        },
      ],
      src: "/assets/industries/hospitals/feature-5.png",
      alt: tr(
        locale,
        "Estructura hospitalaria con servicios, profesionales, roles y permisos conectados a información clínica y operativa.",
        "Hospital structure with departments, professionals, roles, and permissions connected to clinical and operational information.",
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

export default async function HospitalsPage() {
  const locale = await getLocale();
  const description = tr(
    locale,
    "Conectá HIS, laboratorios, facturación y servicios clínicos en una capa común. Sin reemplazar lo que ya funciona.",
    "Connect your HIS, laboratories, billing, and clinical services in one shared layer. Without replacing what already works.",
  );

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(locale, "Hospitales", "Hospitals")}
        title={tr(
          locale,
          "Un hospital conectado puede atender, operar y decidir mejor",
          "A connected hospital can deliver care, operate, and decide better",
        )}
        copy={<span className="lg:block lg:max-w-[19rem]">{description}</span>}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        mediaClassName="overflow-visible"
        media={
          <div className="relative w-full px-4 pb-6 lg:h-full lg:px-0 lg:pb-0">
            <Image
              src="/assets/industries/hospitals/hero.png"
              alt={tr(
                locale,
                "Ilustración del edificio de un hospital",
                "Illustration of a hospital building",
              )}
              width={1774}
              height={887}
              priority
              sizes="(min-width: 1024px) 1200px, 100vw"
              className="absolute top-1/2 left-1/2 h-auto w-[min(100%,680px)] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain sm:w-[min(100%,820px)] lg:top-[62%] lg:left-0 lg:w-[min(1200px,calc(50vw+11rem))] lg:translate-x-0 lg:-translate-y-1/2 max-lg:static max-lg:inset-auto max-lg:mx-auto max-lg:block max-lg:h-auto max-lg:w-full max-lg:max-w-full max-lg:translate-none max-lg:object-contain"
            />
          </div>
        }
      />

      <BenefitStories
        title={tr(
          locale,
          "Una capa común para lo que pasa dentro y fuera del hospital.",
          "A shared layer for what happens inside and outside the hospital.",
        )}
        copy={tr(
          locale,
          "La información puede seguir al paciente entre servicios, conectar a los equipos con los sistemas que necesitan y sostener decisiones clínicas, operativas y financieras sobre el mismo contexto.",
          "Information can follow the patient across services, connect teams with the systems they need, and support clinical, operational, and financial decisions on the same context.",
        )}
        items={benefits(locale)}
      />

      {features(locale).map((item, index) => (
        <SplitFeature
          key={item.title}
          title={item.title}
          copy={item.copy}
          mediaSide={index % 2 === 1 ? "left" : "right"}
          media={<FeatureShot src={item.src} alt={item.alt} />}
        >
          <FeatureDetails items={item.details} />
        </SplitFeature>
      ))}

      <FaqList items={faqItems(locale)} />

      <IndustryProducts
        title={tr(
          locale,
          "Decisiones clínicas, operativas y financieras sobre la misma base.",
          "Clinical, operational, and financial decisions on the same foundation.",
        )}
        subtitle={tr(
          locale,
          "Identidad, analítica, agentes y control de riesgo para lo que ya registra el hospital.",
          "Identity, analytics, agents, and risk control for what the hospital already records.",
        )}
        keys={[
          "identity",
          "analytics",
          "ai-agents",
          "fraud-risk-prevention",
        ]}
      />

      <CtaBanner
        title={tr(
          locale,
          "Hacé que cada sistema sume a la misma operación",
          "Make every system add to the same operation",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
