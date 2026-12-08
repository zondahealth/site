import type { Metadata } from "next";
import Image from "next/image";
import {
  BrainCircuit,
  Cable,
  Layers,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  BenefitStories,
  CapabilityGrid,
  ChecklistSection,
  FeatureShot,
  SplitFeature,
  UseCaseHero,
} from "@/components/use-cases/UseCasePrimitives";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";
import { shareImage } from "@/lib/share-image";

function pageTitle(locale: Locale) {
  return tr(
    locale,
    "Agentes de inteligencia para salud",
    "Health intelligence agents",
  );
}

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Zonda implementa agentes de IA que se conectan a tus sistemas, entienden los procesos de salud y responden en lenguaje natural sobre datos clínicos, operativos y financieros.",
    "Zonda deploys AI agents that connect to your systems, understand healthcare processes, and answer in natural language over clinical, operational, and financial data.",
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = pageTitle(locale);
  const description = pageDescription(locale);

  return {
    title,
    description,
    keywords: [
      tr(locale, "agentes de IA en salud", "AI agents in healthcare"),
      tr(
        locale,
        "inteligencia artificial para salud",
        "artificial intelligence for healthcare",
      ),
      tr(
        locale,
        "datos de salud en lenguaje natural",
        "health data in natural language",
      ),
      tr(locale, "interoperabilidad en salud", "healthcare interoperability"),
    ],
    alternates: { canonical: "/use-cases/ai-agents" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/use-cases/ai-agents",
      locale: locale === "en" ? "en_US" : "es_AR",
      images: [shareImage],
    },
  };
}

const benefitImageSizes =
  "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

function getAgentBenefits(locale: Locale) {
  return [
    {
      title: tr(
        locale,
        "Conectá los sistemas que ya tenés",
        "Connect the systems you already have",
      ),
      copy: tr(
        locale,
        "Historias clínicas, turnos, facturación, sistemas de financiadores y herramientas operativas quedan vinculados, sin reemplazar ninguno.",
        "Medical records, appointments, billing, payer systems, and operational tools stay linked, without replacing any of them.",
      ),
      media: (
        <Image
          src="/assets/solutions/ai/benefit-1.png"
          alt={tr(
            locale,
            "Ilustración de dos manos armando un rompecabezas, datos clínicos conectados",
            "Illustration of two hands assembling a puzzle, connected clinical data",
          )}
          fill
          sizes={benefitImageSizes}
          className="object-cover"
        />
      ),
    },
    {
      title: tr(
        locale,
        "De notas a información clínica estructurada",
        "From notes to structured clinical information",
      ),
      copy: tr(
        locale,
        "Zonda interpreta las notas de los clínicos y las transforma en información que los agentes pueden usar, sin sumar tareas administrativas a la atención.",
        "Zonda interprets clinicians' notes and turns them into information agents can use, without adding administrative work to care.",
      ),
      media: (
        <Image
          src="/assets/solutions/ai/benefit-2.png"
          alt={tr(
            locale,
            "Ilustración de notas en papel que pasan a una notebook, de notas a datos listos para usar",
            "Illustration of paper notes moving onto a laptop, from notes to data ready to use",
          )}
          fill
          sizes={benefitImageSizes}
          className="object-cover"
        />
      ),
    },
    {
      title: tr(
        locale,
        "Cualquier fuente, un mismo modelo",
        "Any source, one model",
      ),
      copy: tr(
        locale,
        "PDFs, texto, audio, FHIR, HL7, CSV y XML entran como llegan y quedan disponibles en un modelo común sobre el que razonan los agentes.",
        "PDFs, text, audio, FHIR, HL7, CSV, and XML come in as they are and become available in one shared model that agents reason over.",
      ),
      media: (
        <Image
          src="/assets/solutions/ai/benefit-3.png"
          alt={tr(
            locale,
            "Ilustración de piezas sueltas que se unen en un rompecabezas, cualquier tipo de dato",
            "Illustration of loose pieces coming together in a puzzle, any kind of data",
          )}
          fill
          sizes={benefitImageSizes}
          className="object-cover"
        />
      ),
    },
  ];
}

function getCriticalQuestions(locale: Locale) {
  return [
    tr(
      locale,
      "¿Qué pacientes tienen riesgo de interrumpir su tratamiento?",
      "Which patients are at risk of dropping out of treatment?",
    ),
    tr(
      locale,
      "¿Por qué disminuyeron nuestros ingresos este mes?",
      "Why did our revenue drop this month?",
    ),
    tr(
      locale,
      "¿Dónde existen ineficiencias en la operación?",
      "Where are the inefficiencies in operations?",
    ),
    tr(
      locale,
      "¿Qué profesionales o prácticas requieren atención?",
      "Which professionals or practices need attention?",
    ),
    tr(
      locale,
      "¿Qué patrones pueden indicar fraude o sobreutilización?",
      "Which patterns may indicate fraud or overutilization?",
    ),
  ];
}

