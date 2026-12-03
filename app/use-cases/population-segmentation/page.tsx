import type { Metadata } from "next";
import Image from "next/image";

import {
  BenefitStories,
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
    "Segmentación poblacional en salud",
    "Population segmentation in healthcare",
  );
}

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Entendé y priorizá a pacientes y afiliados por riesgo, condición, territorio o cobertura, sobre datos clínicos y operativos que se actualizan con la población.",
    "Understand and prioritize patients and members by risk, condition, territory, or coverage, on clinical and operational data that updates with the population.",
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = pageTitle(locale);
  const description = pageDescription(locale);

  return {
    title,
    description,
    alternates: { canonical: "/use-cases/population-segmentation" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/use-cases/population-segmentation",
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
        "Una sola foto de toda tu población",
        "One snapshot of your entire population",
      ),
      copy: tr(
        locale,
        "Zonda une historias clínicas, turnos, laboratorios, encuestas y padrones en un perfil por paciente, con identidad unificada.",
        "Zonda brings together medical records, appointments, labs, surveys, and rosters in a profile per patient, with a unified identity.",
      ),
      media: (
        <Image
          src="/assets/solutions/segmentation/benefit-1.png"
          alt={tr(
            locale,
            "Perfil unificado de una paciente conectado a medicación, historia clínica, hospital, turnos, vacunas y signos vitales",
            "A patient's unified profile connected to medication, medical record, hospital, appointments, vaccines, and vital signs",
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
        "Segmentos que se actualizan solos",
        "Segments that update on their own",
      ),
      copy: tr(
        locale,
        "Definí criterios una vez —edad, diagnóstico, resultados, última consulta o zona— y cada segmento se recalcula cuando cambia la información.",
        "Define the criteria once — age, diagnosis, results, last visit, or area — and each segment recalculates when the information changes.",
      ),
      media: (
        <Image
          src="/assets/solutions/segmentation/benefit-2.png"
          alt={tr(
            locale,
            "Segmento dinámico con criterios de edad, diabetes ICD-10 E11 y sin consulta en más de 180 días, con 1.284 pacientes",
            "Dynamic segment with criteria for age, diabetes ICD-10 E11, and no visit in more than 180 days, with 1.284 patients",
          )}
          fill
          className="object-cover"
          sizes={benefitImageSizes}
        />
      ),
    },
    {
      title: tr(locale, "Del segmento a la acción", "From segment to action"),
      copy: tr(
        locale,
        "Convertí un grupo priorizado en campañas, turnos, visitas o seguimientos desde la plataforma o vía API.",
        "Turn a prioritized group into campaigns, appointments, visits, or follow-ups from the platform or via API.",
      ),
      media: (
        <Image
          src="/assets/solutions/segmentation/benefit-3.png"
          alt={tr(
            locale,
            "El segmento de pacientes de alto riesgo dispara campaña enviada, turnos programados y seguimiento iniciado",
            "The high-risk patient segment triggers a sent campaign, scheduled appointments, and follow-up started",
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

export default async function PopulationSegmentationPage() {
  const locale = await getLocale();
  const description = pageDescription(locale);

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        title={tr(
          locale,
          "Conocé a tu población antes de que llegue a la guardia",
          "Know your population before they reach the emergency department",
        )}
        copy={description}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        mediaClassName="overflow-visible"
        media={
          <div className="flex w-full items-center justify-center px-[8.4%] pt-16 pb-6 sm:pt-20 lg:pt-24 lg:pb-10">
            <div className="relative w-full">
              <Image
                src="/assets/solutions/segmentation/hero.png"
                alt={tr(
                  locale,
                  "Mapa de una provincia con departamentos coloreados según el nivel de riesgo",
                  "Map of a province with departments colored by risk level",
                )}
                width={1254}
                height={1254}
                priority
                sizes="(min-width: 1024px) 47vw, 84vw"
                className="h-auto w-full"
              />
              <Image
                src="/assets/solutions/segmentation/hero-pop1.png"
                alt={tr(
                  locale,
                  "Zona Norte, bajo riesgo: 312.540 personas, 14% de 60 años o más y 22% con hipertensión o diabetes",
                  "North zone, low risk: 312.540 people, 14% age 60 or older, and 22% with hypertension or diabetes",
                )}
                width={588}
                height={289}
                sizes="(min-width: 1024px) 220px, 38vw"
                className="pointer-events-none absolute top-[16%] left-0 z-10 w-[65%] max-w-[240px] -translate-x-[36%] drop-shadow-lg"
              />
              <Image
                src="/assets/solutions/segmentation/hero-pop2.png"
                alt={tr(
                  locale,
                  "Zona Sur, riesgo medio: 184.210 personas, 20% de 60 años o más y 27% con hipertensión o diabetes",
                  "South zone, medium risk: 184.210 people, 20% age 60 or older, and 27% with hypertension or diabetes",
                )}
                width={580}
                height={280}
                sizes="(min-width: 1024px) 220px, 38vw"
                className="pointer-events-none absolute bottom-[14%] left-0 z-10 w-[65%] max-w-[240px] -translate-x-[32%] drop-shadow-lg"
              />
              <Image
                src="/assets/solutions/segmentation/hero-pop3.png"
                alt={tr(
                  locale,
                  "Zona CABA y Conurbano, alto riesgo: 1.248.320 personas, 28% de 60 años o más y 34% con hipertensión o diabetes",
                  "CABA and Greater Buenos Aires, high risk: 1.248.320 people, 28% age 60 or older, and 34% with hypertension or diabetes",
                )}
                width={587}
                height={291}
                sizes="(min-width: 1024px) 220px, 38vw"
                className="pointer-events-none absolute top-[42%] right-0 z-10 w-[60%] max-w-[240px] translate-x-[28%] -translate-y-1/2 drop-shadow-lg"
              />
            </div>
          </div>
        }
      />

      <BenefitStories
        title={tr(
          locale,
          "Lo que necesitás para planificar mejor.",
          "What you need to plan better.",
        )}
        copy={tr(
          locale,
          "Pasá de una lista de afiliados a una lectura viva de la población: quién necesita seguimiento, dónde están las brechas y qué intervención puede hacer una diferencia.",
          "Move from a member list to a living view of the population: who needs follow-up, where the gaps are, and which intervention can make a difference.",
        )}
        items={getBenefits(locale)}
      />

      <SplitFeature
        title={tr(
          locale,
          "Segmentá con datos que ya tenés",
          "Segment with data you already have",
        )}
        copy={tr(
          locale,
          "Los datos de tu población ya existen, pero están repartidos en sistemas que no se hablan. Zonda los conecta y los normaliza para que puedas cruzarlos con confianza.",
          "Your population data already exists, but it is spread across systems that do not talk to each other. Zonda connects and normalizes it so you can cross it with confidence.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/segmentation/feature-1.png"
            alt={tr(
              locale,
              "Paciente unificada conectada a medicación, historia clínica, hospital, turnos, vacunas y signos vitales",
              "Unified patient connected to medication, medical record, hospital, appointments, vaccines, and vital signs",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Incorporá cada fuente", "Bring in every source"),
              copy: tr(
                locale,
                "Historias clínicas, laboratorios, padrones de financiadores, encuestas y planillas.",
                "Medical records, labs, payer rosters, surveys, and spreadsheets.",
              ),
            },
            {
              title: tr(locale, "Hablá un idioma común", "Speak a common language"),
              copy: tr(
                locale,
                "Diagnósticos, resultados y prestaciones normalizados para poder compararlos y combinarlos.",
                "Diagnoses, results, and services normalized so you can compare and combine them.",
              ),
            },
            {
              title: tr(locale, "Reconocé a cada persona", "Recognize each person"),
              copy: tr(
                locale,
                "Deduplicación e identidad unificada aunque un paciente aparezca en distintas fuentes.",
                "Deduplication and a unified identity even when a patient appears in different sources.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Encontrá las cohortes que necesitan atención",
          "Find the cohorts that need care",
        )}
        copy={tr(
          locale,
          "Explorá la población por riesgo, condición, territorio o cobertura. Empezá con una pregunta amplia y llegá hasta cada paciente que explica el resultado.",
          "Explore the population by risk, condition, territory, or coverage. Start with a broad question and reach each patient who explains the result.",
        )}
        mediaSide="left"
        media={
          <FeatureShot
            src="/assets/solutions/segmentation/feature-2.png"
            alt={tr(
              locale,
              "Panel de salud con 248 pacientes, 1.320 procedimientos y la evolución del estado clínico",
              "Health panel with 248 patients, 1.320 procedures, and the trend in clinical status",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Preguntá en lenguaje natural",
                "Ask in natural language",
              ),
              copy: tr(
                locale,
                "Por ejemplo: pacientes con diabetes sin consulta reciente en una zona determinada.",
                "For example: patients with diabetes and no recent visit in a given area.",
              ),
            },
            {
              title: tr(
                locale,
                "Cruzá lo clínico y lo operativo",
                "Cross the clinical and the operational",
              ),
              copy: tr(
                locale,
                "Historias clínicas, turnos, laboratorios y padrones responden como una misma población.",
                "Medical records, appointments, labs, and rosters answer as one population.",
              ),
            },
            {
              title: tr(locale, "Llegá al detalle", "Reach the detail"),
              copy: tr(
                locale,
                "De una tendencia o segmento al perfil de las personas que lo componen.",
                "From a trend or segment to the profile of the people in it.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(locale, "Activá cada segmento", "Activate each segment")}
        copy={tr(
          locale,
          "Un segmento sirve cuando pone en marcha una acción concreta. Zonda permite llevar la priorización a los equipos, los pacientes y los sistemas que ya usás.",
          "A segment is useful when it starts a concrete action. Zonda lets you take that prioritization to the teams, the patients, and the systems you already use.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/segmentation/feature-3.png"
            alt={tr(
              locale,
              "Segmento de riesgo cardiovascular con recordatorio enviado, campaña de prevención incluida y flujo completado",
              "Cardiovascular risk segment with a reminder sent, a prevention campaign included, and the flow completed",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Acompañá a cada grupo", "Support each group"),
              copy: tr(
                locale,
                "Recordatorios, encuestas preconsulta y campañas adaptadas a la necesidad detectada.",
                "Reminders, pre-visit surveys, and campaigns adapted to the need you detected.",
              ),
            },
            {
              title: tr(
                locale,
                "Priorizá la capacidad disponible",
                "Prioritize available capacity",
              ),
              copy: tr(
                locale,
                "Turnos prioritarios, visitas domiciliarias o seguimientos para quienes más los necesitan.",
                "Priority appointments, home visits, or follow-ups for the people who need them most.",
              ),
            },
            {
              title: tr(locale, "Conectá tus propios flujos", "Connect your own flows"),
              copy: tr(
                locale,
                "Exportá a FHIR, CSV o webhook para activar herramientas y procesos existentes.",
                "Export to FHIR, CSV, or webhook to trigger existing tools and processes.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <CtaBanner
        title={tr(
          locale,
          "Convertí datos poblacionales en acciones de cuidado",
          "Turn population data into care actions",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
