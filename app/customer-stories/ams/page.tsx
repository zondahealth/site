import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { StorySheet } from "@/components/customer-stories/StorySheet";
import { testimonials } from "@/components/testimonials/stories";
import { CtaBanner } from "@/components/ui/cta-banner/CtaBanner";
import { cn } from "@/components/ui/utils";

export const metadata: Metadata = {
  title:
    "De una operación fragmentada a un ciclo de ingresos conectado de punta a punta",
  description:
    "Cómo la Asociación Médica Sarmiento conectó prestaciones, facturación, cobranzas y liquidaciones de su red de prestadores con Zonda.",
};

const otherStories = testimonials.filter(
  (story) => story.id !== "ams" && story.href,
);

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const proseLink = cn(
  "font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground",
  focusRing,
);

const articleBody =
  "mx-auto max-w-2xl space-y-6 text-lg leading-8 text-foreground/85 [&_h2]:!mt-16 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-[-0.03em] [&_h2]:text-foreground sm:[&_h2]:text-3xl [&_strong]:font-semibold [&_strong]:text-foreground";

const challenges = [
  {
    title: "Ineficiencia operativa.",
    copy: "Tareas administrativas que se repetían, y conciliaciones que dependían de alguien sentado a revisarlas.",
  },
  {
    title: "Riesgo financiero.",
    copy: "Inconsistencias, errores de imputación y poca claridad para ver un débito y actuar sobre él.",
  },
  {
    title: "Falta de visibilidad.",
    copy: "La información estaba dispersa. Seguir una prestación desde que se realizaba hasta el cobro y la liquidación llevaba armar el recorrido a mano.",
  },
] as const;

