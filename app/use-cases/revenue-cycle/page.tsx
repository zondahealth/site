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
  return tr(locale, "Ciclo de ingresos en salud", "Healthcare revenue cycle");
}

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Cuando la información clínica, operativa y financiera permanece conectada, cobrar deja de depender de perseguir datos entre sistemas.",
    "When clinical, operational, and financial information stays connected, collecting payment no longer depends on chasing data across systems.",
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = pageTitle(locale);
  const description = pageDescription(locale);

  return {
    title,
    description,
    alternates: { canonical: "/use-cases/revenue-cycle" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/use-cases/revenue-cycle",
      locale: locale === "en" ? "en_US" : "es_AR",
      images: [shareImage],
    },
  };
}

function getBenefits(locale: Locale) {
  return [
    {
      title: tr(
        locale,
        "Menos sorpresas cuando ya es tarde",
        "Fewer surprises when it is already too late",
      ),
      copy: tr(
        locale,
        "Las señales que merecen atención se hacen visibles mientras todavía es posible resolverlas con contexto.",
        "The signals that deserve attention become visible while you can still resolve them with context.",
      ),
      media: (
        <Image
          src="/assets/solutions/payments/benefit-1.png"
          alt={tr(
            locale,
            "Profesional conectado a documentación, medicación y prácticas, con señales que no pasan la validación",
            "Professional connected to documentation, medication, and practices, with signals that fail validation",
          )}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      ),
    },
    {
      title: tr(
        locale,
        "Una operación que no pide volver a cargar lo mismo",
        "An operation that does not ask you to enter the same thing again",
      ),
      copy: tr(
        locale,
        "Los datos generados en la atención, la agenda y las coberturas siguen su recorrido sin trasladarlos entre sistemas.",
        "Data created in the visit, the schedule, and coverage continues on its path without being moved between systems.",
      ),
      media: (
        <Image
          src="/assets/solutions/payments/benefit-2.png"
          alt={tr(
            locale,
            "Movimientos de ingreso y egreso actualizados automáticamente en los últimos minutos",
            "Revenue and expense movements updated automatically in the last few minutes",
          )}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      ),
    },
    {
      title: tr(locale, "Claridad sobre cada importe", "Clarity on every amount"),
      copy: tr(
        locale,
        "Detrás de cada monto queda visible una prestación, una decisión, una respuesta y un destino.",
        "Behind every amount you can see a service, a decision, a response, and a destination.",
      ),
      media: (
        <Image
          src="/assets/solutions/payments/benefit-3.png"
          alt={tr(
            locale,
            "Sesión liquidada de Juan Dumas por $12.003, con el número de cuenta confirmado",
            "Settled session for Juan Dumas for $12.003, with the account number confirmed",
          )}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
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
        "¿Qué es el ciclo de ingresos en salud?",
        "What is the healthcare revenue cycle?",
      ),
      answer: tr(
        locale,
        "Es el recorrido de una prestación desde la atención hasta la facturación, el cobro y la liquidación. Zonda conecta cada etapa en un único flujo.",
        "It is the path of a service from the visit through billing, collection, and settlement. Zonda connects each stage in a single flow.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Cómo evita Zonda los débitos?",
        "How does Zonda prevent denials?",
      ),
      answer: tr(
        locale,
        "Aplica las reglas de cada financiador —nomenclador, cobertura, autorización, documentación, frecuencia y presentación— antes de facturar.",
        "It applies each payer's rules — fee schedule, coverage, authorization, documentation, frequency, and submission — before billing.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Reemplaza al sistema de facturación o al ERP?",
        "Does it replace the billing system or the ERP?",
      ),
      answer: tr(
        locale,
        "No. Zonda conecta la atención con los sistemas existentes y mantiene la trazabilidad de cada transacción a lo largo del ciclo.",
        "No. Zonda connects the visit with existing systems and keeps each transaction traceable throughout the cycle.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Puede trabajar con múltiples financiadores?",
        "Can it work with multiple payers?",
      ),
      answer: tr(
        locale,
        "Sí. Cada financiador puede tener reglas, sistemas y formas de presentación distintas. Zonda absorbe esa complejidad en un flujo común.",
        "Yes. Each payer can have different rules, systems, and ways of submitting. Zonda absorbs that complexity in one shared flow.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué pasa cuando una prestación no está lista?",
        "What happens when a service is not ready?",
      ),
      answer: tr(
        locale,
        "Queda como excepción. El equipo interviene solo en lo que falta —autorización, documentación o inconsistencia— mientras el resto avanza.",
        "It stays as an exception. The team steps in only for what is missing — authorization, documentation, or an inconsistency — while the rest moves forward.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué visibilidad da sobre la plata?",
        "What visibility does it give you over the money?",
      ),
      answer: tr(
        locale,
        "Podés ver cuánto se realizó, cuánto se facturó, cuánto se aprobó, dónde hay débitos, cuánto falta cobrar y qué corresponde liquidar.",
        "You can see how much was delivered, how much was billed, how much was approved, where the denials are, how much is still to collect, and what should be settled.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Incluye la liquidación a profesionales?",
        "Does it include settlement to professionals?",
      ),
      answer: tr(
        locale,
        "Sí. El mismo dato que origina la facturación puede usarse para determinar qué corresponde liquidar a cada profesional.",
        "Yes. The same data that starts billing can be used to determine what should be settled to each professional.",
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

export default async function RevenueCyclePage() {
  const locale = await getLocale();
  const description = pageDescription(locale);

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        title={tr(
          locale,
          "Cada atención, encaminada hasta su resultado",
          "Every visit, carried through to its result",
        )}
        copy={description}
        primary={{
          label: tr(locale, "Hablá con nuestro equipo", "Talk to our team"),
          href: "/contact",
        }}
        media={
          <div className="flex h-auto w-full items-center justify-center px-4 pt-2 pb-6 lg:h-full lg:px-6 lg:pt-20">
            <Image
              src="/assets/solutions/payments/hero.png"
              alt={tr(
                locale,
                "Sesión liquidada con ubicación, profesional y pago automático cuando la ubicación de la póliza coincide con la de la visita",
                "Settled session with location, professional, and automatic payment when the policy location matches the visit location",
              )}
              width={1071}
              height={1342}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-auto max-h-[min(560px,100%)] max-w-full object-contain"
            />
          </div>
        }
      />

      <BenefitStories
        title={tr(
          locale,
          "Una atención que llega preparada al siguiente paso",
          "A visit that arrives ready for the next step",
        )}
        copy={tr(
          locale,
          "La visita no termina al cerrar la agenda. Su contexto —quién atendió, dónde, bajo qué cobertura y con qué respaldo— sigue disponible para que el resto del proceso pueda avanzar sin reconstruirlo.",
          "The visit does not end when the schedule closes. Its context — who delivered care, where, under which coverage, and with what support — stays available so the rest of the process can move forward without reconstructing it.",
        )}
        items={getBenefits(locale)}
      />

      <SplitFeature
        id="como-funciona"
        title={tr(
          locale,
          "La información conserva su contexto",
          "Information keeps its context",
        )}
        copy={tr(
          locale,
          "Cada prestación se vuelve parte de un registro vivo: paciente, profesional, financiador, práctica y evidencia permanecen relacionados durante todo el recorrido. Así, lo financiero puede entender lo asistencial sin pedir explicaciones de nuevo.",
          "Each service becomes part of a living record: patient, professional, payer, practice, and evidence stay related throughout the path. Finance can understand the care without asking for the story again.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/payments/feature-1.png"
            alt={tr(
              locale,
              "Profesional en el centro de un flujo conectado con documentación, medicación, institución, agenda, prácticas y mensajes",
              "Professional at the center of a connected flow with documentation, medication, institution, schedule, practices, and messages",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Una prestación con identidad",
                "A service with an identity",
              ),
              copy: tr(
                locale,
                "Paciente, profesional, práctica, cobertura y documentación vinculados desde el momento de atención.",
                "Patient, professional, practice, coverage, and documentation linked from the moment of care.",
              ),
            },
            {
              title: tr(locale, "El recorrido no se corta", "The path does not break"),
              copy: tr(
                locale,
                "La información sigue disponible para coordinación, auditoría, facturación y liquidación.",
                "The information stays available for coordination, audit, billing, and settlement.",
              ),
            },
            {
              title: tr(
                locale,
                "El contexto acompaña la decisión",
                "Context travels with the decision",
              ),
              copy: tr(
                locale,
                "Cada equipo puede entender qué pasó sin reconstruir la historia entre planillas y mensajes.",
                "Each team can understand what happened without reconstructing the story across spreadsheets and messages.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "La confianza se construye antes",
          "Trust is built earlier",
        )}
        copy={tr(
          locale,
          "Las reglas de cada financiador forman parte de la operación, no de una checklist paralela. Cuando algo necesita revisión, aparece con el motivo y el contexto para resolverlo antes de que se convierta en una diferencia posterior.",
          "Each payer's rules are part of the operation, not a parallel checklist. When something needs review, it shows up with the reason and the context to resolve it before it becomes a later discrepancy.",
        )}
        mediaSide="left"
        media={
          <FeatureShot
            src="/assets/solutions/payments/feature-2.png"
            alt={tr(
              locale,
              "Póliza de Médica Salud con cobertura verificada, autorización aprobada y servicio autorizado",
              "Médica Salud policy with coverage verified, authorization approved, and service authorized",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Cobertura y autorización visibles",
                "Coverage and authorization in view",
              ),
              copy: tr(
                locale,
                "La prestación se contrasta con las condiciones que aplican a esa persona y ese financiador.",
                "The service is checked against the conditions that apply to that person and that payer.",
              ),
            },
            {
              title: tr(locale, "Reglas dentro del flujo", "Rules inside the flow"),
              copy: tr(
                locale,
                "Nomenclador, documentación, frecuencia y presentación se aplican sin trasladarlas a una planilla aparte.",
                "Fee schedule, documentation, frequency, and submission are applied without moving them to a separate spreadsheet.",
              ),
            },
            {
              title: tr(
                locale,
                "Lo habitual avanza; lo excepcional encuentra contexto",
                "The routine moves forward; the exception finds context",
              ),
              copy: tr(
                locale,
                "La operación no debería detenerse por cada excepción. Zonda deja que el flujo continúe donde hay certeza y concentra la intervención humana donde realmente aporta valor.",
                "The operation should not stop for every exception. Zonda lets the flow continue where there is certainty and focuses human intervention where it actually adds value.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "El ingreso sigue siendo entendible después de facturar",
          "Revenue stays understandable after billing",
        )}
        copy={tr(
          locale,
          "Presentar no cierra la historia. Zonda mantiene visible qué ocurrió con cada prestación y permite entender el recorrido completo hasta su resolución y liquidación.",
          "Submitting does not close the story. Zonda keeps visible what happened with each service and lets you understand the full path through resolution and settlement.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/payments/feature-3.png"
            alt={tr(
              locale,
              "Panel de Médica Salud con ingresos, egresos y categorías como reembolsos, nómina y facturas",
              "Médica Salud panel with revenue, expenses, and categories such as reimbursements, payroll, and invoices",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Seguimiento de punta a punta",
                "End-to-end follow-up",
              ),
              copy: tr(
                locale,
                "Realización, facturación, presentación, respuesta, débito, cobro y liquidación en el mismo recorrido.",
                "Delivery, billing, submission, response, denial, collection, and settlement on the same path.",
              ),
            },
            {
              title: tr(locale, "Respuestas con contexto", "Responses with context"),
              copy: tr(
                locale,
                "Cada devolución o diferencia conserva el vínculo con la prestación que la originó.",
                "Each return or difference keeps its link to the service that originated it.",
              ),
            },
            {
              title: tr(
                locale,
                "Liquidaciones entendibles",
                "Settlements you can understand",
              ),
              copy: tr(
                locale,
                "La información que explica un ingreso también permite determinar qué corresponde liquidar.",
                "The information that explains revenue also lets you determine what should be settled.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <section className="px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="relative isolate flex min-h-[640px] flex-col overflow-hidden rounded-[1.75rem] bg-[#1f8fd6] px-6 pt-14 text-center sm:px-12 sm:pt-16 lg:min-h-[760px] lg:px-16 lg:pt-20">
            <Image
              src="/assets/bg/bg-clouds-default.png"
              alt=""
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="pointer-events-none -z-10 object-cover"
            />
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-5xl">
              {tr(
                locale,
                "Las reglas de tu operación, centralizadas en un solo lugar.",
                "Your operation's rules, centralized in one place.",
              )}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-foreground/75 sm:text-lg">
              {tr(
                locale,
                "Cada organización puede definir convenios, reglas de facturación y criterios de liquidación para sus prestadores. Zonda los mantiene conectados a la operación para que cada prestación se procese según las condiciones que le corresponden.",
                "Each organization can define agreements, billing rules, and settlement criteria for its providers. Zonda keeps them connected to the operation so each service is processed under the conditions that apply to it.",
              )}
            </p>
            <div className="mx-auto mt-auto w-full max-w-7xl pt-10 sm:pt-14">
              <Image
                src="/assets/solutions/payments/policy-config.png"
                alt={tr(
                  locale,
                  "Configuración de una póliza de cobro: si el profesional es kinesiólogo, atiende en hospital, la prestación es rehabilitación y la cobertura es PAMI, el precio por sesión es $18.500",
                  "Collection policy configuration: if the professional is a physical therapist, sees patients in a hospital, the service is rehabilitation, and the coverage is PAMI, the price per session is $18.500",
                )}
                width={1672}
                height={815}
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <Testimonial
            compact
            quote={tr(
              locale,
              "Las validaciones que antes eran manuales ahora se ejecutan automáticamente, reduciendo errores, débitos y tiempos de cobro.”",
              "Validations that used to be manual now run automatically, reducing errors, denials, and collection times.”",
            )}
            name="Interdom"
            role={
              <InlineLink href="/customer-stories/interdom">
                {tr(locale, "caso publicado", "published case")}
              </InlineLink>
            }
          />
        </div>
      </section>

      <FaqList items={getFaqItems(locale)} />

      <CtaBanner
        title={tr(
          locale,
          "Cada atención puede llegar más lejos",
          "Every visit can go further",
        )}
        subtitle={tr(
          locale,
          "Conectá atención, validación, facturación, cobro y liquidación en un recorrido que conserva el contexto de principio a fin.",
          "Connect care, validation, billing, collection, and settlement on a path that keeps context from start to finish.",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
