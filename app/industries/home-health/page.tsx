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
import { IndustryResults } from "@/components/industries/IndustryResults";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";
import { shareImage } from "@/lib/share-image";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = tr(locale, "Internación domiciliaria", "Home health");
  const description = tr(
    locale,
    "Organizá visitas, coordiná profesionales y controlá cada paso de la atención domiciliaria desde un solo lugar. Sin planillas, sin llamados, sin sorpresas.",
    "Organize visits, coordinate professionals, and track every step of home care from one place. No spreadsheets, no phone calls, no surprises.",
  );

  return {
    title,
    description,
    alternates: { canonical: "/industries/home-health" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/industries/home-health",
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
      title: tr(locale, "El día, en una sola pantalla", "The day, on one screen"),
      copy: tr(
        locale,
        "Visitas, rutas y profesionales se asignan juntos. Sin planillas, sin llamados y sin duplicar el trabajo.",
        "Visits, routes, and professionals are assigned together. No spreadsheets, no phone calls, and no duplicated work.",
      ),
      src: "/assets/industries/home-health/benefit-1.png",
      alt: tr(
        locale,
        "Ilustración de una notebook, el día de visitas en una sola pantalla",
        "Illustration of a laptop, the day's visits on one screen",
      ),
    },
    {
      title: tr(locale, "De la visita al cobro", "From the visit to payment"),
      copy: tr(
        locale,
        "Lo que se registra en el domicilio sigue en el mismo flujo: validación, facturación y cobro. Sin volver a cargar nada.",
        "What you record at the home stays in the same flow: validation, billing, and collection. Nothing to enter again.",
      ),
      src: "/assets/industries/home-health/benefit-2.png",
      alt: tr(
        locale,
        "Ilustración de una mano con billetes, de la visita al cobro",
        "Illustration of a hand with bills, from the visit to payment",
      ),
    },
    {
      title: tr(
        locale,
        "Cada visita, lista para auditar",
        "Every visit, ready to audit",
      ),
      copy: tr(
        locale,
        "Ubicación, horario y prestaciones quedan registrados al instante, antes de presentarlos a la obra social.",
        "Location, time, and services are recorded instantly, before you submit them to the health plan.",
      ),
      src: "/assets/industries/home-health/benefit-3.png",
      alt: tr(
        locale,
        "Ilustración de una lupa sobre un ojo, cada visita lista para auditar",
        "Illustration of a magnifying glass over an eye, every visit ready to audit",
      ),
    },
  ];
}

function steps(locale: Locale) {
  return [
    {
      place: tr(locale, "Oficina central", "Central office"),
      name: tr(locale, "Asignación", "Assignment"),
      copy: tr(
        locale,
        "Desde una sola pantalla se asignan las visitas del día a cada profesional, con la mejor ruta y sin duplicaciones.",
        "From one screen, the day's visits are assigned to each professional, with the best route and no duplicates.",
      ),
    },
    {
      place: tr(locale, "App del profesional", "Professional's app"),
      name: tr(locale, "Aviso", "Notice"),
      copy: tr(
        locale,
        "El profesional recibe en su celular los datos del paciente, la dirección y las indicaciones antes de salir.",
        "The professional receives the patient's details, the address, and the instructions on their phone before leaving.",
      ),
    },
    {
      place: tr(locale, "Domicilio del paciente", "Patient's home"),
      name: tr(locale, "Visita", "Visit"),
      copy: tr(
        locale,
        "Se confirma la llegada automáticamente, se registra todo lo realizado y el paciente firma desde el celular.",
        "Arrival is confirmed automatically, everything done is recorded, and the patient signs from their phone.",
      ),
    },
    {
      place: tr(locale, "Tiempo real", "Real time"),
      name: tr(locale, "Control", "Control"),
      copy: tr(
        locale,
        "Cada visita queda registrada al instante con ubicación, horario y detalle. Lista para presentar a la obra social.",
        "Every visit is recorded instantly with location, time, and detail. Ready to submit to the health plan.",
      ),
    },
  ];
}