export default function AmsCustomerStoryPage() {
  return (
    <StorySheet>
      <article>
        <header className="px-6 pb-12 pt-12 sm:px-8 sm:pt-14">
          <div className="mx-auto max-w-2xl">
            <p className="text-sm text-muted-foreground">
              Caso de estudio · Ciclo de ingresos
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.12] tracking-[-0.035em] sm:text-5xl">
              De una operación fragmentada a un ciclo de ingresos conectado de
              punta a punta.
            </h1>
            <p className="mt-6 text-xl leading-8 text-foreground/80">
              Cómo Zonda transformó la gestión de prestaciones, facturación,
              cobranzas y liquidaciones de una red de prestadores de salud.
            </p>
            <p className="mt-8 border-t border-border pt-6 text-sm leading-5 text-muted-foreground">
              <span className="font-semibold text-foreground">
                Asociación Médica Sarmiento
              </span>
              <Link
                href="/industries/medical-associations"
                className={cn(
                  "mt-0.5 block underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground",
                  focusRing,
                )}
              >
                Asociaciones médicas
              </Link>
            </p>
          </div>
        </header>

        <div className="px-6 pb-16 sm:px-8">
          <div className={articleBody}>
            <h2 className="!mt-0">
              Múltiples financiadores, procesos desconectados
            </h2>
            <p>
              La Asociación Médica Sarmiento conecta profesionales e
              instituciones de salud con varias obras sociales y financiadores.
              Cada uno opera con sus propios sistemas, nomencladores, convenios,
              valores y formas de facturar.
            </p>
            <p>
              Para mover ese ecosistema, AMS dependía de procesos manuales y de
              fuentes que no se hablaban. Los equipos consultaban plataformas
              distintas, descargaban archivos, verificaban prestaciones y
              volvían a cargar la información para facturar y liquidar.
            </p>
            <p>
              La complejidad seguía después de la factura. El pago a
              profesionales e instituciones depende de lo que se cobra de cada
              financiador, y en el medio aparecen débitos, retenciones,
              diferencias de valores y ajustes retroactivos.
            </p>
            <p>Esa fragmentación se veía en tres frentes.</p>
            {challenges.map((challenge) => (
              <p key={challenge.title}>
                <strong>{challenge.title}</strong> {challenge.copy}
              </p>
            ))}
            <p>
              AMS necesitaba conectar todo su{" "}
              <Link href="/use-cases/revenue-cycle" className={proseLink}>
                ciclo de ingresos
              </Link>
              .
            </p>

            <h2>Una infraestructura común para toda la operación</h2>
            <p>
              Zonda integró los flujos de información de AMS y de sus
              financiadores. Conectó los sistemas que ya existían y automatizó
              procesos del ciclo de ingresos sobre esa base. La organización
              siguió con su infraestructura: lo que cambió fue la capa que la
              une.
            </p>
            <p>
              El trabajo se concentró en tres áreas. Las tres se apoyan en la
              misma información, la de la{" "}
              <Link href="/use-cases/multi-payer-care" className={proseLink}>
                atención con múltiples financiadores
              </Link>
              .
            </p>

            <h2>Facturación, con las reglas de cada financiador</h2>
            <p>
              La información que llegaba de distintos financiadores pasó a una
              estructura común de prestaciones, convenios, nomencladores y
              valores.
            </p>
            <p>
              Con eso bajó la carga de volver a tipear lo mismo. La preparación
              de la facturación se simplificó, y las reglas particulares de
              cada financiador quedaron dentro de un proceso único, en lugar de
              un circuito distinto por cada uno.
            </p>

            <h2>Cobranzas y liquidaciones que se pueden seguir</h2>
            <p>
              Cada prestación quedó vinculada a su facturación, a los débitos,
              a los ajustes, a la cobranza y a la liquidación del profesional o
              la institución que la realizó.
            </p>
            <p>
              La operación conserva su origen y el prestador al que
              corresponde. Desde ahí se ve la diferencia entre lo facturado, lo
              que el financiador reconoció y lo que efectivamente se cobró.
            </p>
            <p>
              El circuito también contempla dos movimientos habituales de la
              gestión financiera en salud: las refacturaciones y las
              diferencias que aparecen cuando un valor se actualiza hacia
              atrás.
            </p>

            <h2>Una sola visión de la operación</h2>
            <p>
              Esa información consolidada alimenta tableros. AMS puede mirar la
              operación desde un mismo lugar: cómo se distribuyen los ingresos
              por financiador, cómo evolucionan cobranzas y débitos, dónde
              aparece una inconsistencia y qué indicadores importan para
              gestionar la red y acompañar su crecimiento.
            </p>
            <p>
              Es la capa de{" "}
              <Link href="/use-cases/analytics" className={proseLink}>
                analítica
              </Link>{" "}
              sobre el ciclo de ingresos, disponible mientras la operación
              ocurre.
            </p>

            <h2>Más control sobre cada prestación y cada ingreso</h2>
            <p>
              El circuito dejó de apoyarse en información dispersa y en tareas
              que había que reconstruir a mano. La operación quedó más
              integrada, más trazable y en condiciones de crecer.
            </p>
            <p>
              <strong>Menos trabajo administrativo.</strong> Al integrar las
              fuentes, desaparecieron tareas que se repetían y se simplificaron
              la facturación y la liquidación.
            </p>
            <p>
              <strong>Mayor control financiero.</strong> Seguir la prestación
              permite atar facturación, débitos, cobranzas y pagos, y resolver
              una inconsistencia con el contexto a la vista.
            </p>
            <p>
              <strong>Más información para decidir.</strong> Los tableros
              muestran la operación junta. Desde ahí se ven desvíos y
              oportunidades de mejora.
            </p>
            <p>
              <strong>Una base para seguir creciendo.</strong> Sumar un
              financiador nuevo dejó de ser un circuito aparte. Sobre la misma
              infraestructura, AMS puede ampliar los servicios digitales que
              ofrece a sus profesionales.
            </p>

            <h2>Hacia una red de salud conectada</h2>
            <p>
              Lo que hizo AMS muestra que la interoperabilidad también ordena
              los flujos financieros que sostienen la atención. Al integrar los
              sistemas que ya estaban, Zonda dejó una base para extender la
              digitalización hacia una experiencia única para el profesional,
              con varios financiadores y una sola forma de trabajar.
            </p>
            <p>
              Una prestación. Una transacción trazable. Un ciclo de ingresos
              conectado.
            </p>
            <p>
              <Link
                href="/use-cases/revenue-cycle"
                className={cn(
                  "inline-flex items-center gap-2 text-base font-semibold text-foreground",
                  focusRing,
                )}
              >
                Explorar ciclo de ingresos
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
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
