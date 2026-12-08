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
  const title = tr(locale, "Farmacias", "Pharmacies");
  const description = tr(
    locale,
    "Conectá identidad, cobertura, tratamientos y dispensas para que cada retiro tenga el contexto que necesita.",
    "Connect identity, coverage, treatments, and dispensings so every pickup has the context it needs.",
  );

  return {
    title,
    description,
    alternates: { canonical: "/industries/pharmacies" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/industries/pharmacies",
      locale: locale === "en" ? "en_US" : "es_AR",
      images: [shareImage],
    },
    robots: { index: false },
  };
}

const benefitImageSizes =
  "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

function benefits(locale: Locale) {
  return [
    {
      title: tr(locale, "Cada paciente, identificado", "Every patient, identified"),
      copy: tr(
        locale,
        "Una identidad y cobertura consistentes entre sucursales, profesionales y financiadores.",
        "A consistent identity and coverage across branches, professionals, and payers.",
      ),
      href: "/use-cases/identity",
      cta: tr(locale, "Ver identidad", "See identity"),
      media: (
        <Image
          src="/assets/industries/pharmacies/benefit-1.png"
          alt={tr(
            locale,
            "Paciente con identidad, cobertura e historial de dispensas unificados.",
            "Patient with unified identity, coverage, and dispensing history.",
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
        "Tratamientos con continuidad",
        "Treatments with continuity",
      ),
      copy: tr(
        locale,
        "El historial de tratamientos y dispensas permite detectar cuándo una persona necesita seguimiento.",
        "The history of treatments and dispensings shows when a person needs follow-up.",
      ),
      href: "/use-cases/automation",
      cta: tr(locale, "Ver automatización", "See automation"),
      media: (
        <Image
          src="/assets/industries/pharmacies/benefit-2.png"
          alt={tr(
            locale,
            "Tratamiento crónico con historial de dispensas y próximo seguimiento.",
            "Chronic treatment with dispensing history and the next follow-up.",
          )}
          fill
          className="object-cover"
          sizes={benefitImageSizes}
        />
      ),
    },
    {
      title: tr(locale, "Coberturas sin vueltas", "Coverage without the runaround"),
      copy: tr(
        locale,
        "La información del financiador acompaña el proceso antes de dispensar.",
        "Payer information stays with the process before you dispense.",
      ),
      href: "/use-cases/multi-payer-care",
      cta: tr(locale, "Ver atención multi-financiador", "See multi-payer care"),
      media: (
        <Image
          src="/assets/industries/pharmacies/benefit-3.png"
          alt={tr(
            locale,
            "Validación de cobertura y condiciones de dispensa en una farmacia.",
            "Coverage validation and dispensing conditions in a pharmacy.",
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
        "Cada retiro empieza con el contexto del paciente",
        "Every pickup starts with the patient's context",
      ),
      copy: tr(
        locale,
        "La farmacia puede reconocer a la persona, entender su cobertura y consultar su historial sin volver a pedir o reconstruir los mismos datos.",
        "The pharmacy can recognize the person, understand their coverage, and check their history without asking for or rebuilding the same data.",
      ),
      details: [
        [
          tr(
            locale,
            "Una identidad entre sucursales",
            "One identity across branches",
          ),
          tr(
            locale,
            "El mismo paciente conserva su información aunque se atienda en distintos puntos de la red.",
            "The same patient keeps their information even when they are served at different points in the network.",
          ),
        ],
        [
          tr(locale, "Cobertura visible", "Coverage in view"),
          tr(
            locale,
            "Plan y condiciones del financiador disponibles dentro del proceso de atención.",
            "The payer's plan and conditions available inside the care process.",
          ),
        ],
        [
          tr(locale, "Historial que acompaña", "History that stays with them"),
          tr(
            locale,
            "Tratamientos y dispensas anteriores disponibles para orientar la próxima atención.",
            "Prior treatments and dispensings available to guide the next interaction.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Perfil de paciente de farmacia con identidad, cobertura y dispensas anteriores.",
        "Pharmacy patient profile with identity, coverage, and prior dispensings.",
      ),
    },
    {
      title: tr(
        locale,
        "Los tratamientos no se pierden después de la primera dispensa",
        "Treatments are not lost after the first dispensing",
      ),
      copy: tr(
        locale,
        "Cuando el historial está conectado, el equipo puede identificar tratamientos que requieren continuidad y acompañar a cada paciente antes de que se interrumpa el cuidado.",
        "When the history is connected, the team can identify treatments that need continuity and support each patient before care is interrupted.",
      ),
      details: [
        [
          tr(locale, "Seguimiento de tratamientos", "Treatment follow-up"),
          tr(
            locale,
            "Una lectura de las dispensas y los tratamientos que necesitan una próxima acción.",
            "A view of the dispensings and treatments that need a next action.",
          ),
        ],
        [
          tr(locale, "Señales para el equipo", "Signals for the team"),
          tr(
            locale,
            "Alertas para revisar casos con información pendiente o continuidad en riesgo.",
            "Alerts to review cases with missing information or continuity at risk.",
          ),
        ],
        [
          tr(locale, "Información para el paciente", "Information for the patient"),
          tr(
            locale,
            "La farmacia puede organizar recordatorios y comunicaciones según el proceso de cada persona.",
            "The pharmacy can organize reminders and messages according to each person's process.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Panel de seguimiento de tratamientos con dispensas, alertas y próximos pasos.",
        "Treatment follow-up panel with dispensings, alerts, and next steps.",
      ),
    },
    {
      title: tr(
        locale,
        "La dispensa conserva el registro de lo que ocurrió",
        "The dispensing keeps a record of what happened",
      ),
      copy: tr(
        locale,
        "Cada operación puede mantener vinculados paciente, cobertura, medicamento, profesional y evento de origen para que la información siga siendo útil después del mostrador.",
        "Each transaction can keep the patient, coverage, medication, professional, and originating event linked so the information stays useful after the counter.",
      ),
      details: [
        [
          tr(
            locale,
            "Validación antes de dispensar",
            "Validation before dispensing",
          ),
          tr(
            locale,
            "La cobertura y las condiciones necesarias se revisan con contexto.",
            "Coverage and the required conditions are reviewed with context.",
          ),
        ],
        [
          tr(
            locale,
            "Trazabilidad de la operación",
            "Traceability of the transaction",
          ),
          tr(
            locale,
            "Cada dispensa queda conectada con el paciente, el tratamiento y la respuesta del financiador.",
            "Every dispensing stays connected to the patient, the treatment, and the payer's response.",
          ),
        ],
        [
          tr(locale, "Datos para decidir", "Data to decide"),
          tr(
            locale,
            "La actividad puede analizarse por sucursal, financiador, período o población atendida.",
            "Activity can be analyzed by branch, payer, period, or population served.",
          ),
        ],
      ],
      label: tr(
        locale,
        "Dispensa de farmacia conectada a paciente, medicamento, cobertura y trazabilidad de la operación.",
        "Pharmacy dispensing connected to patient, medication, coverage, and transaction traceability.",
      ),
    },
  ];
}

function faqItems(locale: Locale) {
  return [
    {
      question: tr(
        locale,
        "¿Tengo que cambiar mi sistema de farmacia?",
        "Do I have to change my pharmacy system?",
      ),
      answer: tr(
        locale,
        "No necesariamente. Zonda puede complementar los sistemas actuales y conectar la información que hoy está repartida entre atención, cobertura y operación.",
        "Not necessarily. Zonda can complement current systems and connect the information that today is split across care, coverage, and operations.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Cómo se valida una cobertura?",
        "How is coverage validated?",
      ),
      answer: tr(
        locale,
        "La información del financiador puede estar disponible dentro del flujo de atención para que el equipo conozca las condiciones antes de dispensar.",
        "Payer information can be available inside the care flow so the team knows the conditions before dispensing.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué información queda registrada?",
        "What information is recorded?",
      ),
      answer: tr(
        locale,
        "La dispensa puede conservar su vínculo con el paciente, tratamiento, cobertura y los eventos que explican la operación.",
        "The dispensing can keep its link to the patient, treatment, coverage, and the events that explain the transaction.",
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

export default async function PharmaciesPage() {
  const locale = await getLocale();
  const description = tr(
    locale,
    "Conectá identidad, cobertura, tratamientos y dispensas para que cada retiro tenga el contexto que necesita.",
    "Connect identity, coverage, treatments, and dispensings so every pickup has the context it needs.",
  );

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(locale, "Farmacias", "Pharmacies")}
        title={tr(
          locale,
          "Cada dispensa, con el contexto que necesita",
          "Every dispensing, with the context it needs",
        )}
        copy={description}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        mediaClassName="overflow-visible"
        media={
          <div className="relative w-full px-4 pb-6 lg:h-full lg:px-0 lg:pb-0">
            <Image
              src="/assets/industries/pharmacies/hero.png"
              alt={tr(
                locale,
                "Higía tomando un frasco del botiquín, con la serpiente de la medicina",
                "Hygieia taking a bottle from the medicine cabinet, with the serpent of medicine",
              )}
              width={1398}
              height={793}
              priority
              sizes="(min-width: 1024px) 1180px, 100vw"
              className="absolute bottom-0 left-1/2 h-auto w-[min(112%,560px)] max-w-none -translate-x-1/2 translate-y-[6%] sm:w-[min(100%,720px)] sm:translate-y-[8%] lg:left-[-9rem] lg:w-[1180px] lg:translate-x-0 lg:translate-y-[14%] max-lg:static max-lg:inset-auto max-lg:mx-auto max-lg:block max-lg:h-auto max-lg:w-full max-lg:max-w-full max-lg:translate-none max-lg:object-contain"
            />
          </div>
        }
      />
      <BenefitStories
        title={tr(
          locale,
          "Una farmacia conectada puede acompañar mejor.",
          "A connected pharmacy can support patients better.",
        )}
        copy={tr(
          locale,
          "Zonda une la información que ayuda a atender, validar y seguir cada tratamiento sin sumar pasos innecesarios al mostrador.",
          "Zonda brings together the information that helps you serve, validate, and follow each treatment without adding unnecessary steps at the counter.",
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
              src={`/assets/industries/pharmacies/feature-${index + 1}.png`}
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
          "Cada dispensa, con el contexto del paciente.",
          "Every dispensing, with the patient's context.",
        )}
        subtitle={tr(
          locale,
          "Identidad, coberturas, seguimiento y analítica en el mismo flujo.",
          "Identity, coverage, follow-up, and analytics in the same flow.",
        )}
        keys={["identity", "multi-payer-care", "automation", "analytics"]}
      />
      <CtaBanner
        title={tr(
          locale,
          "Conectá cada dispensa con el cuidado que sigue",
          "Connect every dispensing with the care that follows",
        )}
        subtitle={tr(
          locale,
          "Identidad, coberturas, tratamientos y operación sobre una misma base de información.",
          "Identity, coverage, treatments, and operations on one information foundation.",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
