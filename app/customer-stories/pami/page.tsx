import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  CircleCheck,
  Link2Off,
  RefreshCw,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

import { StorySheet } from "@/components/customer-stories/StorySheet";
import { testimonials } from "@/components/testimonials/stories";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { cn } from "@/components/ui/utils";
import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";

function storyTitle(locale: Locale, id: string, title: string) {
  const english: Record<string, string> = {
    interdom: "Interdom transforms its organization and runs more efficiently",
    ams: "From a fragmented operation to a revenue cycle connected end to end",
    pami: "When systems fail, care should not stop",
  };

  return tr(locale, title, english[id]);
}

function recordedItems(locale: Locale) {
  return [
    tr(
      locale,
      "La identidad del paciente y del profesional.",
      "The identity of the patient and of the professional.",
    ),
    tr(
      locale,
      "La ubicación, la fecha y la duración de la atención.",
      "The location, date, and duration of the care.",
    ),
    tr(
      locale,
      "La evolución clínica, las observaciones y los signos vitales.",
      "The clinical progress note, observations, and vital signs.",
    ),
    tr(locale, "Las prestaciones realizadas.", "The services delivered."),
    tr(
      locale,
      "La cobertura y las condiciones aplicables.",
      "The coverage and the applicable conditions.",
    ),
    tr(
      locale,
      "La evidencia que respalda la atención.",
      "The evidence that supports the care.",
    ),
  ];
}

function consequenceItems(locale: Locale) {
  return [
    tr(
      locale,
      "Dedicar tiempo a reclamos administrativos.",
      "Spending time on administrative claims.",
    ),
    tr(
      locale,
      "Volver al domicilio del paciente para completar un registro.",
      "Returning to the patient's home to complete a record.",
    ),
    tr(
      locale,
      "Reorganizar la agenda por un problema ajeno a la atención.",
      "Reorganizing the schedule because of a problem that has nothing to do with the care.",
    ),
    tr(
      locale,
      "Enfrentar incertidumbre sobre el cobro de un trabajo ya hecho.",
      "Facing uncertainty about payment for work already done.",
    ),
  ];
}

function layerItems(locale: Locale) {
  return [
    tr(locale, "Datos clínicos", "Clinical data"),
    tr(locale, "Identidad y evidencia", "Identity and evidence"),
    tr(locale, "Reglas y validaciones", "Rules and validations"),
    tr(locale, "Automatización"),
  ];
}

function stateItems(locale: Locale) {
  return [
    {
      term: tr(locale, "Registrada en Zonda", "Recorded in Zonda"),
      detail: tr(
        locale,
        "La visita y su evidencia existen, esté o no disponible el financiador.",
        "The visit and its evidence exist, whether or not the payer is available.",
      ),
    },
    {
      term: tr(locale, "Sincronización pendiente", "Pending sync"),
      detail: tr(
        locale,
        "Zonda vuelve a intentar la operación cuando el sistema externo responde.",
        "Zonda tries the operation again when the external system responds.",
      ),
    },
    {
      term: tr(locale, "Aceptada por el financiador", "Accepted by the payer"),
      detail: tr(
        locale,
        "El financiador reconoció la prestación.",
        "The payer recognized the service.",
      ),
    },
    {
      term: tr(locale, "Liquidación", "Settlement"),
      detail: tr(
        locale,
        "El paso económico posterior. Queda separado de la aceptación.",
        "The later financial step. It stays separate from acceptance.",
      ),
    },
  ];
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const proseLink = cn(
  "font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground",
  focusRing,
);

const articleBody =
  "mx-auto max-w-2xl space-y-6 text-lg leading-8 text-foreground/85 [&_h2]:!mt-16 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-[-0.03em] [&_h2]:text-foreground sm:[&_h2]:text-3xl [&_strong]:font-semibold [&_strong]:text-foreground";

const sitioAndinoUrl =
  "https://www.sitioandino.com.ar/salud/alerta-pami-se-cayo-el-sistema-y-los-medicos-advierten-el-colapso-la-atencion-n5732849";

function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex justify-center py-3 text-muted-foreground">
      <ArrowDown className="size-4" />
    </div>
  );
}

