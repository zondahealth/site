import type { Metadata } from "next";
import Image from "next/image";
import {
  Activity,
  BadgeCheck,
  FileCheck2,
  Receipt,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import {
  BenefitStories,
  CapabilityGrid,
  ChecklistSection,
  FaqList,
  FeatureShot,
  SplitFeature,
  SectionIntro,
  UseCaseHero,
} from "@/components/use-cases/UseCasePrimitives";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";
import { shareImage } from "@/lib/share-image";

function pageTitle(locale: Locale) {
  return tr(
    locale,
    "Fraude y prevención de riesgos en salud",
    "Fraud and risk prevention in healthcare",
  );
}

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Zonda conecta autorización, prestación, información clínica, facturación y liquidación para evaluar cada transacción de salud y detectar actividad sospechosa antes de que se convierta en pérdida.",
    "Zonda connects authorization, the service, clinical information, billing, and settlement to evaluate each healthcare transaction and detect suspicious activity before it becomes a loss.",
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
      tr(locale, "prevención de fraude en salud", "healthcare fraud prevention"),
      tr(locale, "detección de riesgo", "risk detection"),
      tr(locale, "integridad de pagos en salud", "healthcare payment integrity"),
      tr(locale, "auditoría de prestaciones", "service audit"),
    ],
    alternates: { canonical: "/use-cases/fraud-risk-prevention" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/use-cases/fraud-risk-prevention",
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
        "Mirá lo que los sistemas aislados no ven",
        "See what isolated systems cannot",
      ),
      copy: tr(
        locale,
        "Relacioná datos operativos, clínicos y financieros para detectar inconsistencias que no aparecen cuando cada sistema se analiza por separado.",
        "Relate operational, clinical, and financial data to detect inconsistencies that do not appear when each system is analyzed on its own.",
      ),
      media: (
        <Image
          src="/assets/solutions/fraud/benefit-1.png"
          alt={tr(
            locale,
            "Zonda conectando pacientes, tratamiento, turnos, pagos, ubicación, signos vitales y aseguradoras en una sola vista",
            "Zonda connecting patients, treatment, appointments, payments, location, vital signs, and insurers in one view",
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
        "Detectá patrones, no solo anomalías",
        "Detect patterns, not only anomalies",
      ),
      copy: tr(
        locale,
        "Conectá la actividad de toda la red para encontrar relaciones entre profesionales, pacientes y prestadores que una transacción aislada no muestra.",
        "Connect activity across the network to find relationships among professionals, patients, and providers that an isolated transaction does not show.",
      ),
      media: (
        <Image
          src="/assets/solutions/fraud/benefit-2.png"
          alt={tr(
            locale,
            "Búsqueda en lenguaje natural de pacientes con tratamiento activo o procedimiento agendado",
            "Natural-language search for patients with an active treatment or a scheduled procedure",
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
        "El control se adapta al nivel de riesgo",
        "Control adapts to the level of risk",
      ),
      copy: tr(
        locale,
        "Las transacciones normales siguen con mínima fricción y los controles adicionales aparecen solo cuando las señales lo justifican.",
        "Normal transactions continue with minimal friction, and extra controls appear only when the signals justify them.",
      ),
      media: (
        <Image
          src="/assets/solutions/fraud/benefit-3.png"
          alt={tr(
            locale,
            "Anomalía detectada por ubicación sospechosa en una transacción",
            "Anomaly detected from a suspicious location on a transaction",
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

function getIntegrityChecks(
  locale: Locale,
): { title: string; copy: string; icon: LucideIcon }[] {
  return [
    {
      title: tr(locale, "Integridad de la autorización", "Authorization integrity"),
      copy: tr(
        locale,
        "Prestaciones fuera del período autorizado, por encima de la frecuencia aprobada, fuera del plan terapéutico o sin una autorización válida.",
        "Services outside the authorized period, above the approved frequency, outside the treatment plan, or without a valid authorization.",
      ),
      icon: ShieldCheck,
    },
    {
      title: tr(locale, "Integridad de la prestación", "Service integrity"),
      copy: tr(
        locale,
        "Si la prestación pudo ocurrir según horario, ubicación, duración y actividad del profesional: duplicadas, visitas superpuestas, recorridos imposibles y volúmenes anormales.",
        "Whether the service could have happened given schedule, location, duration, and the professional's activity: duplicates, overlapping visits, impossible routes, and abnormal volumes.",
      ),
      icon: BadgeCheck,
    },
    {
      title: tr(locale, "Integridad clínica", "Clinical integrity"),
      copy: tr(
        locale,
        "Documentación faltante, inconsistencias entre el registro clínico y la prestación, y patrones atípicos de documentación.",
        "Missing documentation, inconsistencies between the clinical record and the service, and unusual documentation patterns.",
      ),
      icon: FileCheck2,
    },
    {
      title: tr(locale, "Integridad de la facturación", "Billing integrity"),
      copy: tr(
        locale,
        "Lo autorizado y realizado frente a lo facturado: facturación duplicada, prácticas sin respaldo, cantidades incorrectas y diferencias entre registros operativos y financieros.",
        "What was authorized and delivered versus what was billed: duplicate billing, unsupported practices, incorrect quantities, and differences between operational and financial records.",
      ),
      icon: Receipt,
    },
    {
      title: tr(locale, "Integridad de la liquidación", "Settlement integrity"),
      copy: tr(
        locale,
        "Pagos y liquidaciones a profesionales que corresponden a transacciones válidas y a las reglas contractuales aplicables.",
        "Payments and settlements to professionals that match valid transactions and the applicable contract rules.",
      ),
      icon: Wallet,
    },
    {
      title: tr(locale, "Inteligencia de comportamiento", "Behavioral intelligence"),
      copy: tr(
        locale,
        "Patrones históricos de profesionales, prestadores, pacientes y organizaciones para detectar lo que los controles estáticos no identifican.",
        "Historical patterns of professionals, providers, patients, and organizations to detect what static controls miss.",
      ),
      icon: Activity,
    },
  ];
}

function getNetworkPatterns(locale: Locale) {
  return [
    tr(
      locale,
      "Profesionales con volúmenes de actividad anormales.",
      "Professionals with abnormal activity volumes.",
    ),
    tr(
      locale,
      "Actividad sospechosa repetida sobre los mismos pacientes.",
      "Suspicious activity repeated on the same patients.",
    ),
    tr(
      locale,
      "Dispositivos o ubicaciones compartidas.",
      "Shared devices or locations.",
    ),
    tr(
      locale,
      "Concentraciones atípicas de facturación.",
      "Unusual billing concentrations.",
    ),
    tr(
      locale,
      "Comportamiento coordinado entre prestadores.",
      "Coordinated behavior among providers.",
    ),
    tr(
      locale,
      "Patrones geográficos o temporales imposibles en utilización o facturación.",
      "Impossible geographic or time patterns in utilization or billing.",
    ),
  ];
}

function getLearningLoop(locale: Locale) {
  return [
    {
      step: tr(locale, "Señal de riesgo", "Risk signal"),
      copy: tr(
        locale,
        "Una combinación de señales marca la transacción para revisión.",
        "A combination of signals flags the transaction for review.",
      ),
    },
    {
      step: tr(locale, "Investigación", "Investigation"),
      copy: tr(
        locale,
        "El equipo analiza el caso con la evidencia y el contexto completos.",
        "The team analyzes the case with the full evidence and context.",
      ),
    },
    {
      step: tr(locale, "Resultado", "Outcome"),
      copy: tr(
        locale,
        "Anomalías confirmadas, falsos positivos y patrones nuevos quedan registrados.",
        "Confirmed anomalies, false positives, and new patterns are recorded.",
      ),
    },
    {
      step: tr(locale, "Nueva regla", "New rule"),
      copy: tr(
        locale,
        "Lo aprendido ajusta los controles existentes o se convierte en una regla nueva.",
        "What you learn adjusts existing controls or becomes a new rule.",
      ),
    },
    {
      step: tr(locale, "Mejor detección", "Better detection"),
      copy: tr(
        locale,
        "El modelo de riesgo evoluciona con cada caso, en lugar de depender de controles estáticos.",
        "The risk model evolves with each case, instead of depending on static controls.",
      ),
    },
  ];
}

function getFaqItems(locale: Locale) {
  return [
    {
      question: tr(
        locale,
        "¿Qué es la prevención de fraude en salud?",
        "What is healthcare fraud prevention?",
      ),
      answer: tr(
        locale,
        "Es la capacidad de detectar inconsistencias, comportamientos atípicos y riesgos operativos antes de que generen pérdidas financieras o afecten la atención.",
        "It is the ability to detect inconsistencies, unusual behavior, and operational risks before they create financial losses or affect care.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué tipos de fraude puede detectar Zonda?",
        "What kinds of fraud can Zonda detect?",
      ),
      answer: tr(
        locale,
        "Inconsistencias entre autorización, prestación del servicio, documentación clínica, facturación, liquidación y comportamiento de las transacciones.",
        "Inconsistencies across authorization, service delivery, clinical documentation, billing, settlement, and transaction behavior.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Cómo calcula Zonda el riesgo de una transacción?",
        "How does Zonda calculate the risk of a transaction?",
      ),
      answer: tr(
        locale,
        "Combina señales explicables con el contexto completo de la transacción. Cada puntaje muestra los factores que contribuyeron a su nivel de riesgo.",
        "It combines explainable signals with the full context of the transaction. Each score shows the factors that contributed to its risk level.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Funciona con nuestros sistemas actuales? ¿Hay que reemplazar software?",
        "Does it work with our current systems? Do we have to replace software?",
      ),
      answer: tr(
        locale,
        "Sí funciona, y no hay que reemplazar nada: Zonda conecta los sistemas existentes y crea una capa unificada de transacciones por encima.",
        "Yes, and you do not have to replace anything: Zonda connects existing systems and creates a unified transaction layer on top.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Cómo conecta Zonda autorización, facturación y liquidación?",
        "How does Zonda connect authorization, billing, and settlement?",
      ),
      answer: tr(
        locale,
        "Normaliza los eventos de cada sistema y los vincula a la misma transacción de salud, preservando sus tiempos y relaciones.",
        "It normalizes events from each system and links them to the same healthcare transaction, preserving their timing and relationships.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Se pueden personalizar las reglas de riesgo?",
        "Can the risk rules be customized?",
      ),
      answer: tr(
        locale,
        "Sí. Los controles pueden reflejar los contratos, políticas, flujos y prioridades de riesgo de cada organización.",
        "Yes. Controls can reflect each organization's contracts, policies, workflows, and risk priorities.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Cómo reduce el fraude sin sumar fricción administrativa?",
        "How does it reduce fraud without adding administrative friction?",
      ),
      answer: tr(
        locale,
        "Las transacciones de bajo riesgo siguen automáticamente. Los controles adicionales aparecen solo cuando las señales conectadas lo justifican.",
        "Low-risk transactions continue automatically. Extra controls appear only when the connected signals justify them.",
      ),
    },
  ];
}

export default async function FraudRiskPreventionPage() {
  const locale = await getLocale();
  const description = pageDescription(locale);
  const learningLoop = getLearningLoop(locale);

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        title={tr(
          locale,
          "Detectá el fraude antes de que se convierta en pérdida",
          "Detect fraud before it becomes a loss",
        )}
        copy={description}
        primary={{
          label: tr(locale, "Hablá con nuestro equipo", "Talk to our team"),
          href: "/contact",
        }}
        mediaClassName="overflow-visible"
        contentClassName="lg:pt-32 lg:pb-20"
        media={
          <div className="relative w-full px-4 pb-6 lg:h-full lg:px-0 lg:pb-0">
            <Image
              src="/assets/solutions/fraud/hero.png"
              alt={tr(
                locale,
                "Hipócrates con linterna y gorra de detective junto a la alerta Anomalía Detectada",
                "Hippocrates with a flashlight and a detective cap next to the Anomaly Detected alert",
              )}
              width={1369}
              height={1009}
              priority
              sizes="(min-width: 1024px) 820px, 90vw"
              className="absolute bottom-0 left-1/2 h-auto w-full max-w-none -translate-x-1/2 sm:w-[620px] lg:left-auto lg:w-[min(800px,calc(50vw+1rem))] lg:translate-x-0 lg:right-[calc(min(0px,(80rem-100vw)/2)+1rem)] max-lg:static max-lg:inset-auto max-lg:mx-auto max-lg:block max-lg:h-auto max-lg:w-full max-lg:max-w-full max-lg:translate-none max-lg:object-contain"
            />
          </div>
        }
      />

      <BenefitStories
        title={tr(
          locale,
          "El fraude en salud rara vez aparece en un único dato.",
          "Healthcare fraud rarely shows up in a single data point.",
        )}
        copy={tr(
          locale,
          "Una prestación puede parecer válida, la visita estar registrada y la autorización existir. El riesgo aparece cuando esos eventos se conectan.",
          "A service can look valid, the visit can be recorded, and the authorization can exist. The risk appears when those events are connected.",
        )}
        items={getBenefits(locale)}
      />

      <SplitFeature
        id="como-funciona"
        title={tr(
          locale,
          "Conectá cada paso de la transacción de salud",
          "Connect every step of the healthcare transaction",
        )}
        copy={tr(
          locale,
          "El fraude y el riesgo operativo suelen aparecer en los huecos entre sistemas. Zonda crea una sola vista de qué se autorizó, qué ocurrió y qué se pagó finalmente. Cuando esos eventos no coinciden, la inconsistencia se convierte en una señal de riesgo.",
          "Fraud and operational risk usually appear in the gaps between systems. Zonda creates one view of what was authorized, what happened, and what was ultimately paid. When those events do not match, the inconsistency becomes a risk signal.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/fraud/feature-1.png"
            alt={tr(
              locale,
              "Línea de tiempo de una visita desde procedimiento iniciado hasta datos cargados y ubicación validada",
              "Timeline of a visit from procedure started through data entered and location validated",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Una transacción, un recorrido",
                "One transaction, one path",
              ),
              copy: tr(
                locale,
                "Autorización, prestación, evidencia clínica, facturación y liquidación vinculadas a la misma transacción.",
                "Authorization, service, clinical evidence, billing, and settlement linked to the same transaction.",
              ),
            },
            {
              title: tr(locale, "El contexto se conserva", "Context is preserved"),
              copy: tr(
                locale,
                "Cada evento mantiene su origen, momento y relación con pacientes, profesionales y financiadores.",
                "Each event keeps its origin, time, and relationship to patients, professionals, and payers.",
              ),
            },
            {
              title: tr(locale, "La evidencia no se pierde", "Evidence is not lost"),
              copy: tr(
                locale,
                "Podés recorrer una alerta hasta los hechos que la explican, sin reconciliar sistemas a mano.",
                "You can follow an alert back to the facts that explain it, without reconciling systems by hand.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <CapabilityGrid
        title={tr(
          locale,
          "Detectá riesgo en cada etapa de la transacción",
          "Detect risk at every stage of the transaction",
        )}
        copy={tr(
          locale,
          "Zonda analiza múltiples señales en conjunto para entender el contexto detrás de cada transacción, desde la autorización hasta la liquidación.",
          "Zonda analyzes multiple signals together to understand the context behind each transaction, from authorization through settlement.",
        )}
        columns={3}
        items={getIntegrityChecks(locale)}
      />

      <SplitFeature
        title={tr(
          locale,
          "Convertí señales en riesgo accionable",
          "Turn signals into actionable risk",
        )}
        copy={tr(
          locale,
          "Una anomalía aislada no significa necesariamente fraude. Una pequeña diferencia de ubicación puede representar poco riesgo; combinada con una prestación no autorizada, actividad superpuesta y evidencia clínica inconsistente, el escenario es otro. Zonda combina las señales en una evaluación explicable y ayuda a definir qué hacer a continuación.",
          "An isolated anomaly does not necessarily mean fraud. A small location difference may represent little risk; combined with an unauthorized service, overlapping activity, and inconsistent clinical evidence, the picture is different. Zonda combines the signals into an explainable assessment and helps define what to do next.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/fraud/feature-3.png"
            alt={tr(
              locale,
              "Score de riesgo 32 de un médico clínico con ubicación no reconocida, matrícula no verificada y actividad alta, con mayor riesgo de fraude que el 89% de los clínicos",
              "Risk score 32 for a general practitioner with an unrecognized location, an unverified license, and high activity, with a higher fraud risk than 89% of clinicians",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Riesgo bajo", "Low risk"),
              copy: tr(
                locale,
                "La transacción continúa sin generar fricción innecesaria.",
                "The transaction continues without creating unnecessary friction.",
              ),
            },
            {
              title: tr(locale, "Riesgo medio", "Medium risk"),
              copy: tr(
                locale,
                "Se solicita validación o evidencia adicional.",
                "Validation or additional evidence is requested.",
              ),
            },
            {
              title: tr(locale, "Riesgo alto", "High risk"),
              copy: tr(
                locale,
                "La transacción se prioriza para investigación antes del pago o la liquidación.",
                "The transaction is prioritized for investigation before payment or settlement.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Enfocá a los equipos en las transacciones que importan",
          "Focus teams on the transactions that matter",
        )}
        copy={tr(
          locale,
          "Las organizaciones de salud procesan miles o millones de transacciones, y auditarlas una por una no escala. Zonda analiza la actividad de forma continua y prioriza los casos de mayor riesgo para que la auditoría concentre su tiempo donde genera más impacto.",
          "Healthcare organizations process thousands or millions of transactions, and auditing them one by one does not scale. Zonda analyzes activity continuously and prioritizes the highest-risk cases so audit spends its time where it has the most impact.",
        )}
        mediaSide="left"
        media={
          <FeatureShot
            src="/assets/solutions/fraud/feature-2.png"
            alt={tr(
              locale,
              "Panel de salud que monitorea tratamientos y actividad clínica por estado del paciente",
              "Health panel monitoring treatments and clinical activity by patient status",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "En lugar de preguntarse “¿qué deberíamos auditar?”",
                "Instead of asking “what should we audit?”",
              ),
              copy: tr(
                locale,
                "Los equipos parten de “¿por qué esta transacción presenta riesgo y qué deberíamos hacer?”.",
                "Teams start from “why does this transaction present risk, and what should we do?”.",
              ),
            },
            {
              title: tr(locale, "Entendé cada puntaje", "Understand each score"),
              copy: tr(
                locale,
                "Cada evaluación muestra los factores que elevaron o redujeron el nivel de riesgo.",
                "Each assessment shows the factors that raised or lowered the risk level.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <section className="px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="relative isolate flex min-h-[640px] flex-col overflow-hidden rounded-[1.75rem] px-6 pt-14 text-center sm:px-12 sm:pt-16 lg:min-h-[760px] lg:px-16 lg:pt-20">
            <Image
              src="/assets/bg/hero-common-bg.png"
              alt=""
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="pointer-events-none -z-10 object-cover"
            />
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-5xl">
              {tr(
                locale,
                "Investigá con todo el contexto",
                "Investigate with the full context",
              )}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-foreground/75 sm:text-lg">
              {tr(
                locale,
                "Cada transacción marcada se rastrea hasta las señales que generaron la alerta: autorización, prestación programada, evidencia de ejecución, registro clínico, facturación y liquidación, junto con el paciente, el profesional, horario, ubicación, montos, historial e investigaciones anteriores. Sin reconstruir el caso a mano desde sistemas desconectados.",
                "Each flagged transaction is traced to the signals that generated the alert: authorization, scheduled service, evidence of delivery, clinical record, billing, and settlement, along with the patient, the professional, time, location, amounts, history, and prior investigations. Without reconstructing the case by hand from disconnected systems.",
              )}
            </p>
            <div className="mx-auto mt-auto w-full max-w-4xl pt-10 sm:pt-14">
              <Image
                src="/assets/solutions/fraud/transaction-context.png"
                alt={tr(
                  locale,
                  "Análisis de riesgo de una transacción de alto riesgo con puntaje 87, señales de riesgo conectadas y línea de tiempo de la transacción",
                  "Risk analysis of a high-risk transaction with a score of 87, connected risk signals, and the transaction timeline",
                )}
                width={1278}
                height={823}
                sizes="(min-width: 1280px) 896px, 100vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <ChecklistSection
        title={tr(
          locale,
          "Detectá patrones, no solamente anomalías individuales",
          "Detect patterns, not only individual anomalies",
        )}
        copy={tr(
          locale,
          "El fraude no siempre es visible en una transacción aislada. Al conectar la actividad de toda la red, Zonda identifica relaciones que los sistemas aislados no pueden ver.",
          "Fraud is not always visible in an isolated transaction. By connecting activity across the network, Zonda identifies relationships that isolated systems cannot see.",
        )}
        items={getNetworkPatterns(locale)}
      />

      <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <SectionIntro
            title={tr(
              locale,
              "Convertí cada investigación en un mejor control",
              "Turn every investigation into a better control",
            )}
            copy={tr(
              locale,
              "Cada investigación genera información nueva. Con el tiempo, la auditoría pasa de controles estáticos a un modelo de riesgo que evoluciona continuamente.",
              "Every investigation produces new information. Over time, audit moves from static controls to a risk model that keeps evolving.",
            )}
            className="max-w-xl"
          />
          <ol className="border-l border-border/80">
            {learningLoop.map((item, index) => (
              <li
                key={item.step}
                className={
                  index === learningLoop.length - 1
                    ? "relative pt-8 pl-8"
                    : index === 0
                      ? "relative pb-8 pl-8"
                      : "relative py-8 pl-8"
                }
              >
                <span
                  className={`absolute -left-[0.45rem] flex size-4 items-center justify-center rounded-full bg-secondary ring-4 ring-background ${index === 0 ? "top-0" : "top-8"}`}
                />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                  {item.step}
                </p>
                <p className="mt-2 text-base leading-7 text-foreground/80">
                  {item.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqList items={getFaqItems(locale)} />

      <CtaBanner
        title={tr(
          locale,
          "De la auditoría retrospectiva a la prevención continua",
          "From retrospective audit to continuous prevention",
        )}
        subtitle={tr(
          locale,
          "Conectá los datos. Detectá las señales. Entendé el riesgo. Investigá las excepciones. Prevení la pérdida.",
          "Connect the data. Detect the signals. Understand the risk. Investigate the exceptions. Prevent the loss.",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
