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
  const title = tr(
    locale,
    "Financiadores (obras sociales, prepagas y aseguradoras)",
    "Payers (health plans, prepaid health plans, and insurers)",
  );
  const description = tr(
    locale,
    "Una capa común para conocer a los afiliados, conectar a la red de prestadores y seguir cada práctica con contexto clínico, operativo y financiero.",
    "A shared layer to know your members, connect the provider network, and follow each procedure with clinical, operational, and financial context.",
  );

  return {
    title,
    description,
    alternates: { canonical: "/industries/payers" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/industries/payers",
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
        "Una población que se puede conocer",
        "A population you can understand",
      ),
      copy: tr(
        locale,
        "Perfiles, antecedentes, coberturas y actividad reunidos para entender a cada afiliado más allá de una transacción.",
        "Profiles, history, coverage, and activity brought together to understand each member beyond a transaction.",
      ),
      href: "/use-cases/population-segmentation",
      cta: tr(locale, "Ver segmentación", "See segmentation"),
      media: (
        <Image
          src="/assets/industries/payers/benefit-1.png"
          alt={tr(
            locale,
            "Perfil de afiliado con cobertura, antecedentes, prácticas y señales de riesgo.",
            "Member profile with coverage, history, procedures, and risk signals.",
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
        "Una red de prestadores con contexto",
        "A provider network with context",
      ),
      copy: tr(
        locale,
        "Hospitales, clínicas y médicos particulares conectados a credenciales, prácticas y desempeño.",
        "Hospitals, clinics, and independent physicians connected to credentials, procedures, and performance.",
      ),
      href: "/use-cases/identity",
      cta: tr(locale, "Ver identidad", "See identity"),
      media: (
        <Image
          src="/assets/industries/payers/benefit-2.png"
          alt={tr(
            locale,
            "Red de hospitales y profesionales conectados a credenciales y actividad.",
            "Network of hospitals and professionals connected to credentials and activity.",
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
        "Cada práctica, visible de punta a punta",
        "Every procedure, visible end to end",
      ),
      copy: tr(
        locale,
        "Autorización, atención, documentación, facturación y pago vinculados para decidir antes y no después.",
        "Authorization, care, documentation, billing, and payment linked so you decide before, not after.",
      ),
      href: "/use-cases/fraud-risk-prevention",
      cta: tr(locale, "Ver fraude", "See fraud"),
      media: (
        <Image
          src="/assets/industries/payers/benefit-3.png"
          alt={tr(
            locale,
            "Práctica de salud trazable desde autorización hasta facturación y pago.",
            "Health procedure traceable from authorization through billing and payment.",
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
        "Pedí y recibí información con el contexto del afiliado",
        "Request and receive information with the member's context",
      ),
      copy: tr(
        locale,
        "La relación con el paciente no tiene por qué empezar de cero en cada atención. Zonda permite reunir y compartir información relevante entre los sistemas y organizaciones que participan en su cuidado.",
        "The relationship with the patient does not have to start from zero at every visit. Zonda lets you gather and share relevant information across the systems and organizations involved in their care.",
      ),
      details: [
        [
          tr(locale, "Perfil longitudinal", "Longitudinal profile"),
          tr(
            locale,
            "Historial clínico, coberturas, prácticas y eventos relevantes reunidos alrededor de cada afiliado.",
            "Clinical history, coverage, procedures, and relevant events gathered around each member.",
          ),
        ],
        [
          tr(
            locale,
            "Información entre organizaciones",
            "Information across organizations",
          ),
          tr(
            locale,
            "Intercambio de datos e historial clínico cuando intervienen prestadores u otros financiadores.",
            "Exchange of data and clinical history when providers or other payers are involved.",
          ),
        ],
        [
          tr(locale, "Acceso con propósito", "Access with a purpose"),
          tr(
            locale,
            "Permisos y trazabilidad para saber qué información se consultó, compartió o actualizó.",
            "Permissions and traceability so you know what information was viewed, shared, or updated.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Perfil longitudinal de un afiliado con historial, cobertura y datos compartidos entre organizaciones.",
        "Longitudinal member profile with history, coverage, and data shared across organizations.",
      ),
    },
    {
      title: tr(
        locale,
        "La red de prestadores deja de ser una caja negra",
        "The provider network stops being a black box",
      ),
      copy: tr(
        locale,
        "Desde hospitales hasta profesionales particulares, cada integrante de la red puede conectarse a las reglas, la información y los procesos que necesita el financiador.",
        "From hospitals to independent professionals, every member of the network can connect to the rules, information, and processes the payer needs.",
      ),
      details: [
        [
          tr(
            locale,
            "Una red que refleja la realidad",
            "A network that reflects reality",
          ),
          tr(
            locale,
            "Hospitales, clínicas, servicios y profesionales vinculados a sus credenciales, especialidades y relaciones.",
            "Hospitals, clinics, departments, and professionals linked to their credentials, specialties, and relationships.",
          ),
        ],
        [
          tr(
            locale,
            "Reglas en el punto de atención",
            "Rules at the point of care",
          ),
          tr(
            locale,
            "Cobertura, autorizaciones y condiciones disponibles cuando se registra una práctica.",
            "Coverage, authorizations, and conditions available when a procedure is recorded.",
          ),
        ],
        [
          tr(
            locale,
            "Desempeño que se puede entender",
            "Performance you can understand",
          ),
          tr(
            locale,
            "Actividad, prácticas y respuestas visibles por prestador, región, plan o especialidad.",
            "Activity, procedures, and responses visible by provider, region, plan, or specialty.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Red de prestadores con hospitales, clínicas y médicos conectados a reglas, credenciales y actividad.",
        "Provider network with hospitals, clinics, and physicians connected to rules, credentials, and activity.",
      ),
    },
    {
      title: tr(
        locale,
        "Cada práctica conserva la evidencia que la explica",
        "Every procedure keeps the evidence that explains it",
      ),
      copy: tr(
        locale,
        "Cuando todos los eventos permanecen vinculados, el financiador puede validar, auditar y resolver excepciones con información concreta, no con reconstrucciones manuales.",
        "When every event stays linked, the payer can validate, audit, and resolve exceptions with concrete information, not manual reconstructions.",
      ),
      details: [
        [
          tr(
            locale,
            "Validación antes de avanzar",
            "Validation before moving forward",
          ),
          tr(
            locale,
            "Autorización, cobertura, documentación y condiciones de la práctica dentro del mismo flujo.",
            "Authorization, coverage, documentation, and procedure conditions inside the same flow.",
          ),
        ],
        [
          tr(locale, "Riesgo investigable", "Risk you can investigate"),
          tr(
            locale,
            "Inconsistencias y señales de fraude con la evidencia y los eventos que las explican.",
            "Inconsistencies and fraud signals with the evidence and events that explain them.",
          ),
        ],
        [
          tr(locale, "Del servicio al pago", "From the service to payment"),
          tr(
            locale,
            "La práctica se puede seguir desde la atención hasta la respuesta, el débito, el cobro y la liquidación.",
            "The procedure can be followed from care through the response, the denial, collection, and settlement.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Práctica de salud con autorización, evidencia clínica, factura, respuesta y pago conectados.",
        "Health procedure with authorization, clinical evidence, invoice, response, and payment connected.",
      ),
    },
    {
      title: tr(
        locale,
        "Las decisiones se apoyan en señales concretas",
        "Decisions rest on concrete signals",
      ),
      copy: tr(
        locale,
        "La información de afiliados, prestadores y prácticas se vuelve útil cuando permite detectar riesgos, priorizar programas y actuar antes de que el costo o el problema crezcan.",
        "Information about members, providers, and procedures becomes useful when it lets you detect risk, prioritize programs, and act before the cost or the problem grows.",
      ),
      details: [
        [
          tr(locale, "Alertas con contexto", "Alerts with context"),
          tr(
            locale,
            "Desvíos de consumo, actividad o atención que muestran dónde actuar y por qué.",
            "Deviations in utilization, activity, or care that show where to act and why.",
          ),
        ],
        [
          tr(locale, "Segmentación para prevenir", "Segmentation to prevent"),
          tr(
            locale,
            "Cohortes por condición, riesgo, territorio o cobertura para diseñar intervenciones concretas.",
            "Cohorts by condition, risk, territory, or coverage to design concrete interventions.",
          ),
        ],
        [
          tr(locale, "Analítica trazable", "Traceable analytics"),
          tr(
            locale,
            "Cada indicador puede recorrerse hasta las transacciones, eventos y fuentes que lo componen.",
            "Every indicator can be traced to the transactions, events, and sources that make it up.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Tablero de financiador con alertas, segmentación de afiliados y análisis por prestador, región y plan.",
        "Payer dashboard with alerts, member segmentation, and analysis by provider, region, and plan.",
      ),
    },
  ];
}

function faqItems(locale: Locale) {
  return [
    {
      question: tr(
        locale,
        "¿Los prestadores tienen que usar Zonda?",
        "Do providers have to use Zonda?",
      ),
      answer: tr(
        locale,
        "No necesariamente. La información puede llegar mediante integraciones; quienes usan la plataforma pueden además operar sobre reglas y procesos compartidos.",
        "Not necessarily. Information can arrive through integrations; those who use the platform can also work on shared rules and processes.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Puede conectarse con otros financiadores?",
        "Can it connect with other payers?",
      ),
      answer: tr(
        locale,
        "Zonda permite integrar e intercambiar información entre las organizaciones que participan en la atención, conservando el contexto y la trazabilidad de cada dato.",
        "Zonda lets you integrate and exchange information across the organizations involved in care, keeping the context and traceability of each data point.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Cómo ayuda a la toma de decisiones?",
        "How does it help with decision-making?",
      ),
      answer: tr(
        locale,
        "Conecta perfiles, prácticas, prestadores y resultados en una misma capa para habilitar alertas, segmentación y analítica trazable.",
        "It connects profiles, procedures, providers, and outcomes in one layer to enable alerts, segmentation, and traceable analytics.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Reemplaza los sistemas actuales?",
        "Does it replace current systems?",
      ),
      answer: tr(
        locale,
        "No. Complementa los sistemas de autorizaciones, gestión y pagos existentes para conectar datos y procesos que hoy están dispersos.",
        "No. It complements existing authorization, management, and payment systems to connect data and processes that are scattered today.",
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

export default async function PayersPage() {
  const locale = await getLocale();
  const description = tr(
    locale,
    "Una capa común para conocer a los afiliados, conectar a la red de prestadores y seguir cada práctica con contexto clínico, operativo y financiero.",
    "A shared layer to know your members, connect the provider network, and follow each procedure with clinical, operational, and financial context.",
  );

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(
          locale,
          "Financiadores (obras sociales, prepagas y aseguradoras)",
          "Payers (health plans, prepaid health plans, and insurers)",
        )}
        title={tr(
          locale,
          "Conocé la atención que reciben tus afiliados, de punta a punta",
          "See the care your members receive, end to end",
        )}
        copy={description}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        mediaClassName="overflow-visible"
        media={
          <div className="relative w-full px-4 pb-6 lg:h-full lg:px-0 lg:pb-0">
            <Image
              src="/assets/industries/payers/hero.png"
              alt={tr(
                locale,
                "Grupo de médicos y organizaciones de salud conectados",
                "A group of physicians and connected health organizations",
              )}
              width={1427}
              height={1099}
              priority
              sizes="(min-width: 1024px) 720px, 90vw"
              className="absolute bottom-0 left-1/2 h-auto w-[min(100%,560px)] max-w-none -translate-x-1/2 object-contain sm:w-[640px] lg:left-[-2.25rem] lg:w-[720px] lg:translate-x-0 max-lg:static max-lg:inset-auto max-lg:mx-auto max-lg:block max-lg:h-auto max-lg:w-full max-lg:max-w-full max-lg:translate-none max-lg:object-contain"
            />
          </div>
        }
      />
      <BenefitStories
        title={tr(
          locale,
          "Una red conectada permite tomar mejores decisiones.",
          "A connected network lets you make better decisions.",
        )}
        copy={tr(
          locale,
          "Zonda une afiliados, prestadores, prácticas y resultados para que el financiador pueda gestionar la atención, no sólo revisar pagos.",
          "Zonda brings together members, providers, procedures, and outcomes so the payer can manage care, not only review payments.",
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
              src={`/assets/industries/payers/feature-${index + 1}.png`}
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
          "Cada práctica, con el contexto para decidir.",
          "Every procedure, with the context to decide.",
        )}
        subtitle={tr(
          locale,
          "Riesgo, población, analítica e identidad sobre afiliados y prestadores.",
          "Risk, population, analytics, and identity across members and providers.",
        )}
        keys={[
          "fraud-risk-prevention",
          "population-segmentation",
          "analytics",
          "identity",
        ]}
      />
      <CtaBanner
        title={tr(
          locale,
          "Convertí la información de tu red en capacidad de decisión",
          "Turn your network's information into the ability to decide",
        )}
        subtitle={tr(
          locale,
          "Afiliados, prestadores, prácticas y alertas sobre una misma base trazable.",
          "Members, providers, procedures, and alerts on one traceable foundation.",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
