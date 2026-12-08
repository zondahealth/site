import type { Metadata } from "next";
import Image from "next/image";

import Glow from "@/components/ui/glow/Glow";
import { ORBIT_BORDER_COLORS } from "@/components/ui/glow/colors";
import {
  BenefitStories,
  FaqList,
  FeatureShot,
  InlineLink,
  SplitFeature,
  Testimonial,
  UseCaseHero,
} from "@/components/use-cases/UseCasePrimitives";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";
import { shareImage } from "@/lib/share-image";

// DECISIÓN DEL FOUNDER (OPS-1): confirmar que /use-cases/operations queda como caso de uso "Operaciones digitales". Si se descarta, borrar la ruta y redirigir a /industries/home-health.

function pageTitle(locale: Locale) {
  return tr(
    locale,
    "Operaciones digitales para organizaciones de salud",
    "Digital operations for healthcare organizations",
  );
}

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Una plataforma para que profesionales, equipos y organizaciones gestionen la atención, la operación y los ingresos en un mismo flujo.",
    "A platform for professionals, teams, and organizations to manage care, operations, and revenue in one flow.",
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = pageTitle(locale);
  const description = pageDescription(locale);

  return {
    title,
    description,
    alternates: { canonical: "/use-cases/operations" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/use-cases/operations",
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
      title: tr(locale, "Para quienes atienden", "For the people who deliver care"),
      copy: tr(
        locale,
        "Agenda, pacientes y registros clínicos para trabajar en consultorio, en campo o entre ambos, sin volver a cargar la misma información.",
        "Schedule, patients, and clinical records to work in the office, in the field, or both, without entering the same information again.",
      ),
      media: (
        <Image
          src="/assets/solutions/ops/benefit-1.png"
          alt={tr(
            locale,
            "Profesional con agenda, historial del paciente y registro clínico en un mismo flujo.",
            "A professional with the schedule, the patient history, and the clinical record in one flow.",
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
        "Para quienes coordinan",
        "For the people who coordinate",
      ),
      copy: tr(
        locale,
        "Una vista compartida de agendas, equipos, permisos, estados y alertas para que la operación no dependa de llamadas ni planillas.",
        "A shared view of schedules, teams, permissions, statuses, and alerts so the operation does not depend on calls or spreadsheets.",
      ),
      media: (
        <Image
          src="/assets/solutions/ops/benefit-2.png"
          alt={tr(
            locale,
            "Equipo de coordinación con agendas, estados y alertas operativas.",
            "A coordination team with schedules, statuses, and operational alerts.",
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
        "Para quienes necesitan conectarse",
        "For the people who need to connect",
      ),
      copy: tr(
        locale,
        "Conectá financiadores y sistemas actuales, o construí herramientas propias sobre la infraestructura y la API de Zonda.",
        "Connect payers and current systems, or build your own tools on Zonda's infrastructure and API.",
      ),
      media: (
        <Image
          src="/assets/solutions/ops/benefit-3.png"
          alt={tr(
            locale,
            "Zonda conectando sistemas actuales, financiadores y herramientas propias.",
            "Zonda connecting current systems, payers, and your own tools.",
          )}
          fill
          sizes={benefitImageSizes}
          className="object-cover"
        />
      ),
    },
  ];
}

function getFaqItems(locale: Locale) {
  return [
    {
      question: tr(
        locale,
        "¿Zonda es para profesionales o para organizaciones?",
        "Is Zonda for professionals or for organizations?",
      ),
      answer: tr(
        locale,
        "Para ambos. Los profesionales tienen herramientas para atender y registrar; las organizaciones, para coordinar agendas, equipos, permisos, validaciones y el ciclo de pagos.",
        "For both. Professionals have tools to deliver care and record it; organizations have tools to coordinate schedules, teams, permissions, validations, and the payment cycle.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Sirve tanto en consultorio como para atención en campo?",
        "Does it work in the office and for care in the field?",
      ),
      answer: tr(
        locale,
        "Sí. El profesional puede consultar su agenda, acceder al contexto del paciente y completar el registro desde donde brinda la atención. La organización conserva visibilidad del estado de cada caso.",
        "Yes. The professional can check their schedule, access the patient's context, and complete the record from wherever they deliver care. The organization keeps visibility into the status of each case.",
      ),
    },
    {
      question: tr(
        locale,
        "¿La organización puede operar con varios financiadores?",
        "Can the organization work with several payers?",
      ),
      answer: tr(
        locale,
        "Sí. Zonda concentra en un solo flujo las validaciones, autorizaciones, prácticas, documentación, facturación y respuestas de cada financiador.",
        "Yes. Zonda brings into one flow the validations, authorizations, practices, documentation, billing, and responses of each payer.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Tenemos que reemplazar nuestro sistema actual?",
        "Do we have to replace our current system?",
      ),
      answer: tr(
        locale,
        "No necesariamente. Zonda puede complementar tus sistemas actuales y conectarse por API, conectores o intercambio de archivos. También puede ser la capa operativa principal cuando necesitás un flujo unificado.",
        "Not necessarily. Zonda can complement your current systems and connect through API, connectors, or file exchange. It can also be the primary operational layer when you need a unified flow.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Podemos desarrollar herramientas propias?",
        "Can we develop our own tools?",
      ),
      answer: tr(
        locale,
        "Sí. La API de Zonda permite que los equipos de tecnología construyan experiencias, automatizaciones y tableros propios sobre los mismos datos clínicos y operativos que usa la plataforma.",
        "Yes. The Zonda API lets technology teams build their own experiences, automations, and dashboards on the same clinical and operational data the platform uses.",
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

export default async function OperationsPage() {
  const locale = await getLocale();
  const description = pageDescription(locale);

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(locale, "Operaciones conectadas", "Connected operations")}
        title={tr(
          locale,
          "Una operación de salud, conectada de punta a punta",
          "A healthcare operation, connected end to end",
        )}
        copy={description}
        primary={{
          label: tr(locale, "Hablá con nuestro equipo", "Talk to our team"),
          href: "/contact",
        }}
        mediaClassName="overflow-visible"
        media={
          <div className="flex h-auto w-full items-center justify-center px-4 pt-2 pb-6 lg:h-full lg:px-6 lg:pt-20">
            <Glow
              className="w-full max-w-[640px]"
              colors={ORBIT_BORDER_COLORS}
              radius={40}
              spread={14}
              blur={22}
              opacity={0.35}
            >
              <Image
                src="/assets/solutions/ops/hero.png"
                alt={tr(
                  locale,
                  "Profesional con la ficha del paciente, sus equipos de trabajo y los tratamientos recibidos en Zonda",
                  "A professional with the patient chart, their work teams, and the treatments received in Zonda",
                )}
                width={1402}
                height={1122}
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full object-contain"
              />
            </Glow>
          </div>
        }
      />

      <BenefitStories
        title={tr(
          locale,
          "Una base común para toda la atención.",
          "A shared base for all of care.",
        )}
        copy={tr(
          locale,
          "Zonda conecta el trabajo de quien atiende con las decisiones de quien coordina, valida y cobra. Cada equipo usa las herramientas que necesita, sobre la misma información.",
          "Zonda connects the work of the person delivering care with the decisions of the people who coordinate, validate, and collect. Each team uses the tools it needs, on the same information.",
        )}
        items={getBenefits(locale)}
      />

      <SplitFeature
        id="profesionales"
        title={tr(
          locale,
          "Atendé con el contexto del paciente siempre a mano",
          "Deliver care with the patient's context always at hand",
        )}
        copy={tr(
          locale,
          "Para profesionales que trabajan en consultorio, en domicilio o en campo. Zonda reúne la agenda, el historial y el estado de cada paciente para que la atención avance sin tareas administrativas repetidas.",
          "For professionals who work in the office, at home, or in the field. Zonda brings together the schedule, the history, and the status of each patient so care moves forward without repeated administrative tasks.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/ops/feature-1.png"
            alt={tr(
              locale,
              "Profesional con agenda, resumen del paciente y registro clínico estructurado.",
              "A professional with the schedule, the patient summary, and a structured clinical record.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Registrá como hablás", "Record the way you speak"),
              copy: tr(
                locale,
                "Cargá evoluciones y observaciones en lenguaje natural; Zonda las estructura para que el equipo pueda usarlas.",
                "Enter progress notes and observations in natural language; Zonda structures them so the team can use them.",
              ),
            },
            {
              title: tr(locale, "Consultá el contexto", "Check the context"),
              copy: tr(
                locale,
                "El recorrido del paciente, sus tratamientos, pendientes y alertas antes y después de cada atención.",
                "The patient's path, their treatments, pending items, and alerts before and after each visit.",
              ),
            },
            {
              title: tr(locale, "Actualizá el estado", "Update the status"),
              copy: tr(
                locale,
                "Una visita, práctica o seguimiento queda visible para coordinación en tiempo real.",
                "A visit, practice, or follow-up becomes visible to coordination in real time.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Coordiná la operación sin perseguir la información",
          "Coordinate the operation without chasing information",
        )}
        copy={tr(
          locale,
          "Convertí la atención diaria en una operación visible y gestionable. Los responsables pueden organizar personas y recursos, mientras cada profesional recibe solo lo que necesita para trabajar.",
          "Turn daily care into a visible, manageable operation. Leads can organize people and resources, while each professional receives only what they need to work.",
        )}
        mediaSide="left"
        media={
          <FeatureShot
            src="/assets/solutions/ops/feature-2.png"
            alt={tr(
              locale,
              "Organización coordinando una agenda, equipos y alertas de atención.",
              "An organization coordinating a schedule, teams, and care alerts.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Organizá el día", "Organize the day"),
              copy: tr(
                locale,
                "Agendas, disponibilidad, asignaciones y cobertura de equipos desde un mismo lugar.",
                "Schedules, availability, assignments, and team coverage from one place.",
              ),
            },
            {
              title: tr(
                locale,
                "Definí cómo trabaja cada equipo",
                "Define how each team works",
              ),
              copy: tr(
                locale,
                "Roles, sedes y permisos para que cada persona vea y haga lo que le corresponde.",
                "Roles, sites, and permissions so each person sees and does what is theirs.",
              ),
            },
            {
              title: tr(locale, "Intervení a tiempo", "Step in on time"),
              copy: tr(
                locale,
                "Estados, demoras y alertas operativas para anticiparte a los problemas.",
                "Statuses, delays, and operational alerts so you can get ahead of problems.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Un solo flujo para tratamientos, prácticas y cobros",
          "One flow for treatments, practices, and collections",
        )}
        copy={tr(
          locale,
          "La relación con financiadores no debería crear un circuito manual por cada cobertura. Zonda conecta la atención con las reglas y respuestas necesarias para que la prestación llegue preparada al cobro.",
          "The relationship with payers should not create a manual path for each coverage. Zonda connects care with the rules and responses needed so the service arrives ready for collection.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/ops/feature-3.png"
            alt={tr(
              locale,
              "Flujo de validación, autorización, prestación, facturación y cobro por financiador.",
              "Flow of validation, authorization, service, billing, and collection by payer.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Validá antes de avanzar",
                "Validate before you move forward",
              ),
              copy: tr(
                locale,
                "Cobertura, autorizaciones y condiciones de cada tratamiento o práctica.",
                "Coverage, authorizations, and conditions for each treatment or practice.",
              ),
            },
            {
              title: tr(
                locale,
                "Aplicá las reglas correctas",
                "Apply the right rules",
              ),
              copy: tr(
                locale,
                "Documentación, frecuencia y nomenclador según cada financiador.",
                "Documentation, frequency, and fee schedule according to each payer.",
              ),
            },
            {
              title: tr(locale, "Seguí cada ingreso", "Follow each payment"),
              copy: tr(
                locale,
                "Cada prestación, desde su realización hasta la facturación, el cobro y la liquidación.",
                "Each service, from delivery through billing, collection, and settlement.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Sumá Zonda a tu operación actual o construí sobre ella",
          "Add Zonda to your current operation or build on it",
        )}
        copy={tr(
          locale,
          "No hace falta empezar de cero. Zonda puede complementar los sistemas que tu organización ya usa o convertirse en la capa que unifica los nuevos procesos.",
          "You do not have to start from scratch. Zonda can complement the systems your organization already uses, or become the layer that unifies new processes.",
        )}
        mediaSide="left"
        media={
          <FeatureShot
            src="/assets/solutions/ops/feature-4.png"
            alt={tr(
              locale,
              "Diagrama de Zonda conectando sistemas clínicos, equipos, financiadores y herramientas propias por API.",
              "Diagram of Zonda connecting clinical systems, teams, payers, and your own tools through the API.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Conectá lo que ya existe", "Connect what already exists"),
              copy: tr(
                locale,
                "HCE, ERP, facturación, sistemas de financiadores y otras fuentes de datos.",
                "EHR, ERP, billing, payer systems, and other data sources.",
              ),
            },
            {
              title: tr(
                locale,
                "Elegí el intercambio adecuado",
                "Choose the right exchange",
              ),
              copy: tr(
                locale,
                "API, conectores, eventos o archivos, según el proceso que necesites resolver.",
                "API, connectors, events, or files, depending on the process you need to solve.",
              ),
            },
            {
              title: tr(
                locale,
                "Construí sobre la plataforma",
                "Build on the platform",
              ),
              copy: tr(
                locale,
                "Productos internos, automatizaciones y tableros propios sobre la API de Zonda.",
                "Internal products, automations, and your own dashboards on the Zonda API.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-5xl">
              {tr(
                locale,
                "De la atención al ingreso, sin perder el hilo",
                "From care to revenue, without losing the thread",
              )}
            </h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">
              {tr(
                locale,
                "Una prestación conserva su contexto clínico y operativo a medida que avanza por la organización.",
                "A service keeps its clinical and operational context as it moves through the organization.",
              )}
            </p>
          </div>
          <ol className="border-l border-border/80">
            <li className="relative pb-8 pl-8">
              <span className="absolute -left-[0.45rem] top-0 flex size-4 items-center justify-center rounded-full bg-secondary ring-4 ring-background" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                {tr(locale, "Atención", "Care")}
              </p>
              <p className="mt-2 text-base leading-7 text-foreground/80">
                {tr(
                  locale,
                  "La atención registrada queda disponible para coordinación, auditoría y facturación sin una segunda carga.",
                  "The recorded visit stays available for coordination, audit, and billing without a second entry.",
                )}
              </p>
            </li>
            <li className="relative py-8 pl-8">
              <span className="absolute -left-[0.45rem] top-8 flex size-4 items-center justify-center rounded-full bg-secondary ring-4 ring-background" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                {tr(locale, "Control", "Control")}
              </p>
              <p className="mt-2 text-base leading-7 text-foreground/80">
                {tr(
                  locale,
                  "Las excepciones y pendientes se detectan antes de convertirse en demoras, débitos o trabajo manual.",
                  "Exceptions and pending items are detected before they become delays, denials, or manual work.",
                )}
              </p>
            </li>
            <li className="relative pt-8 pl-8">
              <span className="absolute -left-[0.45rem] top-8 flex size-4 items-center justify-center rounded-full bg-secondary ring-4 ring-background" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                {tr(locale, "Gestión", "Management")}
              </p>
              <p className="mt-2 text-base leading-7 text-foreground/80">
                {tr(
                  locale,
                  "La organización puede medir el estado de la operación y el ciclo de pagos con información actualizada.",
                  "The organization can measure the state of operations and the payment cycle with up-to-date information.",
                )}
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <Testimonial
            quote={tr(
              locale,
              "Lo que más nos sorprendió no fue la tecnología en sí, sino todo lo que pudimos construir sobre ella.”",
              "What surprised us most was not the technology itself, but everything we were able to build on it.”",
            )}
            name="Gabriel Alonso"
            role={
              <>
                {tr(
                  locale,
                  "Coordinación General de Operaciones, Interdom Argentina",
                  "General Coordinator of Operations, Interdom Argentina",
                )}{" "}
                (
                <InlineLink href="/customer-stories/interdom">
                  {tr(locale, "caso publicado", "published case")}
                </InlineLink>
                )
              </>
            }
          />
        </div>
      </section>

      <FaqList items={getFaqItems(locale)} />

      <CtaBanner
        title={tr(
          locale,
          "Convertí procesos aislados en una operación conectada",
          "Turn isolated processes into a connected operation",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
