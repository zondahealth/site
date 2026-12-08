import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";

import { Pending } from "@/components/ui/pending/Pending";
import {
  BenefitStories,
  FaqList,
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
    "Atención multi-financiador en salud",
    "Multi-payer care",
  );
}

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Conectá tu organización con todos tus financiadores desde un solo lugar. Las reglas y las prestaciones de cada uno quedan en Zonda, también para los profesionales de tu red.",
    "Connect your organization to all of your payers from one place. Each payer's rules and services live in Zonda, including for the professionals in your network.",
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = pageTitle(locale);
  const description = pageDescription(locale);

  return {
    title,
    description,
    alternates: { canonical: "/use-cases/multi-payer-care" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/use-cases/multi-payer-care",
      locale: locale === "en" ? "en_US" : "es_AR",
      images: [shareImage],
    },
  };
}

const benefitImageSizes =
  "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

function getReadyChecks(locale: Locale) {
  return [
    tr(locale, "Paciente elegible", "Eligible patient"),
    tr(locale, "Autorización válida", "Valid authorization"),
    tr(locale, "Práctica cubierta", "Covered practice"),
    tr(locale, "Documentación completa", "Complete documentation"),
  ];
}

function ReadyPrestacionVisual({ locale }: { locale: Locale }) {
  const readyChecks = getReadyChecks(locale);

  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <Image
        src="/assets/bg/bg-card-blue.png"
        alt=""
        fill
        sizes={benefitImageSizes}
        className="object-cover"
      />
      <div className="relative w-full max-w-[18rem] rounded-2xl bg-white/90 p-5 shadow-lg backdrop-blur">
        <ul className="grid gap-2.5">
          {readyChecks.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-sm text-foreground"
            >
              <Check
                aria-hidden="true"
                className="size-4 shrink-0 text-secondary"
                strokeWidth={2.6}
              />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 rounded-full bg-secondary/10 px-3 py-1.5 text-center text-sm font-semibold text-foreground">
          {tr(locale, "Prestación lista para cobrar", "Service ready to collect")}
        </p>
      </div>
    </div>
  );
}

