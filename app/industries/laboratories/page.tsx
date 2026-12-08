import type { Metadata } from "next";
import Image from "next/image";

import {
  BenefitStories,
  FeatureShot,
  SectionIntro,
  SplitFeature,
  UseCaseHero,
} from "@/components/use-cases/UseCasePrimitives";
import { IndustryProducts } from "@/components/industries/IndustryProducts";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";
import { shareImage } from "@/lib/share-image";

// SECTOR SUGERIDO: no listado por el founder; validar. Publicado en la navegación a pedido del equipo antes de esa aprobación.

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = tr(
    locale,
    "Laboratorios y diagnóstico",
    "Laboratories and diagnostics",
  );
  const description = tr(
    locale,
    "Procesá resultados, vinculalos al paciente correcto y mantené trazabilidad desde que una muestra ingresa hasta que el resultado llega a quien tiene que actuar.",
    "Process results, link them to the right patient, and keep traceability from the moment a sample arrives until the result reaches the person who needs to act.",
  );

  return {
    title,
    description,
    alternates: { canonical: "/industries/laboratories" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/industries/laboratories",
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
        "Resultados que se entienden fuera del laboratorio",
        "Results that make sense outside the laboratory",
      ),
      copy: tr(
        locale,
        "Terminología propia y resultados normalizados para que hospitales, profesionales y financiadores los puedan usar con contexto.",
        "Local terminology and normalized results so hospitals, professionals, and payers can use them with context.",
      ),
      href: "/use-cases/ai-agents",
      cta: tr(locale, "Ver agentes de IA", "See AI agents"),
      media: (
        <Image
          src="/assets/industries/laboratories/benefit-1.png"
          alt={tr(
            locale,
            "Resultados de laboratorio normalizados con terminología LOINC para uso fuera del laboratorio.",
            "Laboratory results normalized with LOINC terminology for use outside the laboratory.",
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
        "Un resultado, todas las salidas necesarias",
        "One result, every output you need",
      ),
      copy: tr(
        locale,
        "Cada destinatario puede recibir la información en el formato y el canal que necesita, sin reconstruirla a mano.",
        "Each recipient can receive the information in the format and channel they need, without rebuilding it by hand.",
      ),
      media: (
        <Image
          src="/assets/industries/laboratories/benefit-2.png"
          alt={tr(
            locale,
            "Un resultado de laboratorio distribuido en múltiples formatos y canales de salida.",
            "A laboratory result distributed across multiple formats and output channels.",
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
        "Cada resultado llega al paciente correcto",
        "Every result reaches the right patient",
      ),
      copy: tr(
        locale,
        "La identidad unificada ayuda a vincular estudios entre instituciones y evitar que un resultado valioso se pierda o se duplique.",
        "Unified identity helps link studies across institutions and keeps a valuable result from being lost or duplicated.",
      ),
      href: "/use-cases/identity",
      cta: tr(locale, "Ver identidad", "See identity"),
      media: (
        <Image
          src="/assets/industries/laboratories/benefit-3.png"
          alt={tr(
            locale,
            "Identidad unificada del paciente vinculando resultados entre instituciones.",
            "Unified patient identity linking results across institutions.",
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
        "Cada resultado conserva su recorrido",
        "Every result keeps its path",
      ),
      copy: tr(
        locale,
        "Una muestra no debería desaparecer en el camino entre la recepción, el procesamiento, la validación y la entrega. Zonda conecta cada evento para que el laboratorio pueda entender qué entró, qué se procesó y qué salió.",
        "A sample should not disappear on the way from receipt, processing, and validation to delivery. Zonda connects every event so the laboratory can understand what came in, what was processed, and what went out.",
      ),
      details: [
        {
          title: tr(locale, "Ingreso identificable", "Identifiable intake"),
          copy: tr(
            locale,
            "Muestras, órdenes, paciente, origen y momento de recepción vinculados desde el comienzo.",
            "Samples, orders, patient, origin, and time of receipt linked from the start.",
          ),
        },
        {
          title: tr(
            locale,
            "Estado durante el proceso",
            "Status during the process",
          ),
          copy: tr(
            locale,
            "Información visible sobre el recorrido del resultado y los puntos que requieren intervención.",
            "Visible information about the result's path and the points that need intervention.",
          ),
        },
        {
          title: tr(locale, "Salida trazable", "Traceable output"),
          copy: tr(
            locale,
            "Cada informe conserva el vínculo con el estudio, la persona y el canal por el que fue entregado.",
            "Every report keeps its link to the study, the person, and the channel it was delivered through.",
          ),
        },
      ],
      label: tr(
        locale,
        "Línea de tiempo de una muestra desde su ingreso, procesamiento y validación hasta la entrega del resultado.",
        "Timeline of a sample from intake, processing, and validation through delivery of the result.",
      ),
    },
    {
      title: tr(
        locale,
        "Los resultados se integran a la historia del paciente",
        "Results become part of the patient's history",
      ),
      copy: tr(
        locale,
        "El valor de un resultado crece cuando llega con la identidad, el contexto y la codificación que permiten usarlo en la siguiente decisión clínica.",
        "A result is worth more when it arrives with the identity, context, and coding that let you use it in the next clinical decision.",
      ),
      details: [
        {
          title: tr(
            locale,
            "Identidad que conecta instituciones",
            "Identity that connects institutions",
          ),
          copy: tr(
            locale,
            "Resultados asociados al paciente correcto aunque la atención ocurra en distintas organizaciones.",
            "Results tied to the right patient even when care happens in different organizations.",
          ),
        },
        {
          title: tr(
            locale,
            "Datos clínicos comparables",
            "Comparable clinical data",
          ),
          copy: tr(
            locale,
            "LOINC y otros estándares para que un resultado pueda leerse junto a antecedentes, tratamientos y estudios previos.",
            "LOINC and other standards so a result can be read alongside history, treatments, and prior studies.",
          ),
        },
        {
          title: tr(
            locale,
            "Historia que no se fragmenta",
            "A history that does not fragment",
          ),
          copy: tr(
            locale,
            "El profesional recibe el resultado dentro del contexto de la persona, no como un archivo aislado.",
            "The professional receives the result inside the person's context, not as an isolated file.",
          ),
        },
      ],
      label: tr(
        locale,
        "Perfil de paciente con resultados de laboratorio normalizados, estudios previos y contexto clínico.",
        "Patient profile with normalized laboratory results, prior studies, and clinical context.",
      ),
    },
    {
      title: tr(
        locale,
        "Las alertas llegan cuando un resultado necesita atención",
        "Alerts arrive when a result needs attention",
      ),
      copy: tr(
        locale,
        "No todos los resultados requieren el mismo recorrido. Zonda puede hacer visible una anomalía, un valor crítico o una demora y conservar el contexto para que el equipo adecuado responda a tiempo.",
        "Not every result needs the same path. Zonda can surface an anomaly, a critical value, or a delay and keep the context so the right team responds in time.",
      ),
      details: [
        {
          title: tr(
            locale,
            "Señales clínicas y operativas",
            "Clinical and operational signals",
          ),
          copy: tr(
            locale,
            "Valores críticos, resultados pendientes o desvíos de tiempos que necesitan seguimiento.",
            "Critical values, pending results, or time deviations that need follow-up.",
          ),
        },
        {
          title: tr(locale, "Contexto para responder", "Context to respond"),
          copy: tr(
            locale,
            "Paciente, estudio, profesional y evento de origen disponibles junto a cada alerta.",
            "Patient, study, professional, and originating event available with every alert.",
          ),
        },
        {
          title: tr(
            locale,
            "Información lista para compartir",
            "Information ready to share",
          ),
          copy: tr(
            locale,
            "FHIR, HL7, CSV, API u otros formatos según el hospital, profesional o sistema que la recibe.",
            "FHIR, HL7, CSV, API, or other formats depending on the hospital, professional, or system receiving it.",
          ),
        },
      ],
      label: tr(
        locale,
        "Alerta de resultado crítico con paciente, estudio, estado de comunicación y trazabilidad de entrega.",
        "Critical-result alert with patient, study, communication status, and delivery traceability.",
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

export default async function LaboratoriesPage() {
  const locale = await getLocale();
  const description = tr(
    locale,
    "Procesá resultados, vinculalos al paciente correcto y mantené trazabilidad desde que una muestra ingresa hasta que el resultado llega a quien tiene que actuar.",
    "Process results, link them to the right patient, and keep traceability from the moment a sample arrives until the result reaches the person who needs to act.",
  );

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(
          locale,
          "Laboratorios y diagnóstico",
          "Laboratories and diagnostics",
        )}
        title={tr(
          locale,
          "Cada resultado, conectado a quien necesita usarlo",
          "Every result, connected to the person who needs to use it",
        )}
        copy={description}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        mediaClassName="overflow-visible"
        media={
          <div className="relative w-full px-4 pb-6 lg:h-full lg:px-0 lg:pb-0">
            <Image
              src="/assets/industries/laboratories/higea.png"
              alt={tr(
                locale,
                "Higía revisando un resultado de laboratorio en una tablet, con la serpiente de la medicina",
                "Hygieia reviewing a laboratory result on a tablet, with the serpent of medicine",
              )}
              width={1005}
              height={819}
              priority
              sizes="(min-width: 1024px) 720px, 90vw"
              className="absolute bottom-0 left-1/2 h-auto w-[min(118%,520px)] max-w-none -translate-x-1/2 translate-y-[6%] sm:w-[640px] lg:left-[-3.5rem] lg:w-[780px] lg:translate-x-0 lg:translate-y-[12%] max-lg:static max-lg:inset-auto max-lg:mx-auto max-lg:block max-lg:h-auto max-lg:w-full max-lg:max-w-full max-lg:translate-none max-lg:object-contain"
            />
          </div>
        }
      />

      <BenefitStories
        title={tr(
          locale,
          "Resultados que no se pierden al salir del laboratorio.",
          "Results that are not lost when they leave the laboratory.",
        )}
        copy={tr(
          locale,
          "Zonda conserva el vínculo entre muestra, resultado, paciente y destinatario para que la información llegue completa, se pueda rastrear y habilite la siguiente decisión.",
          "Zonda keeps the link between sample, result, patient, and recipient so the information arrives complete, can be traced, and enables the next decision.",
        )}
        items={benefits(locale)}
      />

      <section className="px-6 pt-16 sm:px-10 sm:pt-20 lg:px-16 lg:pt-24">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title={tr(
              locale,
              "Del ingreso de una muestra a una decisión con contexto",
              "From a sample's arrival to a decision with context",
            )}
            copy={tr(
              locale,
              "El laboratorio puede ser una fuente de información crítica para todo el sistema de salud. Cuando los resultados se procesan, normalizan y distribuyen sobre una misma capa, cada salida queda lista para usar y cada paso puede verificarse.",
              "The laboratory can be a source of critical information for the whole health system. When results are processed, normalized, and distributed on one layer, every output is ready to use and every step can be verified.",
            )}
            className="max-w-4xl"
            titleClassName="text-5xl sm:text-6xl"
          />
        </div>
      </section>

      {features(locale).map((item, index) => (
        <SplitFeature
          key={item.label}
          title={item.title}
          copy={item.copy}
          mediaSide={index % 2 === 1 ? "left" : "right"}
          media={
            <FeatureShot
              src={`/assets/industries/laboratories/feature-${index + 1}.png`}
              alt={item.label}
            />
          }
        >
          <FeatureDetails items={item.details} />
        </SplitFeature>
      ))}

      <IndustryProducts
        title={tr(
          locale,
          "Del resultado al paciente correcto, y a quien tiene que actuar.",
          "From the result to the right patient, and to the person who needs to act.",
        )}
        subtitle={tr(
          locale,
          "Normalización, identidad, analítica y automatización sobre cada estudio.",
          "Normalization, identity, analytics, and automation on every study.",
        )}
        keys={["ai-agents", "identity", "analytics", "automation"]}
      />

      <CtaBanner
        title={tr(
          locale,
          "Hacé que cada resultado llegue más lejos",
          "Make every result go further",
        )}
        subtitle={tr(
          locale,
          "Procesá, vinculá, alertá y distribuí resultados sin perder el registro de lo que entra ni de lo que sale.",
          "Process, link, alert, and distribute results without losing the record of what comes in or what goes out.",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
