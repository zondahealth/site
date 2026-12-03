import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { StorySheet } from "@/components/customer-stories/StorySheet";
import { testimonials } from "@/components/testimonials/stories";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { cn } from "@/components/ui/utils";

export const metadata: Metadata = {
  title: "Cómo Interdom dejó de auditar de memoria",
  description:
    "Cómo Interdom Argentina estandarizó el consumo por diagnóstico y pasó a detectar visitas domiciliarias informadas que no se realizaron. Costos operativos −23% y fraude en facturación −30%.",
};

const otherStories = testimonials.filter(
  (story) => story.id !== "interdom" && story.href,
);

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default function InterdomPage() {
  return (
    <StorySheet>
      <article>
        <header className="px-6 pb-10 pt-12 sm:px-8 sm:pt-14">
          <div className="mx-auto max-w-2xl">
            <p className="text-sm text-muted-foreground">
              Historia de cliente ·{" "}
              <Link
                href="/industries/home-health"
                className={cn(
                  "underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground",
                  focusRing,
                )}
              >
                Internación domiciliaria
              </Link>
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.12] tracking-[-0.035em] sm:text-5xl">
              Cómo Interdom dejó de auditar de memoria
            </h1>
            <p className="mt-6 text-xl leading-8 text-foreground/80">
              Medicina, enfermería y kinesiología en el hogar, en distintas
              provincias de Argentina. Esta nota recorre las dos etapas con las
              que Interdom pasó de reconstruir el día a mano a saber cuánto
              consume un tratamiento y si la visita ocurrió.
            </p>
            <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
              <Image
                src="/assets/customer-stories/interdom-logo.png"
                alt=""
                width={308}
                height={103}
                className="h-7 w-auto"
              />
              <p className="text-sm leading-5 text-muted-foreground">
                <span className="font-semibold text-foreground">
                  Interdom Argentina
                </span>
                <span className="mt-0.5 block">
                  Medicina, enfermería y kinesiología
                </span>
              </p>
            </div>
          </div>
        </header>

        <div className="px-6 py-14 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-2xl space-y-6 text-lg leading-8 text-foreground/85 [&_h2]:!mt-16 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-[-0.03em] [&_h2]:text-foreground sm:[&_h2]:text-3xl [&_strong]:font-semibold [&_strong]:text-foreground">
            <p>
              Sostener el gasto y la calidad de la atención al mismo tiempo es
              el problema de fondo de una internación domiciliaria. El control
              llega tarde cuando la auditoría tiene que reconstruir, días
              después, qué se hizo en cada hogar. Y llega mal cuando no hay una
              referencia de cuánto debería haber consumido ese tratamiento.
            </p>
            <p>
              Ese era el punto de partida de Interdom. La operación crecía, y
              con ella la distancia entre el domicilio y coordinación. La
              información estaba repartida en herramientas que no se hablaban.
              Lo que pasaba en cada hogar llegaba con demora, o no llegaba.
              Validar y facturar significaba, muchas veces, volver a cargar los
              mismos datos.
            </p>
            <p>
              En lugar de sumar una herramienta más, Interdom unificó la base
              sobre la que trabajan todas. Pacientes, profesionales, móviles y
              financiadores quedaron en Zonda. Lo cotidiano se resuelve con las
              herramientas de la plataforma; lo propio, como el monitor
              operativo, se construye con la API sobre los mismos datos. Encima
              de esa base se apoyaron dos controles que antes no existían, y
              que cambiaron la forma de auditar.
            </p>

            <h2>Una curva de consumo para cada diagnóstico</h2>
            <p>
              No había un modelo para comparar pacientes con el mismo
              diagnóstico. Sin esa referencia, un desvío de consumo era difícil
              de ver, el costo difícil de explicar y la eficiencia del
              tratamiento difícil de evaluar. El historial vivía fragmentado:
              nadie consolidaba el consumo acumulado, y nadie lo veía mientras
              ocurría.
            </p>
            <p>
              Con Zonda se armó un modelo estadístico de tipificación de
              tratamientos. Traza la curva histórica de prácticas médicas por
              diagnóstico y, a partir de esa curva, define el consumo esperado
              para cada tipo de práctica y cada patología. Esos estándares
              quedaron en tableros que se actualizan en tiempo real.
            </p>
            <p>
              El tablero mira en dos direcciones. Hacia atrás, identifica el
              desvío y lo separa en sobreconsumo o subutilización. Hacia el día
              de hoy, marca el caso que se aparta del estándar mientras el área
              de auditoría médica todavía puede intervenir, no cuando el
              período ya cerró.
            </p>
            <p>
              Apareció así una referencia común, armada con la evidencia de los
              propios tratamientos. Las curvas se ven completas y en el
              momento. La auditoría tarda menos y detecta antes. El presupuesto
              y el planeamiento de recursos se apoyan en esa curva, no en el
              promedio que cada área recordaba.
            </p>

            <h2>La visita informada y la visita hecha</h2>
            <p>
              El otro punto crítico era la práctica domiciliaria. Había
              diferencias entre las visitas que los profesionales reportaban y
              las que efectivamente se habían realizado. Cada diferencia era
              una pérdida, y también una duda sobre la transparencia de la
              operación. Sin trazabilidad ni validación automática, la
              auditoría dependía de procesos manuales lentos y de una carga
              administrativa que no acompañaba el volumen.
            </p>
            <p>
              El módulo de detección de fraude junta tres datos que antes
              estaban separados: la ubicación del profesional, las reglas del
              plan y una pregunta directa al paciente. Con eso aplica dos
              controles.
            </p>
            <p>
              <strong>Visitas por encima del plan.</strong> Si una visita se
              informa por encima de lo autorizado, o fuera del rango del plan
              terapéutico, el sistema la detecta y la descuenta de lo que se
              reconoce. No queda esperando una revisión posterior.
            </p>
            <p>
              <strong>Visitas que no se realizaron.</strong> En el momento de
              la visita, el sistema mide la distancia entre el profesional y el
              domicilio del paciente. Si esa distancia no es consistente con
              una visita hecha ahí, envía un mensaje automático al paciente por
              el canal de mensajería segura de Zonda y le pide que confirme la
              prestación.
            </p>
            <p>
              El resultado de los dos controles es directo: las visitas que se
              informaron y no se realizaron se detectan y se eliminan de lo que
              la operación reconoce.
            </p>

            <h2>Lo que coordinación ve hoy</h2>
            <p>
              Lo que antes había que armar al final del día se ve mientras
              sucede.
            </p>

            <figure className="!my-10">
              <div className="overflow-hidden">
                <Image
                  src="/assets/customer-stories/interdomxzonda.png"
                  alt="Monitor operativo de Interdom construido sobre Zonda: mapa en vivo de pacientes por especialidad, pacientes sin profesional asignado y alertas"
                  width={1118}
                  height={976}
                  sizes="(min-width: 768px) 672px, 100vw"
                  className="h-auto w-[111.2%] max-w-none -mb-[7.4%] -ml-[5.6%] -mt-[3.8%]"
                />
              </div>
              <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
                El monitor operativo de Interdom, construido con la API de
                Zonda. Pacientes por especialidad en un mapa en vivo,
                asignaciones pendientes y alertas en una sola vista.
              </figcaption>
            </figure>

            <p>
              Cada profesional recibe la agenda, consulta el historial y
              registra la atención desde la app. La información llega a
              coordinación en el momento, sin una segunda carga. El monitor
              reúne profesionales, móviles, visitas, alertas y pacientes que
              todavía no tienen asignación. Las integraciones con
              financiadores, facturación y el resto de las herramientas
              operativas leen la misma base: hay 12 activas. Menos validación
              manual, menos error, menos tiempo hasta el cobro.
            </p>

            <figure className="!my-12 border-l-2 border-foreground/20 pl-6">
              <blockquote className="font-display text-2xl font-medium leading-snug tracking-[-0.03em] text-foreground">
                “Zonda se convirtió en el sistema nervioso de nuestra
                operación.”
              </blockquote>
              <figcaption className="mt-4 text-base leading-6 text-muted-foreground">
                <span className="font-semibold text-foreground">
                  Gabriel Alonso
                </span>
                , Coordinación General de Operaciones, Interdom Argentina
              </figcaption>
            </figure>

            <h2>Lo que cambió</h2>
            <p>
              Sin la doble carga entre el campo y la coordinación, los costos
              operativos bajaron un 23%. Como cada prestación queda registrada
              en el momento y se valida contra la misma base —el plan, la
              ubicación, la confirmación del paciente—, el fraude en
              facturación bajó un 30%. En el camino, Interdom procesó más de un
              millón de registros clínicos: visitas, evoluciones y novedades
              que hoy se consultan como memoria de la operación, no como una
              pila de planillas.
            </p>
            <p>
              Lo demás no entra en un porcentaje, y pesa igual. Hay estándares
              de consumo por diagnóstico, construidos con la historia real de
              los tratamientos. Las curvas se monitorean en tiempo real. La
              auditoría interviene antes, y el presupuesto se planea con esa
              evidencia. Una visita informada que no se realizó deja de pasar
              como si hubiera ocurrido.
            </p>

            <h2>Lo que sigue</h2>
            <p>
              Cada visita, cada recorrido y cada decisión asistencial deja una
              señal en la misma base. El paso siguiente es usar esa memoria
              para anticipar el desvío: ajustar recursos y acompañar mejor cómo
              evoluciona cada paciente.
            </p>
          </div>
        </div>
      </article>

      {otherStories.length > 0 && (
        <section className="border-t border-border px-6 py-14 sm:px-8">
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