function results(locale: Locale) {
  return [
    {
      value: "+30%",
      label: tr(locale, "Menos costos operativos", "Lower operating costs"),
    },
    {
      value: "+40%",
      label: tr(
        locale,
        "Menos tiempo de espera para el paciente",
        "Less waiting time for the patient",
      ),
    },
    {
      value: "+35%",
      label: tr(
        locale,
        "Menos errores en la atención",
        "Fewer errors in care",
      ),
    },
    {
      value: "+30%",
      label: tr(
        locale,
        "Más control sobre irregularidades",
        "More control over irregularities",
      ),
    },
  ] as const;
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

export default async function HomeHealthPage() {
  const locale = await getLocale();
  const description = tr(
    locale,
    "Organizá visitas, coordiná profesionales y controlá cada paso de la atención domiciliaria desde un solo lugar. Sin planillas, sin llamados, sin sorpresas.",
    "Organize visits, coordinate professionals, and track every step of home care from one place. No spreadsheets, no phone calls, no surprises.",
  );

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        eyebrow={tr(locale, "Internación domiciliaria", "Home health")}
        title={tr(
          locale,
          "Todo tu equipo conectado, desde la oficina hasta el domicilio",
          "Your whole team connected, from the office to the home",
        )}
        copy={description}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        mediaClassName="overflow-visible"
        media={
          <div className="relative w-full px-4 pb-6 lg:h-full lg:px-0 lg:pb-0">
            <Image
              src="/assets/industries/home-health/hero.png"
              alt={tr(
                locale,
                "Ilustración de una ambulancia y una camioneta de internación domiciliaria",
                "Illustration of an ambulance and a home-health van",
              )}
              width={1619}
              height={972}
              priority
              sizes="(min-width: 1024px) 980px, 100vw"
              className="absolute top-1/2 left-1/2 h-auto w-full max-w-none -translate-x-1/2 -translate-y-1/2 object-contain sm:w-[min(640px,100%)] lg:left-auto lg:w-[calc(50vw+2.5rem)] lg:translate-x-0 lg:right-[calc(min(80rem,100vw)/2-50vw+0.5rem)] max-lg:static max-lg:inset-auto max-lg:mx-auto max-lg:block max-lg:h-auto max-lg:w-full max-lg:max-w-full max-lg:translate-none max-lg:object-contain"
            />
          </div>
        }
      />

      <BenefitStories
        title={tr(locale, "Coordiná. Cobrá. Controlá.", "Coordinate. Collect. Control.")}
        copy={tr(
          locale,
          "De la oficina al domicilio, cada paso de la internación queda en un solo lugar.",
          "From the office to the home, every step of home care stays in one place.",
        )}
        items={benefits(locale).map((item) => ({
          title: item.title,
          copy: item.copy,
          media: (
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover"
              sizes={benefitImageSizes}
            />
          ),
        }))}
      />

      <section
        id="como-funciona"
        className="scroll-mt-24 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title={tr(locale, "Cómo funciona", "How it works")}
            copy={
              <>
                {tr(
                  locale,
                  "De la oficina al domicilio en cuatro pasos.",
                  "From the office to the home in four steps.",
                )}
                <br />
                {tr(
                  locale,
                  "Una sola plataforma para todo el recorrido. Sin papeles, sin llamados.",
                  "One platform for the whole journey. No paperwork, no phone calls.",
                )}
              </>
            }
            className="max-w-3xl"
          />
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps(locale).map((step, index) => (
              <li key={step.name} className="border-t border-border pt-6">
                <span className="font-display text-sm font-semibold tracking-[0.08em] text-secondary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {step.place}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  {step.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SplitFeature
        title={tr(
          locale,
          "Organizá todas las visitas del día desde una sola pantalla.",
          "Organize every visit of the day from one screen.",
        )}
        copy={tr(
          locale,
          "Asigná profesionales según zona, disponibilidad y especialidad. Si alguien se enferma o surge una urgencia, reasigná en un click. Todo queda registrado.",
          "Assign professionals by area, availability, and specialty. If someone is sick or an urgent case comes up, reassign in one click. Everything is recorded.",
        )}
        media={
          <FeatureShot
            src="/assets/industries/home-health/feature-1.png"
            alt={tr(
              locale,
              "Panel de coordinación para asignar visitas, rutas y profesionales durante el día.",
              "Coordination panel for assigning visits, routes, and professionals during the day.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "El día, a la vista", "The day, in view"),
              copy: tr(
                locale,
                "Vista de mapa o lista para organizar las visitas, rutas y equipos.",
                "Map or list view to organize visits, routes, and teams.",
              ),
            },
            {
              title: tr(
                locale,
                "Reasignación ante urgencias",
                "Reassignment for urgent cases",
              ),
              copy: tr(
                locale,
                "Si cambia el día, las visitas pueden pasar rápido al profesional indicado.",
                "If the day changes, visits can move quickly to the right professional.",
              ),
            },
            {
              title: tr(
                locale,
                "Capacidad en tiempo real",
                "Capacity in real time",
              ),
              copy: tr(
                locale,
                "Sabé cuánto trabajo tiene cada profesional antes de asignar la próxima visita.",
                "See how much work each professional has before assigning the next visit.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "El profesional registra la visita desde el domicilio.",
          "The professional records the visit from the home.",
        )}
        copy={tr(
          locale,
          "Recibe la visita asignada, sigue la mejor ruta, registra lo que hizo hablándole al teléfono y obtiene la firma del paciente. Todo desde la app, incluso sin internet.",
          "They receive the assigned visit, follow the best route, record what they did by speaking to the phone, and get the patient's signature. All from the app, even without internet.",
        )}
        mediaSide="left"
        media={
          <FeatureShot
            src="/assets/industries/home-health/feature-2.png"
            alt={tr(
              locale,
              "Aplicación móvil del profesional con la visita, datos del paciente, ubicación, prestaciones y firma.",
              "The professional's mobile app with the visit, patient details, location, services, and signature.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Sin conexión, sin interrupciones",
                "Offline, without interruption",
              ),
              copy: tr(
                locale,
                "La app funciona sin internet y sincroniza la información cuando vuelve la señal.",
                "The app works without internet and syncs when the signal returns.",
              ),
            },
            {
              title: tr(
                locale,
                "Registro en lenguaje natural",
                "Natural-language recording",
              ),
              copy: tr(
                locale,
                "El profesional dicta la evolución por voz y Zonda la organiza.",
                "The professional dictates the progress note by voice and Zonda organizes it.",
              ),
            },
            {
              title: tr(locale, "Presencia confirmada", "Presence confirmed"),
              copy: tr(
                locale,
                "La ubicación permite confirmar la llegada y el momento de la atención.",
                "Location confirms arrival and the time of care.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Auditoría lista antes de que cierre el día.",
          "An audit ready before the day ends.",
        )}
        copy={tr(
          locale,
          "Sabé exactamente qué se hizo, dónde y cuándo. Si algo no coincide, te enterás enseguida, antes de que se convierta en un problema con la obra social.",
          "See exactly what was done, where, and when. If something does not match, you know right away, before it becomes a problem with the health plan.",
        )}
        media={
          <FeatureShot
            src="/assets/industries/home-health/feature-3.png"
            alt={tr(
              locale,
              "Línea de tiempo auditable de una visita con ubicación, horario, prestaciones, firma y estado de presentación.",
              "Auditable timeline of a visit with location, time, services, signature, and submission status.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(locale, "Registro verificable", "Verifiable record"),
              copy: tr(
                locale,
                "Ubicación, horario y detalle de la visita quedan registrados automáticamente.",
                "Location, time, and visit detail are recorded automatically.",
              ),
            },
            {
              title: tr(
                locale,
                "Prestaciones confirmadas",
                "Services confirmed",
              ),
              copy: tr(
                locale,
                "Lo realizado en el domicilio queda asociado a la visita y a la documentación correspondiente.",
                "What was done at the home is linked to the visit and the matching documentation.",
              ),
            },
            {
              title: tr(
                locale,
                "Información lista para presentar",
                "Information ready to submit",
              ),
              copy: tr(
                locale,
                "El reporte queda disponible para facturar y auditar antes del cierre del día.",
                "The report is available to bill and audit before the day closes.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <IndustryResults
        title={tr(locale, "Resultados reales", "Real results")}
        subtitle={tr(
          locale,
          "Lo que logran las empresas que usan Zonda.",
          "What organizations using Zonda achieve.",
        )}
        results={results(locale)}
      />

      <IndustryProducts
        title={tr(
          locale,
          "De la visita al cobro, sin volver a cargar nada.",
          "From the visit to payment, with nothing to enter again.",
        )}
        subtitle={tr(
          locale,
          "Operación, ingresos, auditoría y financiadores conectados a cada atención domiciliaria.",
          "Operations, revenue, audit, and payers connected to every home-care visit.",
        )}
        keys={[
          "operations",
          "revenue-cycle",
          "fraud-risk-prevention",
          "multi-payer-care",
        ]}
      />

      <CtaBanner
        title={tr(locale, "Tu operación, optimizada.", "Your operation, optimized.")}
        subtitle={tr(locale, "Desde el primer día.", "From day one.")}
        buttonText={tr(locale, "Contáctanos", "Contact us")}
      />
    </main>
  );
}
