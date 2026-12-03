import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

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

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: tr(
      locale,
      "Cómo Interdom dejó de auditar de memoria",
      "Interdom transforms its organization and runs more efficiently",
    ),
    description: tr(
      locale,
      "Cómo Interdom Argentina estandarizó el consumo por diagnóstico y pasó a detectar visitas domiciliarias informadas que no se realizaron. Costos operativos −23% y fraude en facturación −30%.",
      "How Interdom Argentina standardized consumption by diagnosis and started detecting reported home visits that never took place. Operating costs −23% and billing fraud −30%.",
    ),
  };
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default async function InterdomPage() {
  const locale = await getLocale();
  const otherStories = testimonials.filter(
    (story) => story.id !== "interdom" && story.href,
  );

  return (
    <StorySheet>
      <article>
        <header className="px-6 pb-10 pt-12 sm:px-8 sm:pt-14">
          <div className="mx-auto max-w-2xl">
            <p className="text-sm text-muted-foreground">
              {tr(locale, "Historia de cliente", "Customer story")} ·{" "}
              <Link
                href="/industries/home-health"
                className={cn(
                  "underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground",
                  focusRing,
                )}
              >
                {tr(locale, "Internación domiciliaria")}
              </Link>
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.12] tracking-[-0.035em] sm:text-5xl">
              {tr(
                locale,
                "Cómo Interdom dejó de auditar de memoria",
                "Interdom transforms its organization and runs more efficiently",
              )}
            </h1>
            <p className="mt-6 text-xl leading-8 text-foreground/80">
              {tr(
                locale,
                "Medicina, enfermería y kinesiología en el hogar, en distintas provincias de Argentina. Esta nota recorre las dos etapas con las que Interdom pasó de reconstruir el día a mano a saber cuánto consume un tratamiento y si la visita ocurrió.",
                "Medicine, nursing, and physical therapy at home, across several provinces in Argentina. This story follows the two stages through which Interdom went from reconstructing the day by hand to knowing how much a treatment consumes and whether the visit happened.",
              )}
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
                  {tr(
                    locale,
                    "Medicina, enfermería y kinesiología",
                    "Medicine, nursing, and physical therapy",
                  )}
                </span>
              </p>
            </div>
          </div>
        </header>

        <div className="px-6 py-14 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-2xl space-y-6 text-lg leading-8 text-foreground/85 [&_h2]:!mt-16 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-[-0.03em] [&_h2]:text-foreground sm:[&_h2]:text-3xl [&_strong]:font-semibold [&_strong]:text-foreground">
            <p>
              {tr(
                locale,
                "Sostener el gasto y la calidad de la atención al mismo tiempo es el problema de fondo de una internación domiciliaria. El control llega tarde cuando la auditoría tiene que reconstruir, días después, qué se hizo en cada hogar. Y llega mal cuando no hay una referencia de cuánto debería haber consumido ese tratamiento.",
                "Holding spending and quality of care together is the underlying problem in home health. Oversight arrives late when an audit has to reconstruct, days later, what was done in each home. And it arrives poorly when there is no reference for how much that treatment should have consumed.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Ese era el punto de partida de Interdom. La operación crecía, y con ella la distancia entre el domicilio y coordinación. La información estaba repartida en herramientas que no se hablaban. Lo que pasaba en cada hogar llegaba con demora, o no llegaba. Validar y facturar significaba, muchas veces, volver a cargar los mismos datos.",
                "That was Interdom's starting point. The operation was growing, and with it the distance between the home and coordination. Information was split across tools that did not talk to each other. What happened in each home arrived late, or did not arrive. Validating and billing often meant entering the same data again.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "En lugar de sumar una herramienta más, Interdom unificó la base sobre la que trabajan todas. Pacientes, profesionales, móviles y financiadores quedaron en Zonda. Lo cotidiano se resuelve con las herramientas de la plataforma; lo propio, como el monitor operativo, se construye con la API sobre los mismos datos. Encima de esa base se apoyaron dos controles que antes no existían, y que cambiaron la forma de auditar.",
                "Instead of adding another tool, Interdom unified the base every tool works on. Patients, professionals, vehicles, and payers now live in Zonda. Day-to-day work runs on the platform's tools; what is specific to Interdom, such as the operations monitor, is built with the API on the same data. On that base they added two controls that did not exist before, and that changed how they audit.",
              )}
            </p>

            <h2>
              {tr(
                locale,
                "Una curva de consumo para cada diagnóstico",
                "A consumption curve for each diagnosis",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "No había un modelo para comparar pacientes con el mismo diagnóstico. Sin esa referencia, un desvío de consumo era difícil de ver, el costo difícil de explicar y la eficiencia del tratamiento difícil de evaluar. El historial vivía fragmentado: nadie consolidaba el consumo acumulado, y nadie lo veía mientras ocurría.",
                "There was no model for comparing patients with the same diagnosis. Without that reference, a deviation in consumption was hard to see, the cost hard to explain, and the efficiency of the treatment hard to assess. The history lived in fragments: no one consolidated cumulative consumption, and no one saw it while it was happening.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Con Zonda se armó un modelo estadístico de tipificación de tratamientos. Traza la curva histórica de prácticas médicas por diagnóstico y, a partir de esa curva, define el consumo esperado para cada tipo de práctica y cada patología. Esos estándares quedaron en tableros que se actualizan en tiempo real.",
                "With Zonda they built a statistical model that classifies treatments. It traces the historical curve of medical services by diagnosis and, from that curve, defines the expected consumption for each type of service and each condition. Those standards live on dashboards that update in real time.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "El tablero mira en dos direcciones. Hacia atrás, identifica el desvío y lo separa en sobreconsumo o subutilización. Hacia el día de hoy, marca el caso que se aparta del estándar mientras el área de auditoría médica todavía puede intervenir, no cuando el período ya cerró.",
                "The dashboard looks in two directions. Looking back, it identifies the deviation and separates it into overuse or underuse. Looking at today, it flags the case that departs from the standard while the medical audit team can still intervene, not after the period has closed.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Apareció así una referencia común, armada con la evidencia de los propios tratamientos. Las curvas se ven completas y en el momento. La auditoría tarda menos y detecta antes. El presupuesto y el planeamiento de recursos se apoyan en esa curva, no en el promedio que cada área recordaba.",
                "A shared reference appeared, built from the evidence of their own treatments. The curves are visible in full, as they happen. Audits take less time and catch issues sooner. Budgeting and resource planning rest on that curve, not on the average each team remembered.",
              )}
            </p>

            <h2>
              {tr(
                locale,
                "La visita informada y la visita hecha",
                "The reported visit and the visit that happened",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "El otro punto crítico era la práctica domiciliaria. Había diferencias entre las visitas que los profesionales reportaban y las que efectivamente se habían realizado. Cada diferencia era una pérdida, y también una duda sobre la transparencia de la operación. Sin trazabilidad ni validación automática, la auditoría dependía de procesos manuales lentos y de una carga administrativa que no acompañaba el volumen.",
                "The other critical point was the home visit. There were gaps between the visits professionals reported and the ones that had actually taken place. Each gap was a loss, and also a question about the transparency of the operation. Without traceability or automatic validation, the audit depended on slow manual processes and an administrative load that could not keep up with the volume.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "El módulo de detección de fraude junta tres datos que antes estaban separados: la ubicación del profesional, las reglas del plan y una pregunta directa al paciente. Con eso aplica dos controles.",
                "The fraud-detection module brings together three data points that used to be separate: the professional's location, the rules of the plan, and a direct question to the patient. With that, it applies two controls.",
              )}
            </p>
            <p>
              <strong>
                {tr(locale, "Visitas por encima del plan.", "Visits above the plan.")}
              </strong>{" "}
              {tr(
                locale,
                "Si una visita se informa por encima de lo autorizado, o fuera del rango del plan terapéutico, el sistema la detecta y la descuenta de lo que se reconoce. No queda esperando una revisión posterior.",
                "If a visit is reported above what was authorized, or outside the range of the treatment plan, the system detects it and deducts it from what is recognized. It does not wait for a later review.",
              )}
            </p>
            <p>
              <strong>
                {tr(
                  locale,
                  "Visitas que no se realizaron.",
                  "Visits that did not take place.",
                )}
              </strong>{" "}
              {tr(
                locale,
                "En el momento de la visita, el sistema mide la distancia entre el profesional y el domicilio del paciente. Si esa distancia no es consistente con una visita hecha ahí, envía un mensaje automático al paciente por el canal de mensajería segura de Zonda y le pide que confirme la prestación.",
                "At the time of the visit, the system measures the distance between the professional and the patient's home. If that distance is not consistent with a visit made there, it sends the patient an automatic message through Zonda's secure messaging channel and asks them to confirm the service.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "El resultado de los dos controles es directo: las visitas que se informaron y no se realizaron se detectan y se eliminan de lo que la operación reconoce.",
                "The result of the two controls is direct: visits that were reported and did not take place are detected and removed from what the operation recognizes.",
              )}
            </p>

            <h2>
              {tr(locale, "Lo que coordinación ve hoy", "What coordination sees today")}
            </h2>
            <p>
              {tr(
                locale,
                "Lo que antes había que armar al final del día se ve mientras sucede.",
                "What used to be assembled at the end of the day is visible while it happens.",
              )}
            </p>

            <figure className="!my-10">
              <div className="overflow-hidden">
                <Image
                  src="/assets/customer-stories/interdomxzonda.png"
                  alt={tr(
                    locale,
                    "Monitor operativo de Interdom construido sobre Zonda: mapa en vivo de pacientes por especialidad, pacientes sin profesional asignado y alertas",
                    "Interdom operations monitor built on Zonda: a live map of patients by specialty, patients with no professional assigned, and alerts",
                  )}
                  width={1118}
                  height={976}
                  sizes="(min-width: 768px) 672px, 100vw"
                  className="h-auto w-[111.2%] max-w-none -mb-[7.4%] -ml-[5.6%] -mt-[3.8%]"
                />
              </div>
              <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
                {tr(
                  locale,
                  "El monitor operativo de Interdom, construido con la API de Zonda. Pacientes por especialidad en un mapa en vivo, asignaciones pendientes y alertas en una sola vista.",
                  "Interdom's operations monitor, built with the Zonda API. Patients by specialty on a live map, pending assignments, and alerts in a single view.",
                )}
              </figcaption>
            </figure>

            <p>
              {tr(
                locale,
                "Cada profesional recibe la agenda, consulta el historial y registra la atención desde la app. La información llega a coordinación en el momento, sin una segunda carga. El monitor reúne profesionales, móviles, visitas, alertas y pacientes que todavía no tienen asignación. Las integraciones con financiadores, facturación y el resto de las herramientas operativas leen la misma base: hay 12 activas. Menos validación manual, menos error, menos tiempo hasta el cobro.",
                "Each professional receives the schedule, checks the history, and records the care from the app. The information reaches coordination at that moment, without a second entry. The monitor brings together professionals, vehicles, visits, alerts, and patients who still have no assignment. Integrations with payers, billing, and the rest of the operational tools read the same base: 12 are active. Less manual validation, fewer errors, less time to payment.",
              )}
            </p>

            <figure className="!my-12 border-l-2 border-foreground/20 pl-6">
              <blockquote className="font-display text-2xl font-medium leading-snug tracking-[-0.03em] text-foreground">
                {tr(
                  locale,
                  "“Zonda se convirtió en el sistema nervioso de nuestra operación.”",
                  "“Zonda became the nervous system of our operation.”",
                )}
              </blockquote>
              <figcaption className="mt-4 text-base leading-6 text-muted-foreground">
                <span className="font-semibold text-foreground">
                  Gabriel Alonso
                </span>
                {tr(
                  locale,
                  ", Coordinación General de Operaciones, Interdom Argentina",
                  ", General Coordinator of Operations, Interdom Argentina",
                )}
              </figcaption>
            </figure>

            <h2>{tr(locale, "Lo que cambió", "What changed")}</h2>
            <p>
              {tr(
                locale,
                "Sin la doble carga entre el campo y la coordinación, los costos operativos bajaron un 23%. Como cada prestación queda registrada en el momento y se valida contra la misma base —el plan, la ubicación, la confirmación del paciente—, el fraude en facturación bajó un 30%. En el camino, Interdom procesó más de un millón de registros clínicos: visitas, evoluciones y novedades que hoy se consultan como memoria de la operación, no como una pila de planillas.",
                "Without the double entry between the field and coordination, operating costs fell by 23%. Because each service is recorded at the time and validated against the same base — the plan, the location, the patient's confirmation — billing fraud fell by 30%. Along the way, Interdom processed more than one million clinical records: visits, progress notes, and updates that are now consulted as the memory of the operation, not as a stack of spreadsheets.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Lo demás no entra en un porcentaje, y pesa igual. Hay estándares de consumo por diagnóstico, construidos con la historia real de los tratamientos. Las curvas se monitorean en tiempo real. La auditoría interviene antes, y el presupuesto se planea con esa evidencia. Una visita informada que no se realizó deja de pasar como si hubiera ocurrido.",
                "The rest does not fit in a percentage, and it weighs the same. There are consumption standards by diagnosis, built from the real history of the treatments. The curves are monitored in real time. The audit steps in sooner, and the budget is planned with that evidence. A reported visit that did not take place no longer passes as if it had.",
              )}
            </p>

            <h2>{tr(locale, "Lo que sigue", "What comes next")}</h2>
            <p>
              {tr(
                locale,
                "Cada visita, cada recorrido y cada decisión asistencial deja una señal en la misma base. El paso siguiente es usar esa memoria para anticipar el desvío: ajustar recursos y acompañar mejor cómo evoluciona cada paciente.",
                "Each visit, each route, and each care decision leaves a signal in the same base. The next step is to use that memory to anticipate a deviation: adjust resources and follow more closely how each patient evolves.",
              )}
            </p>
          </div>
        </div>
      </article>

      {otherStories.length > 0 && (
        <section className="border-t border-border px-6 py-14 sm:px-8">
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
