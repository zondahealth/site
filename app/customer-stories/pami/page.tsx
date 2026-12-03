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

export const metadata: Metadata = {
  title: "Cuando los sistemas fallan, la atención no debería detenerse",
  description:
    "Cómo Zonda registra la atención y reintenta la sincronización cuando falla el sistema de un financiador. A partir de la caída de PAMI del 29 de octubre de 2026, sin métricas ni resultados inventados.",
};

const otherStories = testimonials.filter(
  (story) => story.id !== "pami" && story.href,
);

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const proseLink = cn(
  "font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground",
  focusRing,
);

const articleBody =
  "mx-auto max-w-2xl space-y-6 text-lg leading-8 text-foreground/85 [&_h2]:!mt-16 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-[-0.03em] [&_h2]:text-foreground sm:[&_h2]:text-3xl [&_strong]:font-semibold [&_strong]:text-foreground";

const recorded = [
  "La identidad del paciente y del profesional.",
  "La ubicación, la fecha y la duración de la atención.",
  "La evolución clínica, las observaciones y los signos vitales.",
  "Las prestaciones realizadas.",
  "La cobertura y las condiciones aplicables.",
  "La evidencia que respalda la atención.",
] as const;

const consequences = [
  "Dedicar tiempo a reclamos administrativos.",
  "Volver al domicilio del paciente para completar un registro.",
  "Reorganizar la agenda por un problema ajeno a la atención.",
  "Enfrentar incertidumbre sobre el cobro de un trabajo ya hecho.",
] as const;

const layerItems = [
  "Datos clínicos",
  "Identidad y evidencia",
  "Reglas y validaciones",
  "Automatización",
] as const;

const states = [
  {
    term: "Registrada en Zonda",
    detail:
      "La visita y su evidencia existen, esté o no disponible el financiador.",
  },
  {
    term: "Sincronización pendiente",
    detail:
      "Zonda vuelve a intentar la operación cuando el sistema externo responde.",
  },
  {
    term: "Aceptada por el financiador",
    detail: "El financiador reconoció la prestación.",
  },
  {
    term: "Liquidación",
    detail:
      "El paso económico posterior. Queda separado de la aceptación.",
  },
] as const;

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