function getPillars(
  locale: Locale,
): { title: string; copy: string; icon: LucideIcon }[] {
  return [
    {
      title: tr(locale, "Conectividad", "Connectivity"),
      copy: tr(
        locale,
        "Integración con los sistemas existentes, en los formatos en que ya trabajan.",
        "Integration with existing systems, in the formats they already use.",
      ),
      icon: Cable,
    },
    {
      title: tr(locale, "Contexto", "Context"),
      copy: tr(
        locale,
        "Información clínica, operativa y financiera vinculada a cada paciente, profesional y prestación.",
        "Clinical, operational, and financial information linked to each patient, professional, and service.",
      ),
      icon: Layers,
    },
    {
      title: tr(locale, "Workflows de salud", "Healthcare workflows"),
      copy: tr(
        locale,
        "Comprensión de cómo funcionan la atención, la autorización, la facturación y la liquidación.",
        "An understanding of how care, authorization, billing, and settlement work.",
      ),
      icon: Workflow,
    },
    {
      title: tr(locale, "Razonamiento", "Reasoning"),
      copy: tr(
        locale,
        "Capacidades avanzadas de IA para relacionar eventos, detectar patrones y explicar lo que encuentran.",
        "Advanced AI capabilities to relate events, detect patterns, and explain what they find.",
      ),
      icon: BrainCircuit,
    },
  ];
}

