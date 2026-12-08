import type { Metadata } from "next";
import Image from "next/image";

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

function pageTitle(locale: Locale) {
  return tr(
    locale,
    "Automatización para organizaciones de salud",
    "Automation for healthcare organizations",
  );
}

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Zonda conecta datos, decisiones y acciones para que la operación avance en el momento indicado, sin depender de mover información entre planillas y sistemas.",
    "Zonda connects data, decisions, and actions so the operation moves at the right moment, without depending on moving information between spreadsheets and systems.",
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = pageTitle(locale);
  const description = pageDescription(locale);

  return {
    title,
    description,
    alternates: { canonical: "/use-cases/automation" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/use-cases/automation",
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
        "Datos que llegan listos para operar",
        "Data that arrives ready to operate",
      ),
      copy: tr(
        locale,
        "Información de sistemas, financiadores, profesionales y organizaciones ordenada alrededor de pacientes, prestaciones, coberturas y equipos.",
        "Information from systems, payers, professionals, and organizations organized around patients, services, coverage, and teams.",
      ),
      media: (
        <Image
          src="/assets/solutions/automation/benefit-1.png"
          alt={tr(
            locale,
            "Datos de atención, cobertura y operación conectados alrededor de una prestación.",
            "Care, coverage, and operations data connected around a service.",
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
        "Decisiones que no esperan una revisión manual",
        "Decisions that do not wait for a manual review",
      ),
      copy: tr(
        locale,
        "Cuando cambia una visita, llega un resultado, se aprueba una cobertura o falta información, el flujo adecuado puede continuar con contexto.",
        "When a visit changes, a result arrives, coverage is approved, or information is missing, the right flow can continue with context.",
      ),
      media: (
        <Image
          src="/assets/solutions/automation/benefit-2.png"
          alt={tr(
            locale,
            "Evento clínico u operativo que activa una decisión y la siguiente acción.",
            "A clinical or operational event that triggers a decision and the next action.",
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
        "Procesos que se conectan entre sí",
        "Processes that connect to each other",
      ),
      copy: tr(
        locale,
        "Validar, solicitar lo pendiente, asignar, notificar y actualizar estados puede formar parte de un mismo recorrido.",
        "Validating, requesting what is pending, assigning, notifying, and updating statuses can be part of the same path.",
      ),
      media: (
        <Image
          src="/assets/solutions/automation/benefit-3.png"
          alt={tr(
            locale,
            "Secuencia conectada de validación, asignación, comunicación y actualización de estado.",
            "A connected sequence of validation, assignment, communication, and status update.",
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
        "¿Qué procesos puedo automatizar?",
        "Which processes can I automate?",
      ),
      answer: tr(
        locale,
        "Cualquier proceso que dependa de información conectada y reglas claras: validaciones, asignaciones, comunicaciones, conciliaciones, reclamos, presentaciones, reportes y seguimiento de excepciones.",
        "Any process that depends on connected information and clear rules: validations, assignments, communications, reconciliations, claims, submissions, reports, and exception follow-up.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Necesito un equipo técnico?",
        "Do I need a technical team?",
      ),
      answer: tr(
        locale,
        "No necesariamente para empezar. Zonda puede acompañar flujos listos para operar. Un equipo técnico permite además integrar sistemas propios y construir automatizaciones sobre la API.",
        "Not necessarily to get started. Zonda can support flows that are ready to run. A technical team also lets you integrate your own systems and build automations on the API.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Se conecta con mis sistemas actuales?",
        "Does it connect to my current systems?",
      ),
      answer: tr(
        locale,
        "Sí. Zonda se conecta con sistemas clínicos, administrativos y financieros existentes, incorpora sus datos a un modelo común y habilita acciones mediante API, conectores y eventos.",
        "Yes. Zonda connects to existing clinical, administrative, and financial systems, brings their data into a shared model, and enables actions through API, connectors, and events.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué pasa cuando un caso no cumple una regla?",
        "What happens when a case does not meet a rule?",
      ),
      answer: tr(
        locale,
        "El flujo puede detenerse, pedir información, derivar el caso al equipo indicado o ejecutar una alternativa configurada. La excepción conserva el contexto necesario para resolverla.",
        "The flow can stop, request information, route the case to the right team, or run a configured alternative. The exception keeps the context needed to resolve it.",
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

export default async function AutomationPage() {
  const locale = await getLocale();
  const description = pageDescription(locale);

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(locale, "Automatización")}
        title={tr(
          locale,
          "Lo que hoy hacés a mano, que se haga solo",
          "What you do by hand today, done on its own",
        )}
        copy={description}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        mediaClassName="overflow-visible"
        media={
          <div className="relative w-full px-4 pb-6 lg:h-full lg:px-0 lg:pb-0">
            <Image
              src="/assets/solutions/automation/hero.png"
              alt={tr(
                locale,
                "Médico con estetoscopio junto a un brazo robótico que automatiza una tarea",
                "A physician with a stethoscope next to a robotic arm automating a task",
              )}
              width={1378}
              height={981}
              priority
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="absolute bottom-0 left-1/2 h-auto w-[115%] max-w-none -translate-x-1/2 translate-y-[4%] sm:w-[122%] lg:w-[882px] lg:-translate-x-[calc(50%-2.25rem)] lg:translate-y-[2%] max-lg:static max-lg:inset-auto max-lg:mx-auto max-lg:block max-lg:h-auto max-lg:w-full max-lg:max-w-full max-lg:translate-none max-lg:object-contain"
            />
          </div>
        }
      />

      <BenefitStories
        title={tr(
          locale,
          "Menos administración. Más atención.",
          "Less administration. More care.",
        )}
        copy={tr(
          locale,
          "Zonda no automatiza tareas aisladas: convierte información dispersa en una operación capaz de actuar, con personas interviniendo donde hace falta criterio.",
          "Zonda does not automate isolated tasks: it turns scattered information into an operation that can act, with people stepping in where judgment is needed.",
        )}
        items={getBenefits(locale)}
      />

      <SplitFeature
        title={tr(
          locale,
          "Construí sobre una operación ya conectada",
          "Build on an operation that is already connected",
        )}
        copy={tr(
          locale,
          "No hace falta empezar de cero. La API de Zonda permite incorporar datos y acciones de tus sistemas actuales a una capa común, con identidades, permisos y trazabilidad consistentes.",
          "You do not have to start from scratch. The Zonda API lets you bring data and actions from your current systems into a shared layer, with consistent identities, permissions, and traceability.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/automation/feature-1.png"
            alt={tr(
              locale,
              "Sistemas clínicos, administrativos y financieros conectados a pacientes, profesionales, coberturas y prestaciones.",
              "Clinical, administrative, and financial systems connected to patients, professionals, coverage, and services.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Conectá tus sistemas", "Connect your systems"),
              copy: tr(
                locale,
                "Incorporá datos y acciones de las herramientas que ya forman parte de tu operación.",
                "Bring in data and actions from the tools that are already part of your operation.",
              ),
            },
            {
              title: tr(
                locale,
                "Usá información normalizada",
                "Use normalized information",
              ),
              copy: tr(
                locale,
                "Pacientes, profesionales, organizaciones, catálogos y prestaciones relacionados en entidades reutilizables.",
                "Patients, professionals, organizations, catalogs, and services related in reusable entities.",
              ),
            },
            {
              title: tr(
                locale,
                "Convertí eventos en acciones",
                "Turn events into actions",
              ),
              copy: tr(
                locale,
                "Una visita confirmada, un dato incompleto, una autorización o un pago pueden disparar la respuesta adecuada.",
                "A confirmed visit, an incomplete data point, an authorization, or a payment can trigger the right response.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Operación con financiadores que sigue el mismo hilo",
          "Payer operations that follow the same thread",
        )}
        mediaSide="left"
        copy={tr(
          locale,
          "Las validaciones, presentaciones, respuestas, conciliaciones y reclamos pueden seguir reglas consistentes y mantener su vínculo con la prestación original.",
          "Validations, submissions, responses, reconciliations, and claims can follow consistent rules and keep their link to the original service.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/automation/feature-2.png"
            alt={tr(
              locale,
              "Prestación conectada a validación, presentación, respuesta del financiador, conciliación y reclamo.",
              "A service connected to validation, submission, the payer's response, reconciliation, and a claim.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Controles antes de avanzar",
                "Controls before you move forward",
              ),
              copy: tr(
                locale,
                "Verificaciones y requisitos aplicados cuando todavía es posible corregir información.",
                "Checks and requirements applied while it is still possible to correct the information.",
              ),
            },
            {
              title: tr(
                locale,
                "Respuestas y reclamos con contexto",
                "Responses and claims with context",
              ),
              copy: tr(
                locale,
                "Cada diferencia conserva el vínculo con la prestación y la regla que la originó.",
                "Each difference keeps its link to the service and the rule that originated it.",
              ),
            },
            {
              title: tr(
                locale,
                "Trazabilidad hasta el pago",
                "Traceability through to payment",
              ),
              copy: tr(
                locale,
                "La operación financiera se puede recorrer desde la atención hasta el ingreso.",
                "The financial operation can be followed from the visit through to revenue.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Coordinación de la atención que encuentra el siguiente paso",
          "Care coordination that finds the next step",
        )}
        copy={tr(
          locale,
          "Las reglas operativas pueden ayudar a encontrar qué hacer según especialidad, disponibilidad, cobertura, ubicación o prioridad, sin perder el contexto de cada caso.",
          "Operational rules can help find what to do based on specialty, availability, coverage, location, or priority, without losing the context of each case.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/automation/feature-3.png"
            alt={tr(
              locale,
              "Visita que se asigna, se confirma y se reasigna según disponibilidad, ubicación y prioridad.",
              "A visit that is assigned, confirmed, and reassigned based on availability, location, and priority.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Asigná y reasigná", "Assign and reassign"),
              copy: tr(
                locale,
                "Profesionales según especialidad, disponibilidad, ubicación y condiciones de la atención.",
                "Professionals by specialty, availability, location, and the conditions of the visit.",
              ),
            },
            {
              title: tr(
                locale,
                "Seguí los casos que lo requieren",
                "Follow the cases that need it",
              ),
              copy: tr(
                locale,
                "Los cambios y excepciones llegan al equipo indicado para que pueda intervenir a tiempo.",
                "Changes and exceptions reach the right team so they can step in on time.",
              ),
            },
            {
              title: tr(locale, "Coordiná entre equipos", "Coordinate across teams"),
              copy: tr(
                locale,
                "Instituciones, profesionales y equipos internos pueden trabajar sobre el mismo estado del caso.",
                "Institutions, professionals, and internal teams can work from the same case status.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Comunicación y reportes que acompañan el proceso",
          "Communication and reports that follow the process",
        )}
        mediaSide="left"
        copy={tr(
          locale,
          "Las comunicaciones y los reportes responden a lo que está ocurriendo en la operación, no a que alguien recuerde actualizar una lista o enviar un mensaje.",
          "Communications and reports respond to what is happening in the operation, not to someone remembering to update a list or send a message.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/automation/feature-4.png"
            alt={tr(
              locale,
              "Evento de atención que activa una comunicación, actualiza un tablero y deja trazabilidad del resultado.",
              "A care event that triggers a communication, updates a dashboard, and leaves a trace of the result.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Comunicaciones a tiempo", "Communications on time"),
              copy: tr(
                locale,
                "Recordatorios, confirmaciones, solicitudes de información y seguimiento posterior según el estado del proceso.",
                "Reminders, confirmations, information requests, and follow-up according to the state of the process.",
              ),
            },
            {
              title: tr(
                locale,
                "Visibilidad sin fin de mes",
                "Visibility without waiting for month-end",
              ),
              copy: tr(
                locale,
                "Actividad, ingresos y excepciones disponibles por financiador, equipo o período mientras la operación ocurre.",
                "Activity, revenue, and exceptions available by payer, team, or period while the operation is happening.",
              ),
            },
            {
              title: tr(
                locale,
                "Información lista para decidir",
                "Information ready for a decision",
              ),
              copy: tr(
                locale,
                "Segmentos y reportes que permiten detectar casos específicos y actuar antes.",
                "Segments and reports that let you detect specific cases and act sooner.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <Testimonial
            quote={tr(
              locale,
              "Procesos que hacíamos a mano desde siempre, como coordinación, reclamos y asignación de pacientes, de repente los teníamos integrados en un solo lugar.”",
              "Processes we had always done by hand, like coordination, claims, and patient assignment, were suddenly integrated in one place.”",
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
          "Tu operación, con el nivel de autonomía que necesitás",
          "Your operation, with the level of autonomy you need",
        )}
        subtitle={tr(
          locale,
          "Empezá conectando un proceso, usá flujos ya resueltos o construí reglas y experiencias propias sobre la API de Zonda.",
          "Start by connecting one process, use flows that are already solved, or build your own rules and experiences on the Zonda API.",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
