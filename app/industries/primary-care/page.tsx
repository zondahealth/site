import type { Metadata } from "next";
import Image from "next/image";

import {
  BenefitStories,
  FaqList,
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

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = tr(locale, "Atención primaria", "Primary care");
  const description = tr(
    locale,
    "Pasá de papel, llamados y registros dispersos a una operación digital desde el primer día: agenda, pacientes, consultas, equipos y seguimiento en un solo lugar.",
    "Move from paper, phone calls, and scattered records to a digital operation from day one: scheduling, patients, visits, teams, and follow-up in one place.",
  );

  return {
    title,
    description,
    alternates: { canonical: "/industries/primary-care" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/industries/primary-care",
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
      title: tr(locale, "Pacientes informados", "Informed patients"),
      copy: tr(
        locale,
        "Recordatorios por WhatsApp y encuestas pre-consulta configurables.",
        "WhatsApp reminders and configurable pre-visit surveys.",
      ),
      href: "/use-cases/automation",
      cta: tr(locale, "Ver automatización", "See automation"),
      media: (
        <Image
          src="/assets/industries/primary-care/benefit-1.png"
          alt={tr(
            locale,
            "Ilustración de pacientes informados con recordatorios y encuestas pre-consulta.",
            "Illustration of informed patients with reminders and pre-visit surveys.",
          )}
          fill
          className="object-cover"
          sizes={benefitImageSizes}
        />
      ),
    },
    {
      title: tr(locale, "Menos tiempo administrativo", "Less administrative time"),
      copy: tr(
        locale,
        "Dictado por voz y resumen estructurado (SOAP).",
        "Voice dictation and a structured summary (SOAP).",
      ),
      href: "/use-cases/ai-agents",
      cta: tr(locale, "Ver agentes de IA", "See AI agents"),
      media: (
        <Image
          src="/assets/industries/primary-care/benefit-2.png"
          alt={tr(
            locale,
            "Ilustración de dictado por voz y resumen clínico estructurado.",
            "Illustration of voice dictation and a structured clinical summary.",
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
        "Prevención basada en datos",
        "Data-based prevention",
      ),
      copy: tr(
        locale,
        "Detectá pacientes sin control o con riesgo creciente.",
        "Find patients overdue for a checkup or with rising risk.",
      ),
      href: "/use-cases/population-segmentation",
      cta: tr(locale, "Ver segmentación", "See segmentation"),
      media: (
        <Image
          src="/assets/industries/primary-care/benefit-3.png"
          alt={tr(
            locale,
            "Ilustración de prevención basada en datos y segmentación de pacientes.",
            "Illustration of data-based prevention and patient segmentation.",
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
      question: tr(
        locale,
        "¿Necesito instalar algo en mi consultorio?",
        "Do I need to install anything in my office?",
      ),
      answer: tr(
        locale,
        "No. Funciona en el navegador y en la app móvil.",
        "No. It works in the browser and in the mobile app.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Puedo migrar mis pacientes desde otro sistema?",
        "Can I migrate my patients from another system?",
      ),
      answer: tr(
        locale,
        "Sí, desde planillas, CSV u otros sistemas.",
        "Yes, from spreadsheets, CSV, or other systems.",
      ),
    },
    {
      question: tr(locale, "¿Mis datos están seguros?", "Is my data secure?"),
      answer: tr(
        locale,
        "Cifrado en tránsito y en reposo, permisos granulares y aislamiento multi-tenant.",
        "Encrypted in transit and at rest, granular permissions, and multi-tenant isolation.",
      ),
    },
  ];
}

function features(locale: Locale) {
  return [
    {
      title: tr(
        locale,
        "Ordená la atención de todos los días",
        "Organize everyday care",
      ),
      copy: tr(
        locale,
        "Zonda reúne las tareas que hoy viven entre una agenda, una libreta y los mensajes del equipo para que el día pueda gestionarse desde una sola plataforma.",
        "Zonda brings together the tasks that today live between a schedule, a notebook, and team messages so the day can be managed from one platform.",
      ),
      label: tr(
        locale,
        "Agenda de atención primaria con turnos, profesionales y estados de pacientes del día.",
        "Primary care schedule with appointments, professionals, and the day's patient statuses.",
      ),
    },
    {
      title: tr(
        locale,
        "La historia clínica se construye mientras se atiende",
        "The medical record is built while care is delivered",
      ),
      copy: tr(
        locale,
        "El profesional puede dejar una evolución en lenguaje natural y Zonda la convierte en información que el equipo puede encontrar y usar después.",
        "The professional can leave a progress note in natural language and Zonda turns it into information the team can find and use later.",
      ),
      label: tr(
        locale,
        "Perfil de paciente de atención primaria con evolución clínica estructurada, antecedentes y próximos controles.",
        "Primary care patient profile with a structured progress note, history, and upcoming checkups.",
      ),
    },
    {
      title: tr(
        locale,
        "La prevención empieza cuando la población deja de ser una lista",
        "Prevention starts when the population stops being a list",
      ),
      copy: tr(
        locale,
        "Una vez que la información de cada consulta queda conectada, el centro puede ver a quién le falta un control y dónde conviene intervenir primero.",
        "Once each visit's information is connected, the center can see who is missing a checkup and where to intervene first.",
      ),
      label: tr(
        locale,
        "Panel de salud poblacional con pacientes sin control, cohortes de riesgo y acciones de seguimiento.",
        "Population health panel with patients overdue for a checkup, risk cohorts, and follow-up actions.",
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

export default async function PrimaryCarePage() {
  const locale = await getLocale();
  const description = tr(
    locale,
    "Pasá de papel, llamados y registros dispersos a una operación digital desde el primer día: agenda, pacientes, consultas, equipos y seguimiento en un solo lugar.",
    "Move from paper, phone calls, and scattered records to a digital operation from day one: scheduling, patients, visits, teams, and follow-up in one place.",
  );

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(locale, "Atención primaria", "Primary care")}
        title={tr(
          locale,
          "Una atención primaria digital, desde el primer día",
          "Digital primary care, from day one",
        )}
        copy={description}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        // DECISIÓN NAV-2: confirmar URL de la app; si no se confirma, apuntar a /contact.
        mediaClassName="overflow-visible"
        media={
          <div className="relative w-full px-4 pb-6 lg:h-full lg:px-0 lg:pb-0">
            <Image
              src="/assets/industries/primary-care/salita.png"
              alt={tr(
                locale,
                "Ilustración de un centro de salud de atención primaria",
                "Illustration of a primary care health center",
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
          "Todo lo necesario para que la información no se pierda.",
          "Everything you need so information is not lost.",
        )}
        copy={tr(
          locale,
          "Zonda ordena el día, conserva el contexto clínico y convierte cada atención en una oportunidad de seguimiento.",
          "Zonda organizes the day, keeps clinical context, and turns every visit into a chance to follow up.",
        )}
        items={benefits(locale)}
      />

      <section className="px-6 pt-16 sm:px-10 sm:pt-20 lg:px-16 lg:pt-24">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title={tr(
              locale,
              "Del papel a una operación que el equipo puede compartir",
              "From paper to an operation the team can share",
            )}
            copy={tr(
              locale,
              "Empezá por digitalizar la agenda y el registro. Después, la misma información permite coordinar equipos, seguir pacientes y sostener procesos preventivos.",
              "Start by digitizing the schedule and the record. Then the same information lets you coordinate teams, follow patients, and sustain preventive processes.",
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
              src={`/assets/industries/primary-care/feature-${index + 1}.png`}
              alt={item.label}
            />
          }
        >
          <FeatureDetails
            items={[
              {
                title: tr(locale, "Agenda y pacientes", "Schedule and patients"),
                copy: tr(
                  locale,
                  "Turnos, disponibilidad y contexto del paciente antes de la consulta.",
                  "Appointments, availability, and patient context before the visit.",
                ),
              },
              {
                title: tr(locale, "Equipo coordinado", "A coordinated team"),
                copy: tr(
                  locale,
                  "Cada consulta, derivación o pendiente queda visible para quienes tienen que actuar.",
                  "Every visit, referral, or open item stays visible to the people who need to act.",
                ),
              },
              {
                title: tr(
                  locale,
                  "Información reutilizable",
                  "Reusable information",
                ),
                copy: tr(
                  locale,
                  "Lo registrado sirve para la próxima atención, el seguimiento y la prevención.",
                  "What you record serves the next visit, follow-up, and prevention.",
                ),
              },
            ]}
          />
        </SplitFeature>
      ))}

      <SplitFeature
        title={tr(
          locale,
          "Una misma base para distintas formas de atención primaria",
          "One foundation for different forms of primary care",
        )}
        copy={tr(
          locale,
          "Desde un consultorio hasta un CAPS o programa de crónicos, Zonda se adapta a la escala de cada equipo.",
          "From a single office to a CAPS or a chronic-care program, Zonda adapts to the scale of each team.",
        )}
        media={
          <FeatureShot
            src="/assets/industries/primary-care/feature-4.png"
            alt={tr(
              locale,
              "Centros de salud, consultorios y programas de medicina familiar conectados a la misma operación digital.",
              "Health centers, offices, and family medicine programs connected to the same digital operation.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Centros de salud y CAPS",
                "Health centers and CAPS",
              ),
              copy: tr(
                locale,
                "Para equipos, consultorios y pacientes que necesitan una vista común.",
                "For teams, offices, and patients that need a shared view.",
              ),
            },
            {
              title: tr(
                locale,
                "Consultorios y médicos de cabecera",
                "Offices and primary care physicians",
              ),
              copy: tr(
                locale,
                "Para ordenar el día, registrar mejor y dar continuidad a cada persona atendida.",
                "To organize the day, record more completely, and give continuity to each person you see.",
              ),
            },
            {
              title: tr(
                locale,
                "Medicina familiar y crónicos",
                "Family medicine and chronic care",
              ),
              copy: tr(
                locale,
                "Para seguir poblaciones y sostener planes de cuidado en el tiempo.",
                "To follow populations and sustain care plans over time.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <FaqList items={faqItems(locale)} />

      <IndustryProducts
        title={tr(
          locale,
          "Del registro del día al seguimiento de la población.",
          "From the day's record to population follow-up.",
        )}
        subtitle={tr(
          locale,
          "Operación digital, automatización, agentes y segmentación para el equipo de atención.",
          "Digital operations, automation, agents, and segmentation for the care team.",
        )}
        keys={[
          "operations",
          "automation",
          "ai-agents",
          "population-segmentation",
        ]}
      />

      <CtaBanner
        title={tr(
          locale,
          "Empezá a digitalizar la atención que ya brindás",
          "Start digitizing the care you already provide",
        )}
        subtitle={tr(
          locale,
          "Ordená la operación cotidiana hoy y construí una base para prevenir, coordinar y crecer mañana.",
          "Organize everyday operations today and build a foundation to prevent, coordinate, and grow tomorrow.",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