function getImpactItems(locale: Locale) {
  return [
    tr(
      locale,
      "Transformar datos fragmentados en inteligencia accionable.",
      "Turn fragmented data into actionable intelligence.",
    ),
    tr(
      locale,
      "Reducir la dependencia de análisis y reportes manuales.",
      "Rely less on manual analysis and reports.",
    ),
    tr(
      locale,
      "Detectar riesgos e ineficiencias antes.",
      "Detect risks and inefficiencies sooner.",
    ),
    tr(
      locale,
      "Mejorar la visibilidad clínica, operativa y financiera.",
      "Improve clinical, operational, and financial visibility.",
    ),
    tr(
      locale,
      "Tomar decisiones proactivas basadas en datos.",
      "Make proactive, data-based decisions.",
    ),
    tr(
      locale,
      "Habilitar nuevos workflows impulsados por inteligencia artificial.",
      "Enable new workflows driven by artificial intelligence.",
    ),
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

export default async function AiAgentsPage() {
  const locale = await getLocale();
  const description = pageDescription(locale);

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        title={tr(
          locale,
          "Convertí datos fragmentados en inteligencia accionable",
          "Turn fragmented data into actionable intelligence",
        )}
        copy={description}
        primary={{
          label: tr(locale, "Hablá con nuestro equipo", "Talk to our team"),
          href: "/contact",
        }}
        mediaClassName="overflow-visible"
        media={
          <div className="flex h-auto w-full items-end justify-center px-4 pt-2 lg:h-full lg:justify-start lg:px-0 lg:pt-28">
            <Image
              src="/assets/solutions/ai/hero.png"
              alt={tr(
                locale,
                "Tablero de prestaciones por estado, con el agente pidiendo las prestaciones de PAMI pendientes de facturación",
                "Dashboard of services by status, with the agent asking for PAMI services pending billing",
              )}
              width={1512}
              height={772}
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
          "Cada sistema contiene solo una parte de la realidad.",
          "Each system holds only part of the picture.",
        )}
        copy={tr(
          locale,
          "Las organizaciones de salud generan a diario enormes volúmenes de información, distribuidos en sistemas desconectados. Zonda construye la capa que los agentes necesitan para entender toda la organización.",
          "Healthcare organizations generate huge volumes of information every day, spread across disconnected systems. Zonda builds the layer agents need to understand the whole organization.",
        )}
        items={getAgentBenefits(locale)}
      />

      <SplitFeature
        title={tr(
          locale,
          "Los datos de salud existen. La inteligencia, no.",
          "The health data exists. The intelligence does not.",
        )}
        copy={tr(
          locale,
          "Las organizaciones ya tienen gran parte de la información para responder sus preguntas más críticas, pero vive en sistemas que no fueron diseñados para trabajar juntos. Ninguno puede responderlas por sí solo.",
          "Organizations already have much of the information to answer their most critical questions, but it lives in systems that were not designed to work together. None of them can answer those questions alone.",
        )}
        bullets={getCriticalQuestions(locale)}
        media={
          <FeatureShot
            src="/assets/solutions/ai/feature-1.png"
            alt={tr(
              locale,
              "Panel de Médica Salud con ingresos, egresos y categorías como reembolsos, nómina y facturas",
              "Médica Salud panel with revenue, expenses, and categories such as reimbursements, payroll, and invoices",
            )}
          />
        }
      />

      <SplitFeature
        title={tr(
          locale,
          "Preguntá en lenguaje natural, con toda la organización detrás",
          "Ask in natural language, with the whole organization behind it",
        )}
        mediaSide="left"
        copy={tr(
          locale,
          "En lugar de armar reportes manuales o consultar sistemas aislados, tus equipos hacen preguntas complejas y obtienen respuestas basadas en una visión completa.",
          "Instead of building reports by hand or querying isolated systems, your teams ask complex questions and get answers based on a complete view.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/ai/feature-2.png"
            alt={tr(
              locale,
              "Asistente Zonda respondiendo que encontró 24 tratamientos que requieren seguimiento",
              "Zonda assistant answering that it found 24 treatments that need follow-up",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Inteligencia clínica", "Clinical intelligence"),
              copy: tr(
                locale,
                "“¿Qué pacientes muestran señales de interrupción del tratamiento?” El agente analiza tratamientos indicados, visitas realizadas, evolución clínica y actividad del paciente para identificar casos que requieren intervención.",
                "“Which patients show signs of dropping out of treatment?” The agent reviews prescribed treatments, completed visits, clinical progress, and patient activity to identify cases that need intervention.",
              ),
            },
            {
              title: tr(
                locale,
                "Inteligencia operativa",
                "Operational intelligence",
              ),
              copy: tr(
                locale,
                "“¿Dónde estamos teniendo problemas en nuestra operación asistencial?” El agente combina turnos, profesionales, pacientes y procesos para detectar demoras, desvíos y oportunidades de mejora.",
                "“Where are we having problems in our care operations?” The agent combines appointments, professionals, patients, and processes to detect delays, deviations, and opportunities to improve.",
              ),
            },
            {
              title: tr(
                locale,
                "Inteligencia financiera",
                "Financial intelligence",
              ),
              copy: tr(
                locale,
                "“¿Por qué disminuyeron nuestros ingresos este mes?” El agente conecta prestaciones, autorizaciones, facturación, reglas de financiadores y liquidaciones para identificar las causas de la pérdida de ingresos.",
                "“Why did our revenue drop this month?” The agent connects services, authorizations, billing, payer rules, and settlements to identify the causes of the revenue loss.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <CapabilityGrid
        id="como-funciona"
        className="scroll-mt-24"
        title={tr(locale, "Cómo funciona", "How it works")}
        copy={tr(
          locale,
          "Zonda construye la capa de inteligencia para que los agentes no solo recuperen información, sino que entiendan relaciones entre eventos, detecten patrones y ayuden a decidir. A diferencia de los asistentes genéricos, están diseñados para salud, donde el contexto, la precisión y la confiabilidad son fundamentales.",
          "Zonda builds the intelligence layer so agents do more than retrieve information: they understand relationships between events, detect patterns, and help you decide. Unlike generic assistants, they are designed for healthcare, where context, precision, and reliability are essential.",
        )}
        items={getPillars(locale)}
      />

      <SplitFeature
        title={tr(
          locale,
          "Cada paciente, con un perfil listo para usar",
          "Every patient, with a profile ready to use",
        )}
        copy={tr(
          locale,
          "Un ejemplo de lo que producen los agentes: la información relevante de cada paciente reunida en un perfil actualizado, para decidir sin recorrer una historia clínica fragmentada.",
          "One example of what the agents produce: the relevant information for each patient gathered in an up-to-date profile, so you can decide without walking through a fragmented medical record.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/ai/feature-3.png"
            alt={tr(
              locale,
              "Perfil de salud de una paciente: resumen clínico, alergias, medicación, condiciones y datos de contacto",
              "A patient's health profile: clinical summary, allergies, medication, conditions, and contact details",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Lo clínicamente relevante",
                "What is clinically relevant",
              ),
              copy: tr(
                locale,
                "Medicaciones, alergias, signos vitales, condiciones y alertas en un mismo perfil.",
                "Medications, allergies, vital signs, conditions, and alerts in one profile.",
              ),
            },
            {
              title: tr(locale, "Un resumen para atender", "A summary for the visit"),
              copy: tr(
                locale,
                "El contexto que necesitás para el consultorio, asociado a cada paciente.",
                "The context you need in the exam room, attached to each patient.",
              ),
            },
            {
              title: tr(locale, "Información al día", "Up-to-date information"),
              copy: tr(
                locale,
                "Snapshots periódicos para entender cómo está cada persona en este momento.",
                "Periodic snapshots so you can see how each person is doing right now.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <ChecklistSection
        title={tr(locale, "Impacto", "Impact")}
        copy={tr(
          locale,
          "Lo que cambia cuando los agentes trabajan sobre datos de salud conectados.",
          "What changes when agents work on connected health data.",
        )}
        items={getImpactItems(locale)}
      />

      <CtaBanner
        title={tr(
          locale,
          "Hacele a tus datos las preguntas que importan",
          "Ask your data the questions that matter",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
