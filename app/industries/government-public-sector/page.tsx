import type { Metadata } from "next";
import Image from "next/image";

import { IndustryProducts } from "@/components/industries/IndustryProducts";
import {
  BenefitStories,
  FeatureShot,
  SectionIntro,
  SplitFeature,
  UseCaseHero,
} from "@/components/use-cases/UseCasePrimitives";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";
import { shareImage } from "@/lib/share-image";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = tr(
    locale,
    "Gobiernos y sector público",
    "Government and public sector",
  );
  const description = tr(
    locale,
    "Infraestructura digital para que provincias, municipios y obras sociales provinciales operen un sistema de salud conectado.",
    "Digital infrastructure so provinces, municipalities, and provincial health plans can run a connected health system.",
  );

  return {
    title,
    description,
    alternates: { canonical: "/industries/government-public-sector" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/industries/government-public-sector",
      locale: locale === "en" ? "en_US" : "es_AR",
      images: [shareImage],
    },
  };
}

function FeatureDetails({ items }: { items: string[][] }) {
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

const benefitImageSizes =
  "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

function proposal(locale: Locale) {
  return [
    {
      title: tr(
        locale,
        "Conectamos lo que ya existe",
        "We connect what already exists",
      ),
      copy: tr(
        locale,
        "Unimos historias clínicas dispersas entre hospitales, CAPS, laboratorios y financiadores, sin reemplazar los sistemas.",
        "We join scattered medical records across hospitals, CAPS, laboratories, and payers, without replacing the systems.",
      ),
      src: "/assets/industries/government-public-sector/benefit-1.png",
      alt: tr(
        locale,
        "Eslabones de una cadena unidos, ilustración de sistemas ya existentes conectados a Zonda",
        "Links of a chain joined together, an illustration of existing systems connected to Zonda",
      ),
    },
    {
      title: tr(locale, "Digitalizamos lo que falta", "We digitize what is missing"),
      copy: tr(
        locale,
        "Incorporamos CAPS, profesionales y procesos que todavía se consolidan a mano.",
        "We bring in CAPS, professionals, and processes that are still consolidated by hand.",
      ),
      src: "/assets/industries/government-public-sector/benefit-2.png",
      alt: tr(
        locale,
        "Documentos en papel que pasan a una historia clínica digital en una computadora",
        "Paper documents becoming a digital medical record on a computer",
      ),
    },
    {
      title: tr(
        locale,
        "Convertimos datos en capacidad de mando",
        "We turn data into the ability to direct",
      ),
      copy: tr(
        locale,
        "Analítica, automatización y agentes para que auditorías, derivaciones y autorizaciones no consuman a los equipos.",
        "Analytics, automation, and agents so audits, referrals, and authorizations do not consume the teams.",
      ),
      src: "/assets/industries/government-public-sector/benefit-3.png",
      alt: tr(
        locale,
        "Una mano organiza documentos en un archivo, ilustración de capacidad de mando sobre los datos de la red",
        "A hand organizing documents in a file, an illustration of the ability to direct the network's data",
      ),
    },
  ];
}

export default async function GovernmentPublicSectorPage() {
  const locale = await getLocale();

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        title={tr(
          locale,
          "La infraestructura digital para operar un sistema de salud conectado",
          "The digital infrastructure to run a connected health system",
        )}
        copy={tr(
          locale,
          "Soluciones para gobiernos provinciales, municipios y obras sociales provinciales.",
          "Solutions for provincial governments, municipalities, and provincial health plans.",
        )}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        mediaClassName="overflow-visible"
        media={
          <div className="relative w-full px-4 pb-6 lg:h-full lg:px-0 lg:pb-0">
            <Image
              src="/assets/industries/government-public-sector/rosada.png"
              alt={tr(
                locale,
                "Ilustración de la Casa Rosada con la bandera argentina",
                "Illustration of the Casa Rosada with the Argentine flag",
              )}
              width={1619}
              height={972}
              priority
              sizes="(min-width: 1024px) 90vw, 100vw"
              className="absolute bottom-0 left-1/2 h-auto w-[min(784px,116%)] max-w-none -translate-x-1/2 translate-y-[12%] sm:w-[min(896px,104%)] md:h-[90%] md:w-auto lg:left-[-6rem] lg:h-auto lg:w-[min(992px,65.6vw)] lg:translate-x-0 max-lg:static max-lg:inset-auto max-lg:mx-auto max-lg:block max-lg:h-auto max-lg:w-full max-lg:max-w-full max-lg:translate-none max-lg:object-contain"
            />
          </div>
        }
      />

      <BenefitStories
        title={tr(
          locale,
          "Conectar. Digitalizar. Gobernar.",
          "Connect. Digitize. Govern.",
        )}
        copy={tr(
          locale,
          "La salud pública funciona como una red. Sus sistemas, todavía no.",
          "Public health works as a network. Its systems do not yet.",
        )}
        items={proposal(locale).map((item) => ({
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

      <section className="px-6 pt-16 sm:px-10 sm:pt-20 lg:px-16 lg:pt-24">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            title={tr(
              locale,
              "Poné a Zonda a trabajar para el beneficio de la Gente",
              "Put Zonda to work for the benefit of the people",
            )}
            copy={tr(
              locale,
              "Provincias conectan la red y recuperan recursos. Los municipios digitalizan hospitales y CAPS. Las obras sociales provinciales controlan prestaciones, autorizaciones y gasto.",
              "Provinces connect the network and recover resources. Municipalities digitize hospitals and CAPS. Provincial health plans control services, authorizations, and spend.",
            )}
            className="max-w-4xl"
            titleClassName="text-5xl sm:text-6xl"
          />
        </div>
      </section>

      <SplitFeature
        id="red-interoperable"
        title={tr(
          locale,
          "Conectamos la información sanitaria sin reemplazar lo que ya funciona.",
          "We connect health information without replacing what already works.",
        )}
        copy={tr(
          locale,
          "Hospitales, CAPS, laboratorios, farmacias y obras sociales se suman a la misma red. Cada integración agrega información.",
          "Hospitals, CAPS, laboratories, pharmacies, and health plans join the same network. Each integration adds information.",
        )}
        media={
          <FeatureShot
            src="/assets/industries/government-public-sector/feature-1.png"
            alt={tr(
              locale,
              "Hospitales, CAPS, laboratorios, farmacias y obras sociales conectados a un nodo central Zonda, con una historia clínica unificada.",
              "Hospitals, CAPS, laboratories, pharmacies, and health plans connected to a central Zonda node, with a unified medical record.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            [
              tr(locale, "Interoperabilidad", "Interoperability"),
              tr(
                locale,
                "HL7, FHIR, APIs y otras fuentes conectadas a una misma red.",
                "HL7, FHIR, APIs, and other sources connected to one network.",
              ),
            ],
            [
              tr(
                locale,
                "Una identidad para cada paciente",
                "One identity for every patient",
              ),
              tr(
                locale,
                "La información de una persona se relaciona aunque provenga de distintos efectores.",
                "A person's information is related even when it comes from different care sites.",
              ),
            ],
            [
              tr(locale, "Historia longitudinal", "Longitudinal history"),
              tr(
                locale,
                "El contexto clínico queda disponible para los actores autorizados de la red.",
                "Clinical context stays available to the authorized parties in the network.",
              ),
            ],
          ]}
        />
      </SplitFeature>

      <SplitFeature
        id="digitalizacion"
        title={tr(
          locale,
          "Donde todavía no hay tecnología, Zonda la provee.",
          "Where there is still no technology, Zonda provides it.",
        )}
        copy={tr(
          locale,
          "Digitalizamos donde hace falta e integramos desde el primer día.",
          "We digitize where it is needed and integrate from day one.",
        )}
        mediaSide="left"
        media={
          <FeatureShot
            src="/assets/industries/government-public-sector/feature-2.png"
            alt={tr(
              locale,
              "Historia clínica de un CAPS junto a una derivación con prioridad, asignación y contrarreferencia.",
              "Medical record from a CAPS next to a referral with priority, assignment, and counter-referral.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            [
              tr(locale, "CAPS y efectores", "CAPS and care sites"),
              tr(
                locale,
                "Historia clínica, admisión, turnos, prestaciones, farmacia, enfermería y app profesional.",
                "Medical record, admission, appointments, services, pharmacy, nursing, and a professional app.",
              ),
            ],
            [
              tr(locale, "Derivaciones trazables", "Traceable referrals"),
              tr(
                locale,
                "Solicitud, documentación, priorización, seguimiento y contrarreferencia al equipo de origen.",
                "Request, documentation, prioritization, follow-up, and counter-referral to the originating team.",
              ),
            ],
          ]}
        />
      </SplitFeature>

      <SplitFeature
        id="centro-de-comando"
        title={tr(
          locale,
          "Saber qué está pasando. Antes de tener que preguntar.",
          "Know what is happening. Before you have to ask.",
        )}
        media={
          <FeatureShot
            src="/assets/industries/government-public-sector/feature-3.png"
            alt={tr(
              locale,
              "Centro de comando de una red sanitaria: demanda, ocupación, gasto en medicamentos, población y una alerta de saturación.",
              "Command center of a health network: demand, occupancy, medication spend, population, and a saturation alert.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            [
              tr(locale, "Operación", "Operations"),
              tr(
                locale,
                "Demanda, ocupación, turnos, producción y derivaciones.",
                "Demand, occupancy, appointments, output, and referrals.",
              ),
            ],
            [
              tr(locale, "Recursos", "Resources"),
              tr(
                locale,
                "Gasto, medicamentos, prestaciones y recupero.",
                "Spend, medications, services, and recovery.",
              ),
            ],
            [
              tr(locale, "Población y alertas", "Population and alerts"),
              tr(
                locale,
                "Crónicos, riesgo, territorio, saturación y anomalías.",
                "Chronic conditions, risk, territory, saturation, and anomalies.",
              ),
            ],
          ]}
        />
        <blockquote className="mt-8 max-w-lg border-l-2 border-secondary pl-4">
          <p className="font-display text-lg font-medium leading-snug tracking-[-0.02em]">
            {tr(
              locale,
              "“¿Qué hospitales aumentaron más su gasto en medicamentos este trimestre y qué explica el desvío?”",
              "“Which hospitals increased medication spend the most this quarter, and what explains the deviation?”",
            )}
          </p>
          <footer className="mt-3 text-sm text-muted-foreground">
            {tr(
              locale,
              "Zonda AI responde sobre la información de la red.",
              "Zonda AI answers over the network's information.",
            )}
          </footer>
        </blockquote>
      </SplitFeature>

      <SplitFeature
        id="auditoria"
        title={tr(
          locale,
          "Controlar prestaciones. Recuperar recursos.",
          "Control services. Recover resources.",
        )}
        copy={tr(
          locale,
          "Un primer circuito permite medir el retorno antes de escalar.",
          "A first workflow lets you measure the return before you scale.",
        )}
        mediaSide="left"
        media={
          <FeatureShot
            src="/assets/industries/government-public-sector/feature-4.png"
            alt={tr(
              locale,
              "Circuito de recupero: una prestación detectada, su documentación, la factura y el seguimiento del cobro.",
              "Recovery workflow: a detected service, its documentation, the invoice, and collection follow-up.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            [
              tr(locale, "Sector público prestador", "Public sector as provider"),
              tr(
                locale,
                "Detectar cobertura recuperable, documentar, facturar y seguir el cobro.",
                "Detect recoverable coverage, document, bill, and follow collection.",
              ),
            ],
            [
              tr(
                locale,
                "Financiadores y obras sociales",
                "Payers and health plans",
              ),
              tr(
                locale,
                "Validar con reglas, detectar duplicados y priorizar la auditoría humana.",
                "Validate with rules, detect duplicates, and prioritize human audit.",
              ),
            ],
          ]}
        />
        <p className="mt-8 font-display text-5xl font-semibold tracking-[-0.04em] text-primary">
          −60%
        </p>
        <p className="mt-2 max-w-xs text-sm font-semibold">
          {tr(
            locale,
            "en costos de auditoría prestacional",
            "in service-audit costs",
          )}
        </p>
        <p className="mt-1 max-w-sm text-sm leading-6 text-muted-foreground">
          {tr(
            locale,
            "Resultado reportado en una implementación con una red de salud pública de Argentina.",
            "Result reported in an implementation with a public health network in Argentina.",
          )}
        </p>
      </SplitFeature>

      <SplitFeature
        id="salud-poblacional"
        title={tr(
          locale,
          "Pasar de atender episodios a gestionar poblaciones.",
          "Move from treating episodes to managing populations.",
        )}
        copy={tr(
          locale,
          "Ejemplo con diabetes: de los pacientes identificados al seguimiento de resultados.",
          "Example with diabetes: from identified patients to outcome follow-up.",
        )}
        media={
          <FeatureShot
            src="/assets/industries/government-public-sector/feature-5.png"
            alt={tr(
              locale,
              "Cohorte de diabetes con controles pendientes, un laboratorio fuera de rango y la prioridad de atención.",
              "Diabetes cohort with pending checkups, an out-of-range laboratory result, and care priority.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            [
              tr(locale, "Pacientes y controles", "Patients and checkups"),
              tr(
                locale,
                "Pacientes identificados y controles pendientes.",
                "Identified patients and pending checkups.",
              ),
            ],
            [
              tr(locale, "Riesgo y prioridad", "Risk and priority"),
              tr(
                locale,
                "Laboratorios fuera de rango y prioridad de atención.",
                "Out-of-range laboratory results and care priority.",
              ),
            ],
            [
              tr(locale, "Seguimiento", "Follow-up"),
              tr(
                locale,
                "Contacto del equipo y medición de resultados.",
                "Team outreach and outcome measurement.",
              ),
            ],
          ]}
        />
        <p className="mt-6 max-w-lg text-sm leading-6 text-muted-foreground">
          {tr(
            locale,
            "El mismo circuito aplica a hipertensión, enfermedad cardiovascular, EPOC, materno-infantil y adultos mayores.",
            "The same workflow applies to hypertension, cardiovascular disease, COPD, maternal and child health, and older adults.",
          )}
        </p>
      </SplitFeature>

      <SplitFeature
        id="obra-social"
        title={tr(
          locale,
          "Afiliados, prestadores y prestaciones sobre la misma red.",
          "Members, providers, and services on the same network.",
        )}
        copy={tr(
          locale,
          "Una red transaccional trazable para toda la relación prestacional.",
          "A traceable transactional network for the entire service relationship.",
        )}
        mediaSide="left"
        media={
          <FeatureShot
            src="/assets/industries/government-public-sector/feature-6.png"
            alt={tr(
              locale,
              "Vista de una obra social provincial: padrón de afiliados, cartilla de prestadores, una autorización y el costo por patología.",
              "View of a provincial health plan: member roster, provider directory, an authorization, and cost per condition.",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            [
              tr(locale, "Afiliados", "Members"),
              tr(
                locale,
                "Padrón, elegibilidad y cobertura.",
                "Roster, eligibility, and coverage.",
              ),
            ],
            [
              tr(locale, "Prestadores", "Providers"),
              tr(
                locale,
                "Registro, cartilla y convenios.",
                "Registry, directory, and agreements.",
              ),
            ],
            [
              tr(locale, "Autorizaciones", "Authorizations"),
              tr(
                locale,
                "Prácticas, internaciones, medicamentos y alto costo.",
                "Procedures, admissions, medications, and high-cost care.",
              ),
            ],
            [
              tr(locale, "Auditoría y gasto", "Audit and spend"),
              tr(
                locale,
                "Reglas, débitos, costo por afiliado y cohortes de alto costo.",
                "Rules, denials, cost per member, and high-cost cohorts.",
              ),
            ],
          ]}
        />
      </SplitFeature>

      <IndustryProducts
        title={tr(
          locale,
          "Una vez conectados los datos, la inteligencia puede trabajar.",
          "Once the data is connected, intelligence can get to work.",
        )}
        subtitle={tr(
          locale,
          "Agentes con contexto de la red y revisión humana en las decisiones sensibles.",
          "Agents with network context and human review on sensitive decisions.",
        )}
        keys={[
          "fraud-risk-prevention",
          "multi-payer-care",
          "ai-agents",
          "population-segmentation",
        ]}
      />

      <CtaBanner
        title={tr(
          locale,
          "Empezá por un problema concreto.",
          "Start with a concrete problem.",
        )}
        subtitle={tr(
          locale,
          "Identificamos en 30 minutos dónde hay mayor oportunidad de integrar, automatizar o recuperar recursos.",
          "In 30 minutes we identify where the greatest opportunity is to integrate, automate, or recover resources.",
        )}
        buttonText={tr(locale, "Conectar mi red", "Connect my network")}
      />
    </main>
  );
}