function getBenefits(locale: Locale) {
  return [
    {
      title: tr(
        locale,
        "Dejá de operar un proceso por financiador",
        "Stop running a separate process for each payer",
      ),
      copy: tr(
        locale,
        "Cada obra social y prepaga tiene portales, autorizaciones y requisitos propios. Tu organización se conecta una vez y Zonda absorbe esa diferencia.",
        "Each health plan has its own portals, authorizations, and requirements. Your organization connects once and Zonda absorbs that difference.",
      ),
      media: (
        <Image
          src="/assets/solutions/multipayer/benefit-1.png"
          alt={tr(
            locale,
            "Financiadores como PAMI, OSDE, Sura, Medicus y Medifé conectados entre sí en una sola red",
            "Payers such as PAMI, OSDE, Sura, Medicus, and Medifé connected to each other in one network",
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
        "Las reglas aplican en toda la red",
        "The rules apply across the network",
      ),
      copy: tr(
        locale,
        "Sedes, especialidades y profesionales trabajan de la misma manera. Zonda sabe qué cobertura, autorización y documentación pide cada financiador.",
        "Sites, specialties, and professionals work the same way. Zonda knows the coverage, authorization, and documentation each payer requires.",
      ),
      media: (
        <Image
          src="/assets/solutions/multipayer/benefit-2.png"
          alt={tr(
            locale,
            "PAMI conectado como financiador en 24 sedes, con una regla de autorización aplicada a 186 profesionales en toda la red",
            "PAMI connected as a payer across 24 sites, with an authorization rule applied to 186 professionals across the network",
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
        "Las prestaciones llegan listas para cobrar",
        "Services arrive ready to collect",
      ),
      copy: tr(
        locale,
        "Lo que falta se ve antes de cerrar la atención. La organización no se entera del error cuando ya hay un débito.",
        "What is missing shows up before you close the visit. The organization does not learn about the error once there is already a denial.",
      ),
      media: <ReadyPrestacionVisual locale={locale} />,
    },
  ];
}

function getFaqItems(locale: Locale) {
  return [
    {
      question: tr(
        locale,
        "¿Qué es la atención multi-financiador?",
        "What is multi-payer care?",
      ),
      answer: tr(
        locale,
        "Es la forma en que una organización opera prestaciones con muchas obras sociales y prepagas desde una sola conexión. Cada financiador mantiene sus reglas y sistemas. Zonda las aplica para toda la red.",
        "It is how an organization runs services with many health plans from a single connection. Each payer keeps its rules and systems. Zonda applies them for the whole network.",
      ),
    },
    {
      question: tr(
        locale,
        "¿La organización tiene que integrar cada financiador por separado?",
        "Does the organization have to integrate each payer separately?",
      ),
      answer: tr(
        locale,
        "No. Se conecta una vez. Sedes y profesionales trabajan sobre esa conexión, sin un circuito administrativo distinto para cada financiador.",
        "No. It connects once. Sites and professionals work on that connection, without a separate administrative path for each payer.",
      ),
    },
    {
      question: tr(locale, "¿Y el profesional?", "What about the professional?"),
      answer: tr(
        locale,
        "Registra la atención una sola vez. Zonda identifica la cobertura y pide solo lo que ese financiador exige.",
        "They record the visit once. Zonda identifies the coverage and asks only for what that payer requires.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Zonda reemplaza los sistemas de cada financiador?",
        "Does Zonda replace each payer's systems?",
      ),
      answer: tr(
        locale,
        "No. Cada financiador puede mantener sus propios sistemas y procesos. Zonda crea la capa común que conecta esa diversidad.",
        "No. Each payer can keep its own systems and processes. Zonda creates the shared layer that connects that diversity.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué pasa si falta un requisito?",
        "What happens if a requirement is missing?",
      ),
      answer: tr(
        locale,
        "La prestación queda en borrador hasta completar lo necesario. La organización y el profesional ven la excepción en el momento, no después de facturar.",
        "The service stays in draft until what is needed is complete. The organization and the professional see the exception at the time, not after billing.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Sirve para un profesional que trabaja por su cuenta?",
        "Does it work for a professional who practices independently?",
      ),
      answer: tr(
        locale,
        "Sí. Un clínico también puede conectar los financiadores con los que trabaja y operar de la misma manera, sin depender de la red de una clínica.",
        "Yes. A clinician can also connect the payers they work with and operate the same way, without depending on a clinic's network.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Qué financiadores están soportados hoy?",
        "Which payers are supported today?",
      ),
      answer: (
        <Pending>
          {tr(
            locale,
            "LISTA A CONFIRMAR — el sitio actual menciona OSDE, Swiss Medical, PAMI y Galeno en el Portal Profesional",
            "LIST TO CONFIRM — the current site mentions OSDE, Swiss Medical, PAMI, and Galeno in the Professional Portal",
          )}
        </Pending>
      ),
    },
  ];
}

export default async function MultiPayerCarePage() {
  const locale = await getLocale();
  const description = pageDescription(locale);

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        backgroundSrc="/assets/bg/hero-common-bg.png"
        eyebrow={tr(locale, "Atención multi-financiador")}
        title={tr(
          locale,
          "Todos tus financiadores, una sola conexión",
          "All your payers, one connection",
        )}
        copy={description}
        primary={{
          label: tr(locale, "Hablá con nuestro equipo", "Talk to our team"),
          href: "/contact",
        }}
        mediaClassName="overflow-visible"
        media={
          <div className="flex h-auto w-full items-center justify-center px-2 pt-2 pb-4 lg:h-full lg:px-0 lg:pt-24">
            <Image
              src="/assets/solutions/multipayer/hero.png"
              alt={tr(
                locale,
                "Red de financiadores conectada a Zonda, con Omint, PAMI, OSDE, Sura, Medicus y Medifé",
                "Network of payers connected to Zonda, with Omint, PAMI, OSDE, Sura, Medicus, and Medifé",
              )}
              width={1448}
              height={1086}
              priority
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="h-auto w-full max-w-none lg:w-[88%]"
            />
          </div>
        }
      />

      <BenefitStories
        title={tr(
          locale,
          "Lo que tu organización necesita para operar con muchos financiadores.",
          "What your organization needs to work with many payers.",
        )}
        items={getBenefits(locale)}
      />

      <SplitFeature
        id="como-funciona"
        eyebrow={tr(locale, "El problema", "The problem")}
        title={tr(
          locale,
          "Cada financiador pide algo distinto. Tu organización no debería hablar con cada uno por separado.",
          "Each payer asks for something different. Your organization should not have to deal with each one separately.",
        )}
        copy={tr(
          locale,
          "Una clínica o una red convive con muchas obras sociales y prepagas. Eso hoy significa integraciones, autorizaciones y presentaciones distintas para cada una. La carga se multiplica en administración y también en cada profesional.",
          "A clinic or a network works with many health plans. Today that means different integrations, authorizations, and submissions for each one. The load multiplies in administration and for every professional.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/multipayer/feature-2.png"
            alt={tr(
              locale,
              "Profesional rodeado de documentación, medicación, sedes, turnos, vacunas y mensajes, con algunas integraciones sin resolver",
              "Professional surrounded by documentation, medication, sites, appointments, vaccines, and messages, with some integrations still unresolved",
            )}
          />
        }
      />

      <SplitFeature
        eyebrow={tr(locale, "Para la organización", "For the organization")}
        title={tr(
          locale,
          "Conectá los financiadores una sola vez",
          "Connect the payers once",
        )}
        copy={tr(
          locale,
          "La organización da de alta sus financiadores en Zonda. A partir de ahí, sedes y profesionales operan sobre esa conexión. Cada financiador conserva sus propios sistemas. Elegibilidad, autorizaciones, nomencladores, documentación, frecuencias y validaciones quedan del lado de Zonda.",
          "The organization registers its payers in Zonda. From then on, sites and professionals operate on that connection. Each payer keeps its own systems. Eligibility, authorizations, fee schedules, documentation, frequencies, and validations stay on Zonda's side.",
        )}
        mediaSide="left"
        media={
          <FeatureShot
            src="/assets/solutions/multipayer/feature-1.png"
            alt={tr(
              locale,
              "Zonda en el centro de una red de datos clínicos: historia clínica, equipo, sedes, vacunas, laboratorio, medicación y estudios",
              "Zonda at the center of a clinical data network: medical record, team, sites, vaccines, lab, medication, and studies",
            )}
          />
        }
      />

      <SplitFeature
        eyebrow={tr(locale, "Para el profesional", "For the professional")}
        title={tr(
          locale,
          "Quien atiende registra una sola vez",
          "Whoever delivers care records it once",
        )}
        copy={tr(
          locale,
          "El clínico no entra a un portal distinto por financiador. Documenta la atención y Zonda muestra solo lo que falta para esa cobertura. La conexión ya la hizo la organización. Si trabaja por su cuenta, puede conectar sus financiadores del mismo modo.",
          "The clinician does not log in to a different portal for each payer. They document the visit and Zonda shows only what is missing for that coverage. The organization already made the connection. If they practice independently, they can connect their payers the same way.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/multipayer/feature-3.png"
            alt={tr(
              locale,
              "La Dra. Ferrari registra signos vitales desde el celular, con PAMI conectado y la factura lista",
              "Dr. Ferrari records vital signs from her phone, with PAMI connected and the invoice ready",
            )}
          />
        }
      />

      <section className="px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="relative flex min-h-[640px] flex-col overflow-hidden rounded-[1.75rem] bg-[#071a3a] px-6 pt-14 text-center sm:px-12 sm:pt-16 lg:min-h-[760px] lg:px-16 lg:pt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              {tr(locale, "Validación en origen", "Validation at the source")}
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
              {tr(
                locale,
                "La red ve lo que falta antes de cerrar",
                "The network sees what is missing before close",
              )}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              {tr(
                locale,
                "Cuando un profesional registra una prestación, Zonda identifica el financiador de la organización, aplica sus reglas y deja la atención en borrador si falta un requisito. Administración ve el mismo estado.",
                "When a professional records a service, Zonda identifies the organization's payer, applies its rules, and leaves the visit in draft if a requirement is missing. Administration sees the same status.",
              )}
            </p>
            <div className="mx-auto mt-auto w-full max-w-7xl pt-10 sm:pt-14">
              <Image
                src="/assets/solutions/multipayer/dashboard-multifinanciador.png"
                alt={tr(
                  locale,
                  "Vista de la prestación #4201 con cobertura identificada, reglas aplicadas, atención registrada y requisitos validados antes de cerrar y enviar al ciclo de ingresos",
                  "View of service #4201 with coverage identified, rules applied, the visit recorded, and requirements validated before closing and sending it to the revenue cycle",
                )}
                width={1668}
                height={943}
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <FaqList items={getFaqItems(locale)} />

      <CtaBanner
        title={tr(
          locale,
          "Un solo proceso para todos tus financiadores",
          "One process for all your payers",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