function ComparisonDiagram() {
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
            Modelo tradicional
          </h3>
          <ol className="mt-4">
            <li>
              <FlowCard icon={Stethoscope} title="Profesional de la salud" />
              <FlowArrow />
            </li>
            <li>
              <FlowCard
                tone="danger"
                icon={Link2Off}
                title="Sistema del financiador no disponible"
              />
              <FlowArrow />
            </li>
            <li>
              <FlowCard
                title="Interrupción del proceso"
                copy="Reclamos, registros pendientes y posible incertidumbre de cobro."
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
            Modelo Zonda
          </h3>
          <ol className="mt-4">
            <li>
              <FlowCard icon={Stethoscope} title="Profesional de la salud" />
              <FlowArrow />
            </li>
            <li>
              <div className="rounded-lg border border-[#d5e4f5] bg-[#eef4fb] px-4 py-5 text-center">
                <p className="font-display text-xl font-semibold text-primary">
                  Zonda
                </p>
                <p className="mt-1 text-sm leading-5 text-foreground/80">
                  Capa de inteligencia e interoperabilidad
                </p>
                <p className="mt-2 text-sm leading-5 text-muted-foreground">
                  La visita queda registrada acá, aunque el financiador no
                  responda.
                </p>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {layerItems.map((item) => (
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
                    title="Financiador"
                    copy="Sincronización pendiente y reintentos. La confirmación llega cuando su sistema responde."
                  />
                </li>
                <li>
                  <FlowCard
                    icon={CircleCheck}
                    iconClassName="text-[#1f7a4d]"
                    title="Atención"
                    copy="Registrada en Zonda y disponible para continuar la agenda."
                  />
                </li>
              </ul>
            </li>
          </ol>
        </section>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-muted-foreground">
        Los dos caminos de Zonda avanzan por separado. Una falla del
        financiador no borra el registro ni obliga a repetir la atención. La
        sincronización pendiente no es una prestación aceptada, y la aceptación
        no es la liquidación.
      </figcaption>
    </figure>
  );
}

export default function PamiCustomerStoryPage() {
  return (
    <StorySheet>
      <article>
        <header className="px-6 pb-12 pt-12 sm:px-8 sm:pt-14">
          <div className="mx-auto max-w-2xl">
            <p className="text-sm text-muted-foreground">
              Caso de estudio · Continuidad operativa
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.12] tracking-[-0.035em] sm:text-5xl">
              Cuando los sistemas fallan, la atención no debería detenerse.
            </h1>
            <p className="mt-6 text-xl leading-8 text-foreground/80">
              Cómo Zonda permite a los profesionales de la salud concentrarse
              en sus pacientes, independientemente de las fallas de los
              sistemas con los que operan.
            </p>
          </div>
        </header>

        <figure className="px-6 sm:px-8">
          <div className="mx-auto max-w-2xl">
            <Image
              src="/assets/customer-stories/pami-sitio-andino.png"
              alt="Titular de Sitio Andino: Alerta en PAMI, se cayó el sistema y los médicos advierten sobre el colapso en la atención."
              width={1024}
              height={307}
              priority
              sizes="(min-width: 768px) 672px, 100vw"
              className="h-auto w-full rounded-md border border-border"
            />
            <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
              Titular de{" "}
              <a
                href="https://www.sitioandino.com.ar/salud/alerta-pami-se-cayo-el-sistema-y-los-medicos-advierten-el-colapso-la-atencion-n5732849"
                className={proseLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Sitio Andino
              </a>
              , 29 de octubre de 2026.
            </figcaption>
          </div>
        </figure>

        <div className="px-6 sm:px-8">
          <div className={articleBody}>
            <h2 className="!mt-0">Un problema que trasciende a PAMI</h2>
            <p>
              El 29 de octubre de 2026, una falla en la plataforma informática
              de PAMI paralizó gestiones médicas esenciales para miles de
              afiliados en todo el país. Lo informó{" "}
              <a
                href="https://www.sitioandino.com.ar/salud/alerta-pami-se-cayo-el-sistema-y-los-medicos-advierten-el-colapso-la-atencion-n5732849"
                className={proseLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Natalia Mantineo en Sitio Andino
              </a>
              . Médicos de cabecera de la Asociación de Profesionales de PAMI
              (APPAMIA) denunciaron un colapso operativo.
            </p>

            <figure className="!my-10 border-l-2 border-foreground/20 pl-6">
              <blockquote className="font-display text-2xl font-medium leading-snug tracking-[-0.03em] text-foreground">
                “Este inadecuado funcionamiento sin previo aviso por parte de
                PAMI retrasa enormemente la tarea diaria del médico de
                cabecera, duplicando su carga horaria y de esta forma,
                desprotegiendo a nuestros pacientes.”
              </blockquote>
              <figcaption className="mt-4 text-base leading-6 text-muted-foreground">
                Comunicado de APPAMIA, citado por Natalia Mantineo, Sitio
                Andino, 29 de octubre de 2026.
              </figcaption>
            </figure>

            <p>
              La nota enumera lo que quedó frenado: recetas, pedidos de
              estudios, la carga de las internaciones domiciliarias y las
              derivaciones. El corte es de PAMI. El problema de fondo aparece
              en cualquier financiador cuyo sistema se vuelve la única puerta
              de la atención.
            </p>
            <p>
              La carga administrativa pesa en los sistemas de salud de muchos
              países. En atención ambulatoria de Estados Unidos,{" "}
              <a
                href="https://pubmed.ncbi.nlm.nih.gov/27595430/"
                className={proseLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Sinsky y colegas
              </a>{" "}
              observaron en 2016 que, por cada hora de atención directa con el
              paciente, los médicos dedicaban casi dos horas más a la historia
              clínica electrónica y al trabajo de escritorio durante la
              jornada. El estudio mira consultorios de ese país. No describe
              este episodio ni la internación domiciliaria en Argentina.
            </p>
            <p>
              Registrar lo mismo más de una vez, gestionar autorizaciones,
              resolver inconsistencias, saltar de una plataforma a otra y
              reclamar prestaciones impagas consume tiempo y abre
              incertidumbre. Esa carga contribuye al agotamiento de quien
              atiende. La tecnología, que debería facilitar la atención, muchas
              veces se interpone.
            </p>

            <h2>Una falla tecnológica se convierte en un problema humano</h2>
            <p>
              En determinadas prestaciones domiciliarias, PAMI pide que el
              profesional registre el inicio y el fin de la visita desde el
              domicilio del paciente. Ese registro es parte del respaldo de la
              liquidación.
            </p>
            <p>
              Si el sistema no responde, una prestación que sí se realizó puede
              quedar sin ese registro ante el financiador. Para el profesional,
              esto puede significar:
            </p>
            <ul className="list-disc space-y-2 pl-6 marker:text-secondary">
              {consequences.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              La atención ocurrió. El paciente fue atendido. El profesional
              hizo su trabajo. Aun así, una falla tecnológica puede comprometer
              el reconocimiento administrativo y económico de esa prestación.
            </p>

            <h2>Cómo funciona esta diferencia</h2>
            <p>
              El mismo tipo de corte puede terminar en dos lugares distintos.
              En un caso, el registro depende del sistema que se cayó. En el
              otro, la visita queda guardada y la sincronización espera su
              turno.
            </p>
          </div>

          <ComparisonDiagram />

          <div className={cn(articleBody, "pt-16")}>
            <h2 className="!mt-0">
              Con Zonda, la atención existe independientemente del financiador
            </h2>
            <p>
              Zonda introduce una capa de inteligencia entre los profesionales,
              las organizaciones y los financiadores. No repara los sistemas
              internos de PAMI. Absorbe el impacto operativo de la falla
              externa y, cuando el financiador vuelve a responder, retoma la
              sincronización.
            </p>
            <p>
              Cuando un profesional realiza una visita, Zonda registra y
              relaciona el contexto:
            </p>
            <ul className="list-disc space-y-2 pl-6 marker:text-secondary">
              {recorded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Esa información no existe solo para cumplir un requisito del
              financiador. Queda como un activo clínico y operativo:
              estructurado, conectado y reutilizable. El{" "}
              <Link href="/use-cases/identity" className={proseLink}>
                registro de identidad
              </Link>{" "}
              del paciente y del profesional forma parte de ese contexto.
            </p>
            <p>
              Frente a una falla de este tipo, el profesional puede seguir
              trabajando desde Zonda si la plataforma y el registro de la
              visita están disponibles. La visita queda guardada, la
              información clínica sigue disponible y la prestación conserva su
              evidencia.
            </p>
            <p>
              Mientras la jornada continúa, Zonda se comunica con el
              financiador en segundo plano, identifica la falla de integración
              y reintenta lo pendiente cuando las condiciones lo permiten. El
              profesional consulta el estado sin gestionar cada intento.
            </p>
            <dl className="space-y-4 border-y border-border py-6">
              {states.map((state) => (
                <div key={state.term}>
                  <dt className="font-semibold text-foreground">{state.term}</dt>
                  <dd>{state.detail}</dd>
                </div>
              ))}
            </dl>
            <p>
              La complejidad tecnológica permanece en la infraestructura, no en
              manos de quien atiende.
            </p>

            <h2>Mucho más que una integración resiliente</h2>
            <p>
              Lo que nace en una visita vale más que su presentación ante un
              financiador. El mismo registro alimenta otras dimensiones del
              sistema de salud.
            </p>
            <p>
              <strong>
                <Link href="/use-cases/ai-agents" className={proseLink}>
                  Inteligencia clínica.
                </Link>
              </strong>{" "}
              Enriquece el perfil del paciente y permite leer su evolución a lo
              largo del tiempo.
            </p>
            <p>
              <strong>Continuidad operativa.</strong> Las organizaciones y sus
              profesionales mantienen el trabajo frente a una falla externa.
            </p>
            <p>
              <strong>
                <Link href="/use-cases/revenue-cycle" className={proseLink}>
                  Ciclo de ingresos.
                </Link>
              </strong>{" "}
              Cada prestación sigue conectada con sus validaciones, su
              presentación, la respuesta y la liquidación posterior.
            </p>
            <p>
              <strong>
                <Link href="/use-cases/automation" className={proseLink}>
                  Automatización.
                </Link>
              </strong>{" "}
              Los eventos clínicos y operativos se convierten en acciones, sin
              una intervención manual en cada paso.
            </p>
            <p>
              <strong>
                <Link
                  href="/use-cases/fraud-risk-prevention"
                  className={proseLink}
                >
                  Trazabilidad y auditoría.
                </Link>
              </strong>{" "}
              El contexto y la evidencia de cada atención se conservan, y
              ayudan a resolver inconsistencias.
            </p>
            <p>
              <strong>
                <Link href="/use-cases/multi-payer-care" className={proseLink}>
                  Atención multi-financiador.
                </Link>
              </strong>{" "}
              El mismo modelo operativo sirve para distintos financiadores, con
              sus sistemas y sus requisitos.
            </p>
            <p>
              Una sola atención. Información que sigue generando valor en toda
              la red.
            </p>

            <h2>Devolverle al profesional su tiempo y su tranquilidad</h2>
            <p>
              La transformación digital de la salud también pregunta quién
              debería hacerse cargo de la complejidad. Un profesional no
              tendría que entender por qué falló una integración, perseguir una
              transacción ni repetir una visita para demostrar que hizo su
              trabajo.
            </p>
            <p>
              En Zonda creemos que la infraestructura tiene que absorber esa
              complejidad, proteger la continuidad de la operación y dejar a
              las personas en el lugar donde aportan valor.
            </p>
            <p>
              Porque el tiempo de un profesional de la salud debería estar al
              servicio de sus pacientes, no de los sistemas.
            </p>
            <p>Los sistemas pueden fallar. La atención no debería detenerse.</p>

            <h2>Fuentes</h2>
            <ul className="list-disc space-y-3 pl-6 text-base leading-7 marker:text-secondary">
              <li>
                Natalia Mantineo, “Alerta en PAMI: se cayó el sistema y los
                médicos advierten sobre el colapso en la atención”, Sitio
                Andino, 29 de octubre de 2026.{" "}
                <a
                  href="https://www.sitioandino.com.ar/salud/alerta-pami-se-cayo-el-sistema-y-los-medicos-advierten-el-colapso-la-atencion-n5732849"
                  className={proseLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Leer la nota
                </a>
                .
              </li>
              <li>
                Christine Sinsky y colegas, “Allocation of Physician Time in
                Ambulatory Practice: A Time and Motion Study in 4 Specialties”,
                Annals of Internal Medicine, 2016. Estudio de observación
                directa en atención ambulatoria de Estados Unidos.{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/27595430/"
                  className={proseLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver en PubMed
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
              Seguir leyendo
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
                    {story.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBanner
        title="Construyamos lo que sigue en tu organización."
        buttonText="Hablemos"
        width="prose"
      />
    </StorySheet>
  );
}
