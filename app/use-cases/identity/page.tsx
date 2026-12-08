import type { Metadata } from "next";
import Image from "next/image";
import { Building2, KeyRound, ShieldCheck } from "lucide-react";

import {
  BenefitStories,
  CapabilityGrid,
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
    "Identidad de pacientes, profesionales y organizaciones",
    "Identity for patients, professionals, and organizations",
  );
}

function pageDescription(locale: Locale) {
  return tr(
    locale,
    "Una identidad confiable para pacientes, profesionales y organizaciones, con la estructura, los roles y los permisos que necesita cada operación de salud.",
    "A reliable identity for patients, professionals, and organizations, with the structure, roles, and permissions each healthcare operation needs.",
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = pageTitle(locale);
  const description = pageDescription(locale);

  return {
    title,
    description,
    alternates: { canonical: "/use-cases/identity" },
    openGraph: {
      title: `${title} | Zonda`,
      description,
      url: "/use-cases/identity",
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
      title: tr(locale, "Pacientes sin duplicados", "Patients without duplicates"),
      copy: tr(
        locale,
        "El mismo paciente registrado en un hospital, laboratorio y financiador se reconoce como una sola persona.",
        "The same patient registered at a hospital, a lab, and a payer is recognized as one person.",
      ),
      media: (
        <Image
          src="/assets/solutions/identity/benefit-1.png"
          alt={tr(
            locale,
            "Perfil único de una paciente conectado a familiares, pagos, turnos, ubicación, estudios y atención médica",
            "A patient's single profile connected to family, payments, appointments, location, studies, and medical care",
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
        "Profesionales con perfil propio",
        "Professionals with their own profile",
      ),
      copy: tr(
        locale,
        "Matrícula, especialidades y vínculos de trabajo en un perfil que acompaña al profesional entre organizaciones.",
        "License, specialties, and work relationships in a profile that follows the professional across organizations.",
      ),
      media: (
        <Image
          src="/assets/solutions/identity/benefit-2.png"
          alt={tr(
            locale,
            "Perfil profesional con matrícula 12331 verificada: Juan Dumas, médico clínico, Guatemala 4953",
            "Professional profile with verified license 12331: Juan Dumas, general practitioner, Guatemala 4953",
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
        "Organizaciones modeladas como son",
        "Organizations modeled as they are",
      ),
      copy: tr(
        locale,
        "Holdings, entidades jurídicas, sedes, servicios y equipos representados con su jerarquía real.",
        "Holding companies, legal entities, sites, services, and teams represented with their real hierarchy.",
      ),
      media: (
        <Image
          src="/assets/solutions/identity/benefit-3.png"
          alt={tr(
            locale,
            "Una organización conectada a sus sedes: hospitales, centros de salud, atención domiciliaria y ambulancias",
            "An organization connected to its sites: hospitals, health centers, home care, and ambulances",
          )}
          fill
          className="object-cover"
          sizes={benefitImageSizes}
        />
      ),
    },
  ];
}

function getCapabilities(locale: Locale) {
  return [
    {
      title: tr(
        locale,
        "Modelo de organizaciones vía API",
        "Organization model via API",
      ),
      icon: Building2,
    },
    { title: "OAuth 2.0", icon: KeyRound },
    {
      title: tr(locale, "Fraude", "Fraud"),
      href: "/use-cases/fraud-risk-prevention",
      icon: ShieldCheck,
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

function getFaqItems(locale: Locale) {
  return [
    {
      question: tr(
        locale,
        "¿Qué es la identidad unificada en salud?",
        "What is unified identity in healthcare?",
      ),
      answer: tr(
        locale,
        "Es tener un registro único y confiable para cada paciente, profesional y organización, aunque sus datos provengan de sistemas distintos.",
        "It means one reliable record for each patient, professional, and organization, even when their data comes from different systems.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Cómo evita Zonda los pacientes duplicados?",
        "How does Zonda avoid duplicate patients?",
      ),
      answer: tr(
        locale,
        "Relaciona identificadores y datos demográficos entre fuentes para construir un registro longitudinal y señalar inconsistencias que requieren revisión.",
        "It relates identifiers and demographic data across sources to build a longitudinal record and flag inconsistencies that need review.",
      ),
    },
    {
      question: tr(
        locale,
        "¿Puedo gestionar identidades de forma programática?",
        "Can I manage identities programmatically?",
      ),
      answer: tr(
        locale,
        "Sí. Podés crear organizaciones, asignar roles y gestionar permisos desde la API.",
        "Yes. You can create organizations, assign roles, and manage permissions from the API.",
      ),
    },
  ];
}

export default async function IdentityPage() {
  const locale = await getLocale();
  const description = pageDescription(locale);

  return (
    <main lang={locale} className="overflow-hidden bg-background text-foreground">
      <UseCaseHero
        title={tr(
          locale,
          "Una identidad confiable para cada paciente, profesional y organización",
          "A reliable identity for every patient, professional, and organization",
        )}
        copy={description}
        primary={{ label: tr(locale, "Hablemos", "Let's talk"), href: "/contact" }}
        media={
          <div className="flex h-auto w-full items-center justify-center px-4 pt-2 pb-6 lg:h-full lg:px-6 lg:pt-20">
            <Image
              src="/assets/solutions/identity/hero.png"
              alt={tr(
                locale,
                "Perfil examinado con lupa junto a una credencial con huella digital",
                "A profile examined with a magnifying glass next to a credential with a fingerprint",
              )}
              width={1172}
              height={1080}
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
          "Cada persona, una identidad que se sostiene en toda la operación.",
          "Every person, an identity that holds across the operation.",
        )}
        copy={tr(
          locale,
          "Cuando los datos dejan de duplicarse, cada equipo puede trabajar sobre el mismo paciente, profesional u organización, con contexto y permisos consistentes.",
          "When data stops being duplicated, each team can work on the same patient, professional, or organization, with consistent context and permissions.",
        )}
        items={getBenefits(locale)}
      />

      <SplitFeature
        title={tr(locale, "Identidad de pacientes", "Patient identity")}
        copy={tr(
          locale,
          "Una atención segura empieza por saber que la información pertenece a la persona correcta, aunque haya pasado por varios sistemas y momentos de atención.",
          "Safe care starts by knowing the information belongs to the right person, even when it has passed through several systems and moments of care.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/identity/feature-1.png"
            alt={tr(
              locale,
              "Paciente con identidad verificada junto a su documento nacional de identidad argentino",
              "Patient with a verified identity next to their Argentine national ID",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Relacioná identidades entre fuentes",
                "Link identities across sources",
              ),
              copy: tr(
                locale,
                "Documento, datos demográficos y cobertura para reconocer a la misma persona.",
                "ID document, demographic data, and coverage to recognize the same person.",
              ),
            },
            {
              title: tr(
                locale,
                "Conservá una historia longitudinal",
                "Keep a longitudinal record",
              ),
              copy: tr(
                locale,
                "La información clínica y operativa se acumula sobre un único registro de paciente.",
                "Clinical and operational information accumulates on a single patient record.",
              ),
            },
            {
              title: tr(locale, "Auditá cada acceso", "Audit every access"),
              copy: tr(
                locale,
                "Consentimientos y accesos vinculados al paciente para saber quién consultó o modificó información.",
                "Consents and access tied to the patient so you know who viewed or changed information.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(locale, "Identidad de profesionales", "Professional identity")}
        mediaSide="left"
        copy={tr(
          locale,
          "El perfil profesional no debería reconstruirse en cada alta. Zonda conserva las credenciales y los vínculos que permiten a cada organización operar con confianza.",
          "A professional profile should not be rebuilt at every onboarding. Zonda keeps the credentials and relationships that let each organization operate with confidence.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/identity/feature-2.png"
            alt={tr(
              locale,
              "Perfil de profesional con matrícula 12331 y datos verificados: Juan Dumas, médico clínico, Guatemala 4953",
              "Professional profile with license 12331 and verified details: Juan Dumas, general practitioner, Guatemala 4953",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Un perfil profesional completo",
                "A complete professional profile",
              ),
              copy: tr(
                locale,
                "Matrícula, especialidades y credenciales reunidas en una misma identidad.",
                "License, specialties, and credentials gathered in one identity.",
              ),
            },
            {
              title: tr(
                locale,
                "Vínculos que reflejan la realidad",
                "Relationships that reflect reality",
              ),
              copy: tr(
                locale,
                "Un profesional puede trabajar con múltiples organizaciones y financiadores sin perder su contexto.",
                "A professional can work with multiple organizations and payers without losing their context.",
              ),
            },
            {
              title: tr(locale, "Altas más simples", "Simpler onboarding"),
              copy: tr(
                locale,
                "Cada organización puede usar la identidad existente como base para habilitar y gestionar su relación laboral.",
                "Each organization can use the existing identity as the base to enable and manage its employment relationship.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <SplitFeature
        title={tr(
          locale,
          "Identidad de organizaciones y accesos",
          "Organization identity and access",
        )}
        copy={tr(
          locale,
          "La estructura de una organización define quién puede hacer qué, dónde y sobre qué información. Zonda la modela para que los permisos acompañen la operación real.",
          "An organization's structure defines who can do what, where, and on which information. Zonda models it so permissions follow the real operation.",
        )}
        media={
          <FeatureShot
            src="/assets/solutions/identity/feature-3.png"
            alt={tr(
              locale,
              "Gestión de integrantes de una clínica con roles como Director Médico, Médico, Enfermería, Administración y Auditor, y su estado de acceso",
              "Management of a clinic's members with roles such as Medical Director, Physician, Nursing, Administration, and Auditor, and their access status",
            )}
          />
        }
      >
        <FeatureDetails
          items={[
            {
              title: tr(
                locale,
                "Modelá tu estructura real",
                "Model your real structure",
              ),
              copy: tr(
                locale,
                "Holding, entidades, sedes, servicios y equipos en una misma jerarquía.",
                "Holding company, entities, sites, services, and teams in one hierarchy.",
              ),
            },
            {
              title: tr(locale, "Gestioná cada alta", "Manage every onboarding"),
              copy: tr(
                locale,
                "Legajo, matrícula y alertas de vencimiento para cada integrante del equipo.",
                "Employee record, license, and expiration alerts for each team member.",
              ),
            },
            {
              title: tr(locale, "Asigná con contexto", "Assign with context"),
              copy: tr(
                locale,
                "Disponibilidad y asignaciones por sede, zona y especialidad, con historial de cambios.",
                "Availability and assignments by site, area, and specialty, with a history of changes.",
              ),
            },
            {
              title: tr(
                locale,
                "Definí permisos precisos",
                "Define precise permissions",
              ),
              copy: tr(
                locale,
                "Accesos por rol y sede, con auditoría de quién hizo qué y cuándo.",
                "Access by role and site, with an audit of who did what and when.",
              ),
            },
            {
              title: tr(locale, "Conectá aplicaciones", "Connect applications"),
              copy: tr(
                locale,
                "OAuth 2.0 para herramientas propias y de terceros que necesitan operar de forma segura.",
                "OAuth 2.0 for your own tools and third-party tools that need to operate securely.",
              ),
            },
          ]}
        />
      </SplitFeature>

      <CapabilityGrid
        title={tr(
          locale,
          "Una identidad preparada para integrarse",
          "An identity ready to integrate",
        )}
        items={getCapabilities(locale)}
      />

      <FaqList items={getFaqItems(locale)} />

      <CtaBanner
        title={tr(
          locale,
          "Dale a tu operación una identidad confiable",
          "Give your operation a reliable identity",
        )}
        buttonText={tr(locale, "Hablá con nuestro equipo", "Talk to our team")}
      />
    </main>
  );
}