function FlowCard({
  icon: Icon,
  title,
  copy,
  tone = "default",
  iconClassName,
}: {
  icon?: LucideIcon;
  title: string;
  copy?: string;
  tone?: "default" | "danger";
  iconClassName?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border px-4 py-5 text-center",
        tone === "danger"
          ? "border-[#f0d4d4] bg-[#fdf2f2]"
          : "border-border bg-background",
      )}
    >
      {Icon ? (
        <Icon
          aria-hidden="true"
          className={cn(
            "mx-auto size-5",
            tone === "danger" ? "text-[#9f2f2f]" : "text-foreground",
            iconClassName,
          )}
        />
      ) : null}
      <p
        className={cn(
          "font-display text-base font-semibold leading-snug",
          Icon && "mt-3",
        )}
      >
        {title}
      </p>
      {copy ? (
        <p className="mt-1 text-sm leading-5 text-muted-foreground">{copy}</p>
      ) : null}
    </div>
  );
}

function ComparisonDiagram({ locale }: { locale: Locale }) {
  return (
    <figure className="mx-auto mt-10 max-w-2xl">
      <div className="grid gap-6">
        <section
          aria-labelledby="modelo-tradicional"
          className="rounded-lg border border-border p-4 sm:p-5"
        >
          <h3
            id="modelo-tradicional"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
          >
            {tr(locale, "Modelo tradicional", "Traditional model")}
          </h3>
          <ol className="mt-4">
            <li>
              <FlowCard
                icon={Stethoscope}
                title={tr(locale, "Profesional de la salud", "Health professional")}
              />
              <FlowArrow />
            </li>
            <li>
              <FlowCard
                tone="danger"
                icon={Link2Off}
                title={tr(
                  locale,
                  "Sistema del financiador no disponible",
                  "Payer system unavailable",
                )}
              />
              <FlowArrow />
            </li>
            <li>
              <FlowCard
                title={tr(locale, "Interrupción del proceso", "Process interrupted")}
                copy={tr(
                  locale,
                  "Reclamos, registros pendientes y posible incertidumbre de cobro.",
                  "Claims, pending records, and possible uncertainty about payment.",
                )}
              />
            </li>
          </ol>
        </section>

        <section
          aria-labelledby="modelo-zonda"
          className="rounded-lg border border-border p-4 sm:p-5"
        >
          <h3
            id="modelo-zonda"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
          >
            {tr(locale, "Modelo Zonda", "Zonda model")}
          </h3>
          <ol className="mt-4">
            <li>
              <FlowCard
                icon={Stethoscope}
                title={tr(locale, "Profesional de la salud", "Health professional")}
              />
              <FlowArrow />
            </li>
            <li>
              <div className="rounded-lg border border-[#d5e4f5] bg-[#eef4fb] px-4 py-5 text-center">
                <p className="font-display text-xl font-semibold text-primary">
                  Zonda
                </p>
                <p className="mt-1 text-sm leading-5 text-foreground/80">
                  {tr(
                    locale,
                    "Capa de inteligencia e interoperabilidad",
                    "Intelligence and interoperability layer",
                  )}
                </p>
                <p className="mt-2 text-sm leading-5 text-muted-foreground">
                  {tr(
                    locale,
                    "La visita queda registrada acá, aunque el financiador no responda.",
                    "The visit is recorded here, even if the payer does not respond.",
                  )}
                </p>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {layerItems(locale).map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-background px-2 py-3 text-sm font-medium leading-5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                aria-hidden="true"
                className="grid grid-cols-1 py-3 text-muted-foreground sm:grid-cols-2"
              >
                <ArrowDown className="mx-auto size-4" />
                <ArrowDown className="mx-auto hidden size-4 sm:block" />
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <li>
                  <FlowCard
                    icon={RefreshCw}
                    title={tr(locale, "Financiador", "Payer")}
                    copy={tr(
                      locale,
                      "Sincronización pendiente y reintentos. La confirmación llega cuando su sistema responde.",
                      "Pending sync and retries. Confirmation arrives when their system responds.",
                    )}
                  />
                </li>
                <li>
                  <FlowCard
                    icon={CircleCheck}
                    iconClassName="text-[#1f7a4d]"
                    title={tr(locale, "Atención", "Care")}
                    copy={tr(
                      locale,
                      "Registrada en Zonda y disponible para continuar la agenda.",
                      "Recorded in Zonda and available so the schedule can continue.",
                    )}
                  />
                </li>
              </ul>
            </li>
          </ol>
        </section>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-muted-foreground">
        {tr(
          locale,
          "Los dos caminos de Zonda avanzan por separado. Una falla del financiador no borra el registro ni obliga a repetir la atención. La sincronización pendiente no es una prestación aceptada, y la aceptación no es la liquidación.",
          "Zonda's two paths move separately. A payer failure does not erase the record or force the care to be repeated. Pending sync is not an accepted service, and acceptance is not settlement.",
        )}
      </figcaption>
    </figure>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: tr(
      locale,
      "Cuando los sistemas fallan, la atención no debería detenerse",
      "When systems fail, care should not stop",
    ),
    description: tr(
      locale,
      "Cómo Zonda registra la atención y reintenta la sincronización cuando falla el sistema de un financiador. A partir de la caída de PAMI del 29 de octubre de 2026, sin métricas ni resultados inventados.",
      "How Zonda records care and retries synchronization when a payer's system fails. Based on the PAMI outage of October 29, 2026, with no invented metrics or results.",
    ),
  };
}

export default async function PamiCustomerStoryPage() {
  const locale = await getLocale();
  const otherStories = testimonials.filter(
    (story) => story.id !== "pami" && story.href,
  );

  return (
    <StorySheet>
      <article>
        <header className="px-6 pb-12 pt-12 sm:px-8 sm:pt-14">
          <div className="mx-auto max-w-2xl">
            <p className="text-sm text-muted-foreground">
              {tr(locale, "Caso de estudio", "Case study")} ·{" "}
              {tr(locale, "Continuidad operativa", "Operational continuity")}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.12] tracking-[-0.035em] sm:text-5xl">
              {tr(
                locale,
                "Cuando los sistemas fallan, la atención no debería detenerse.",
                "When systems fail, care should not stop",
              )}
            </h1>
            <p className="mt-6 text-xl leading-8 text-foreground/80">
              {tr(
                locale,
                "Cómo Zonda permite a los profesionales de la salud concentrarse en sus pacientes, independientemente de las fallas de los sistemas con los que operan.",
                "How Zonda lets health professionals focus on their patients, regardless of failures in the systems they work with.",
              )}
            </p>
          </div>
        </header>

        <figure className="px-6 sm:px-8">
          <div className="mx-auto max-w-2xl">
            <Image
              src="/assets/customer-stories/pami-sitio-andino.png"
              alt={tr(
                locale,
                "Titular de Sitio Andino: Alerta en PAMI, se cayó el sistema y los médicos advierten sobre el colapso en la atención.",
                "Sitio Andino headline: Alert at PAMI, the system went down and doctors warn of a collapse in care.",
              )}
              width={1024}
              height={307}
              priority
              sizes="(min-width: 768px) 672px, 100vw"
              className="h-auto w-full rounded-md border border-border"
            />
            <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
              {tr(locale, "Titular de", "Headline from")}{" "}
              <a
                href={sitioAndinoUrl}
                className={proseLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Sitio Andino
              </a>
              {tr(locale, ", 29 de octubre de 2026.", ", October 29, 2026.")}
            </figcaption>
          </div>
        </figure>

        <div className="px-6 sm:px-8">
          <div className={articleBody}>
            <h2 className="!mt-0">
              {tr(
                locale,
                "Un problema que trasciende a PAMI",
                "A problem that goes beyond PAMI",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "El 29 de octubre de 2026, una falla en la plataforma informática de PAMI paralizó gestiones médicas esenciales para miles de afiliados en todo el país. Lo informó",
                "On October 29, 2026, a failure in PAMI's IT platform halted essential medical processes for thousands of members across the country. It was reported by",
              )}{" "}
              <a
                href={sitioAndinoUrl}
                className={proseLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr(
                  locale,
                  "Natalia Mantineo en Sitio Andino",
                  "Natalia Mantineo in Sitio Andino",
                )}
              </a>
              {tr(
                locale,
                ". Médicos de cabecera de la Asociación de Profesionales de PAMI (APPAMIA) denunciaron un colapso operativo.",
                ". Primary care doctors from the Asociación de Profesionales de PAMI (APPAMIA) reported an operational collapse.",
              )}
            </p>

            <figure className="!my-10 border-l-2 border-foreground/20 pl-6">
              <blockquote className="font-display text-2xl font-medium leading-snug tracking-[-0.03em] text-foreground">
                {tr(
                  locale,
                  "“Este inadecuado funcionamiento sin previo aviso por parte de PAMI retrasa enormemente la tarea diaria del médico de cabecera, duplicando su carga horaria y de esta forma, desprotegiendo a nuestros pacientes.”",
                  "“This inadequate functioning, without prior notice from PAMI, greatly delays the daily work of the primary care doctor, doubling their hours and, in doing so, leaving our patients unprotected.”",
                )}
              </blockquote>
              <figcaption className="mt-4 text-base leading-6 text-muted-foreground">
                {tr(
                  locale,
                  "Comunicado de APPAMIA, citado por Natalia Mantineo, Sitio Andino, 29 de octubre de 2026.",
                  "Statement from APPAMIA, quoted by Natalia Mantineo, Sitio Andino, October 29, 2026.",
                )}
              </figcaption>
            </figure>

            <p>
              {tr(
                locale,
                "La nota enumera lo que quedó frenado: recetas, pedidos de estudios, la carga de las internaciones domiciliarias y las derivaciones. El corte es de PAMI. El problema de fondo aparece en cualquier financiador cuyo sistema se vuelve la única puerta de la atención.",
                "The article lists what stalled: prescriptions, orders for studies, the recording of home health admissions, and referrals. The outage is PAMI's. The underlying problem appears at any payer whose system becomes the only door to care.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "La carga administrativa pesa en los sistemas de salud de muchos países. En atención ambulatoria de Estados Unidos,",
                "Administrative burden weighs on health systems in many countries. In ambulatory care in the United States,",
              )}{" "}
              <a
                href="https://pubmed.ncbi.nlm.nih.gov/27595430/"
                className={proseLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr(locale, "Sinsky y colegas", "Sinsky and colleagues")}
              </a>{" "}
              {tr(
                locale,
                "observaron en 2016 que, por cada hora de atención directa con el paciente, los médicos dedicaban casi dos horas más a la historia clínica electrónica y al trabajo de escritorio durante la jornada. El estudio mira consultorios de ese país. No describe este episodio ni la internación domiciliaria en Argentina.",
                "observed in 2016 that for every hour of direct care with the patient, physicians spent nearly two more hours on the electronic health record and desk work during the day. The study looks at offices in that country. It does not describe this episode or home health in Argentina.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Registrar lo mismo más de una vez, gestionar autorizaciones, resolver inconsistencias, saltar de una plataforma a otra y reclamar prestaciones impagas consume tiempo y abre incertidumbre. Esa carga contribuye al agotamiento de quien atiende. La tecnología, que debería facilitar la atención, muchas veces se interpone.",
                "Recording the same thing more than once, managing authorizations, resolving inconsistencies, jumping from one platform to another, and claiming unpaid services takes time and opens uncertainty. That burden contributes to the exhaustion of the person providing care. Technology, which should make care easier, often gets in the way.",
              )}
            </p>

            <h2>
              {tr(
                locale,
                "Una falla tecnológica se convierte en un problema humano",
                "A technology failure becomes a human problem",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "En determinadas prestaciones domiciliarias, PAMI pide que el profesional registre el inicio y el fin de la visita desde el domicilio del paciente. Ese registro es parte del respaldo de la liquidación.",
                "For certain home services, PAMI asks the professional to record the start and end of the visit from the patient's home. That record is part of the support for settlement.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Si el sistema no responde, una prestación que sí se realizó puede quedar sin ese registro ante el financiador. Para el profesional, esto puede significar:",
                "If the system does not respond, a service that was delivered can be left without that record before the payer. For the professional, this can mean:",
              )}
            </p>
            <ul className="list-disc space-y-2 pl-6 marker:text-secondary">
              {consequenceItems(locale).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              {tr(
                locale,
                "La atención ocurrió. El paciente fue atendido. El profesional hizo su trabajo. Aun así, una falla tecnológica puede comprometer el reconocimiento administrativo y económico de esa prestación.",
                "The care happened. The patient was seen. The professional did the work. Even so, a technology failure can compromise the administrative and financial recognition of that service.",
              )}
            </p>

            <h2>
              {tr(locale, "Cómo funciona esta diferencia", "How this difference works")}
            </h2>
            <p>
              {tr(
                locale,
                "El mismo tipo de corte puede terminar en dos lugares distintos. En un caso, el registro depende del sistema que se cayó. En el otro, la visita queda guardada y la sincronización espera su turno.",
                "The same kind of outage can end in two different places. In one case, the record depends on the system that went down. In the other, the visit is saved and synchronization waits its turn.",
              )}
            </p>
          </div>

          <ComparisonDiagram locale={locale} />

          <div className={cn(articleBody, "pt-16")}>
            <h2 className="!mt-0">
              {tr(
                locale,
                "Con Zonda, la atención existe independientemente del financiador",
                "With Zonda, care exists independently of the payer",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "Zonda introduce una capa de inteligencia entre los profesionales, las organizaciones y los financiadores. No repara los sistemas internos de PAMI. Absorbe el impacto operativo de la falla externa y, cuando el financiador vuelve a responder, retoma la sincronización.",
                "Zonda introduces an intelligence layer between professionals, organizations, and payers. It does not repair PAMI's internal systems. It absorbs the operational impact of the external failure and, when the payer responds again, resumes synchronization.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Cuando un profesional realiza una visita, Zonda registra y relaciona el contexto:",
                "When a professional makes a visit, Zonda records and relates the context:",
              )}
            </p>
            <ul className="list-disc space-y-2 pl-6 marker:text-secondary">
              {recordedItems(locale).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              {tr(
                locale,
                "Esa información no existe solo para cumplir un requisito del financiador. Queda como un activo clínico y operativo: estructurado, conectado y reutilizable. El",
                "That information does not exist only to meet a payer requirement. It remains a clinical and operational asset: structured, connected, and reusable. The",
              )}{" "}
              <Link href="/use-cases/identity" className={proseLink}>
                {tr(locale, "registro de identidad", "identity record")}
              </Link>{" "}
              {tr(
                locale,
                "del paciente y del profesional forma parte de ese contexto.",
                "of the patient and the professional is part of that context.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Frente a una falla de este tipo, el profesional puede seguir trabajando desde Zonda si la plataforma y el registro de la visita están disponibles. La visita queda guardada, la información clínica sigue disponible y la prestación conserva su evidencia.",
                "Faced with a failure of this kind, the professional can keep working from Zonda if the platform and the visit record are available. The visit stays saved, the clinical information stays available, and the service keeps its evidence.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Mientras la jornada continúa, Zonda se comunica con el financiador en segundo plano, identifica la falla de integración y reintenta lo pendiente cuando las condiciones lo permiten. El profesional consulta el estado sin gestionar cada intento.",
                "While the day continues, Zonda communicates with the payer in the background, identifies the integration failure, and retries what is pending when conditions allow. The professional checks the status without managing each attempt.",
              )}
            </p>
            <dl className="space-y-4 border-y border-border py-6">
              {stateItems(locale).map((state) => (
                <div key={state.term}>
                  <dt className="font-semibold text-foreground">{state.term}</dt>
                  <dd>{state.detail}</dd>
                </div>
              ))}
            </dl>
            <p>
              {tr(
                locale,
                "La complejidad tecnológica permanece en la infraestructura, no en manos de quien atiende.",
                "The technological complexity stays in the infrastructure, not in the hands of the person providing care.",
              )}
            </p>

            <h2>
              {tr(
                locale,
                "Mucho más que una integración resiliente",
                "Much more than a resilient integration",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "Lo que nace en una visita vale más que su presentación ante un financiador. El mismo registro alimenta otras dimensiones del sistema de salud.",
                "What begins in a visit is worth more than its submission to a payer. The same record feeds other dimensions of the health system.",
              )}
            </p>
            <p>
              <strong>
                <Link href="/use-cases/ai-agents" className={proseLink}>
                  {tr(locale, "Inteligencia clínica.", "Clinical intelligence.")}
                </Link>
              </strong>{" "}
              {tr(
                locale,
                "Enriquece el perfil del paciente y permite leer su evolución a lo largo del tiempo.",
                "It enriches the patient profile and makes it possible to read their course over time.",
              )}
            </p>
            <p>
              <strong>
                {tr(locale, "Continuidad operativa.", "Operational continuity.")}
              </strong>{" "}
              {tr(
                locale,
                "Las organizaciones y sus profesionales mantienen el trabajo frente a una falla externa.",
                "Organizations and their professionals keep working through an external failure.",
              )}
            </p>
            <p>
              <strong>
                <Link href="/use-cases/revenue-cycle" className={proseLink}>
                  {tr(locale, "Ciclo de ingresos")}.
                </Link>
              </strong>{" "}
              {tr(
                locale,
                "Cada prestación sigue conectada con sus validaciones, su presentación, la respuesta y la liquidación posterior.",
                "Each service stays connected to its validations, its submission, the response, and the later settlement.",
              )}
            </p>
            <p>
              <strong>
                <Link href="/use-cases/automation" className={proseLink}>
                  {tr(locale, "Automatización")}.
                </Link>
              </strong>{" "}
              {tr(
                locale,
                "Los eventos clínicos y operativos se convierten en acciones, sin una intervención manual en cada paso.",
                "Clinical and operational events become actions, without a manual intervention at every step.",
              )}
            </p>
            <p>
              <strong>
                <Link
                  href="/use-cases/fraud-risk-prevention"
                  className={proseLink}
                >
                  {tr(locale, "Trazabilidad y auditoría.", "Traceability and audit.")}
                </Link>
              </strong>{" "}
              {tr(
                locale,
                "El contexto y la evidencia de cada atención se conservan, y ayudan a resolver inconsistencias.",
                "The context and the evidence of each encounter are kept, and they help resolve inconsistencies.",
              )}
            </p>
            <p>
              <strong>
                <Link href="/use-cases/multi-payer-care" className={proseLink}>
                  {tr(locale, "Atención multi-financiador")}.
                </Link>
              </strong>{" "}
              {tr(
                locale,
                "El mismo modelo operativo sirve para distintos financiadores, con sus sistemas y sus requisitos.",
                "The same operating model works for different payers, with their systems and their requirements.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Una sola atención. Información que sigue generando valor en toda la red.",
                "One encounter. Information that keeps creating value across the network.",
              )}
            </p>

            <h2>
              {tr(
                locale,
                "Devolverle al profesional su tiempo y su tranquilidad",
                "Giving the professional back their time and their peace of mind",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "La transformación digital de la salud también pregunta quién debería hacerse cargo de la complejidad. Un profesional no tendría que entender por qué falló una integración, perseguir una transacción ni repetir una visita para demostrar que hizo su trabajo.",
                "The digital transformation of health also asks who should carry the complexity. A professional should not have to understand why an integration failed, chase a transaction, or repeat a visit to prove they did their work.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "En Zonda creemos que la infraestructura tiene que absorber esa complejidad, proteger la continuidad de la operación y dejar a las personas en el lugar donde aportan valor.",
                "At Zonda we believe the infrastructure has to absorb that complexity, protect the continuity of the operation, and leave people where they add value.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Porque el tiempo de un profesional de la salud debería estar al servicio de sus pacientes, no de los sistemas.",
                "Because a health professional's time should be in the service of their patients, not of the systems.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Los sistemas pueden fallar. La atención no debería detenerse.",
                "Systems can fail. Care should not stop.",
              )}
            </p>

            <h2>{tr(locale, "Fuentes", "Sources")}</h2>
            <ul className="list-disc space-y-3 pl-6 text-base leading-7 marker:text-secondary">
              <li>
                {tr(
                  locale,
                  "Natalia Mantineo, “Alerta en PAMI: se cayó el sistema y los médicos advierten sobre el colapso en la atención”, Sitio Andino, 29 de octubre de 2026.",
                  "Natalia Mantineo, “Alert at PAMI: the system went down and doctors warn of a collapse in care”, Sitio Andino, October 29, 2026.",
                )}{" "}
                <a
                  href={sitioAndinoUrl}
                  className={proseLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tr(locale, "Leer la nota", "Read the article")}
                </a>
                .
              </li>
              <li>
                {tr(
                  locale,
                  "Christine Sinsky y colegas, “Allocation of Physician Time in Ambulatory Practice: A Time and Motion Study in 4 Specialties”, Annals of Internal Medicine, 2016. Estudio de observación directa en atención ambulatoria de Estados Unidos.",
                  "Christine Sinsky and colleagues, “Allocation of Physician Time in Ambulatory Practice: A Time and Motion Study in 4 Specialties”, Annals of Internal Medicine, 2016. Direct-observation study in ambulatory care in the United States.",
                )}{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/27595430/"
                  className={proseLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tr(locale, "Ver en PubMed", "View on PubMed")}
                </a>
                .
              </li>
            </ul>
          </div>
        </div>
      </article>

      {otherStories.length > 0 && (
        <section className="mt-16 border-t border-border px-6 py-14 sm:px-8">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-lg font-semibold tracking-[-0.02em]">
              {tr(locale, "Seguir leyendo", "Keep reading")}
            </h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {otherStories.map((story) => (
                <li key={story.id}>
                  <Link
                    href={story.href!}
                    className={cn(
                      "block py-4 text-base leading-7 transition-colors hover:text-secondary",
                      focusRing,
                    )}
                  >
                    {storyTitle(locale, story.id, story.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBanner
        title={tr(
          locale,
          "Construyamos lo que sigue en tu organización.",
          "Let's build what comes next in your organization.",
        )}
        buttonText={tr(locale, "Hablemos", "Let's talk")}
        width="prose"
      />
    </StorySheet>
  );
}
