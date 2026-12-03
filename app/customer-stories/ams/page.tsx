import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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

function challenges(locale: Locale) {
  return [
    {
      title: tr(locale, "Ineficiencia operativa.", "Operational inefficiency."),
      copy: tr(
        locale,
        "Tareas administrativas que se repetían, y conciliaciones que dependían de alguien sentado a revisarlas.",
        "Administrative tasks that repeated, and reconciliations that depended on someone sitting down to review them.",
      ),
    },
    {
      title: tr(locale, "Riesgo financiero.", "Financial risk."),
      copy: tr(
        locale,
        "Inconsistencias, errores de imputación y poca claridad para ver un débito y actuar sobre él.",
        "Inconsistencies, posting errors, and little clarity to see a debit and act on it.",
      ),
    },
    {
      title: tr(locale, "Falta de visibilidad.", "Lack of visibility."),
      copy: tr(
        locale,
        "La información estaba dispersa. Seguir una prestación desde que se realizaba hasta el cobro y la liquidación llevaba armar el recorrido a mano.",
        "Information was scattered. Following a service from the moment it was delivered through collection and settlement meant assembling the path by hand.",
      ),
    },
  ];
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: tr(
      locale,
      "De una operación fragmentada a un ciclo de ingresos conectado de punta a punta",
      "From a fragmented operation to a revenue cycle connected end to end",
    ),
    description: tr(
      locale,
      "Cómo la Asociación Médica Sarmiento conectó prestaciones, facturación, cobranzas y liquidaciones de su red de prestadores con Zonda.",
      "How Asociación Médica Sarmiento connected services, billing, collections, and settlements for its provider network with Zonda.",
    ),
  };
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const proseLink = cn(
  "font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground",
  focusRing,
);

const articleBody =
  "mx-auto max-w-2xl space-y-6 text-lg leading-8 text-foreground/85 [&_h2]:!mt-16 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-[-0.03em] [&_h2]:text-foreground sm:[&_h2]:text-3xl [&_strong]:font-semibold [&_strong]:text-foreground";

export default async function AmsCustomerStoryPage() {
  const locale = await getLocale();
  const otherStories = testimonials.filter(
    (story) => story.id !== "ams" && story.href,
  );

  return (
    <StorySheet>
      <article>
        <header className="px-6 pb-12 pt-12 sm:px-8 sm:pt-14">
          <div className="mx-auto max-w-2xl">
            <p className="text-sm text-muted-foreground">
              {tr(locale, "Caso de estudio", "Case study")} ·{" "}
              {tr(locale, "Ciclo de ingresos")}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.12] tracking-[-0.035em] sm:text-5xl">
              {tr(
                locale,
                "De una operación fragmentada a un ciclo de ingresos conectado de punta a punta.",
                "From a fragmented operation to a revenue cycle connected end to end",
              )}
            </h1>
            <p className="mt-6 text-xl leading-8 text-foreground/80">
              {tr(
                locale,
                "Cómo Zonda transformó la gestión de prestaciones, facturación, cobranzas y liquidaciones de una red de prestadores de salud.",
                "How Zonda transformed the management of services, billing, collections, and settlements for a network of health providers.",
              )}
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
                {tr(locale, "Asociaciones médicas")}
              </Link>
            </p>
          </div>
        </header>

        <div className="px-6 pb-16 sm:px-8">
          <div className={articleBody}>
            <h2 className="!mt-0">
              {tr(
                locale,
                "Múltiples financiadores, procesos desconectados",
                "Multiple payers, disconnected processes",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "La Asociación Médica Sarmiento conecta profesionales e instituciones de salud con varias obras sociales y financiadores. Cada uno opera con sus propios sistemas, nomencladores, convenios, valores y formas de facturar.",
                "Asociación Médica Sarmiento connects health professionals and institutions with several health plans and payers. Each one operates with its own systems, nomenclatures, agreements, prices, and ways of billing.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Para mover ese ecosistema, AMS dependía de procesos manuales y de fuentes que no se hablaban. Los equipos consultaban plataformas distintas, descargaban archivos, verificaban prestaciones y volvían a cargar la información para facturar y liquidar.",
                "To run that ecosystem, AMS depended on manual processes and on sources that did not talk to each other. Teams checked different platforms, downloaded files, verified services, and entered the information again in order to bill and settle.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "La complejidad seguía después de la factura. El pago a profesionales e instituciones depende de lo que se cobra de cada financiador, y en el medio aparecen débitos, retenciones, diferencias de valores y ajustes retroactivos.",
                "The complexity continued after the invoice. Payment to professionals and institutions depends on what is collected from each payer, and along the way there are debits, withholdings, price differences, and retroactive adjustments.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Esa fragmentación se veía en tres frentes.",
                "That fragmentation showed up on three fronts.",
              )}
            </p>
            {challenges(locale).map((challenge) => (
              <p key={challenge.title}>
                <strong>{challenge.title}</strong> {challenge.copy}
              </p>
            ))}
            <p>
              {tr(
                locale,
                "AMS necesitaba conectar todo su",
                "AMS needed to connect its entire",
              )}{" "}
              <Link href="/use-cases/revenue-cycle" className={proseLink}>
                {tr(locale, "ciclo de ingresos", "revenue cycle")}
              </Link>
              .
            </p>

            <h2>
              {tr(
                locale,
                "Una infraestructura común para toda la operación",
                "A shared infrastructure for the whole operation",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "Zonda integró los flujos de información de AMS y de sus financiadores. Conectó los sistemas que ya existían y automatizó procesos del ciclo de ingresos sobre esa base. La organización siguió con su infraestructura: lo que cambió fue la capa que la une.",
                "Zonda integrated the information flows of AMS and its payers. It connected the systems that already existed and automated revenue-cycle processes on that base. The organization kept its infrastructure: what changed was the layer that joins it.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "El trabajo se concentró en tres áreas. Las tres se apoyan en la misma información, la de la",
                "The work focused on three areas. All three rest on the same information, that of",
              )}{" "}
              <Link href="/use-cases/multi-payer-care" className={proseLink}>
                {tr(locale, "atención con múltiples financiadores", "multi-payer care")}
              </Link>
              .
            </p>

            <h2>
              {tr(
                locale,
                "Facturación, con las reglas de cada financiador",
                "Billing, with each payer's rules",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "La información que llegaba de distintos financiadores pasó a una estructura común de prestaciones, convenios, nomencladores y valores.",
                "Information arriving from different payers moved into a shared structure of services, agreements, nomenclatures, and prices.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Con eso bajó la carga de volver a tipear lo mismo. La preparación de la facturación se simplificó, y las reglas particulares de cada financiador quedaron dentro de un proceso único, en lugar de un circuito distinto por cada uno.",
                "That reduced the burden of typing the same thing again. Preparing the billing got simpler, and each payer's particular rules sat inside a single process, instead of a separate circuit for each one.",
              )}
            </p>

            <h2>
              {tr(
                locale,
                "Cobranzas y liquidaciones que se pueden seguir",
                "Collections and settlements that can be traced",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "Cada prestación quedó vinculada a su facturación, a los débitos, a los ajustes, a la cobranza y a la liquidación del profesional o la institución que la realizó.",
                "Each service was linked to its billing, to the debits, to the adjustments, to the collection, and to the settlement of the professional or institution that delivered it.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "La operación conserva su origen y el prestador al que corresponde. Desde ahí se ve la diferencia entre lo facturado, lo que el financiador reconoció y lo que efectivamente se cobró.",
                "The operation keeps its origin and the provider it belongs to. From there, the difference is visible between what was billed, what the payer recognized, and what was actually collected.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "El circuito también contempla dos movimientos habituales de la gestión financiera en salud: las refacturaciones y las diferencias que aparecen cuando un valor se actualiza hacia atrás.",
                "The circuit also covers two ordinary movements in health financial management: rebilling, and the differences that appear when a price is updated retroactively.",
              )}
            </p>

            <h2>
              {tr(
                locale,
                "Una sola visión de la operación",
                "A single view of the operation",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "Esa información consolidada alimenta tableros. AMS puede mirar la operación desde un mismo lugar: cómo se distribuyen los ingresos por financiador, cómo evolucionan cobranzas y débitos, dónde aparece una inconsistencia y qué indicadores importan para gestionar la red y acompañar su crecimiento.",
                "That consolidated information feeds dashboards. AMS can look at the operation from one place: how revenue is distributed by payer, how collections and debits evolve, where an inconsistency appears, and which indicators matter for managing the network and supporting its growth.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Es la capa de",
                "It is the",
              )}{" "}
              <Link href="/use-cases/analytics" className={proseLink}>
                {tr(locale, "analítica", "analytics")}
              </Link>{" "}
              {tr(
                locale,
                "sobre el ciclo de ingresos, disponible mientras la operación ocurre.",
                "layer on the revenue cycle, available while the operation is happening.",
              )}
            </p>

            <h2>
              {tr(
                locale,
                "Más control sobre cada prestación y cada ingreso",
                "More control over each service and each payment",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "El circuito dejó de apoyarse en información dispersa y en tareas que había que reconstruir a mano. La operación quedó más integrada, más trazable y en condiciones de crecer.",
                "The circuit stopped depending on scattered information and on tasks that had to be reconstructed by hand. The operation became more integrated, more traceable, and ready to grow.",
              )}
            </p>
            <p>
              <strong>
                {tr(locale, "Menos trabajo administrativo.", "Less administrative work.")}
              </strong>{" "}
              {tr(
                locale,
                "Al integrar las fuentes, desaparecieron tareas que se repetían y se simplificaron la facturación y la liquidación.",
                "By integrating the sources, repeated tasks disappeared, and billing and settlement got simpler.",
              )}
            </p>
            <p>
              <strong>
                {tr(locale, "Mayor control financiero.", "Greater financial control.")}
              </strong>{" "}
              {tr(
                locale,
                "Seguir la prestación permite atar facturación, débitos, cobranzas y pagos, y resolver una inconsistencia con el contexto a la vista.",
                "Following the service makes it possible to tie billing, debits, collections, and payments together, and to resolve an inconsistency with the context in view.",
              )}
            </p>
            <p>
              <strong>
                {tr(
                  locale,
                  "Más información para decidir.",
                  "More information for decisions.",
                )}
              </strong>{" "}
              {tr(
                locale,
                "Los tableros muestran la operación junta. Desde ahí se ven desvíos y oportunidades de mejora.",
                "The dashboards show the operation together. From there, deviations and opportunities to improve are visible.",
              )}
            </p>
            <p>
              <strong>
                {tr(
                  locale,
                  "Una base para seguir creciendo.",
                  "A base for continued growth.",
                )}
              </strong>{" "}
              {tr(
                locale,
                "Sumar un financiador nuevo dejó de ser un circuito aparte. Sobre la misma infraestructura, AMS puede ampliar los servicios digitales que ofrece a sus profesionales.",
                "Adding a new payer stopped being a separate circuit. On the same infrastructure, AMS can expand the digital services it offers its professionals.",
              )}
            </p>

            <h2>
              {tr(
                locale,
                "Hacia una red de salud conectada",
                "Toward a connected health network",
              )}
            </h2>
            <p>
              {tr(
                locale,
                "Lo que hizo AMS muestra que la interoperabilidad también ordena los flujos financieros que sostienen la atención. Al integrar los sistemas que ya estaban, Zonda dejó una base para extender la digitalización hacia una experiencia única para el profesional, con varios financiadores y una sola forma de trabajar.",
                "What AMS did shows that interoperability also organizes the financial flows that sustain care. By integrating the systems that were already there, Zonda left a base for extending digitization toward a single experience for the professional, with several payers and one way of working.",
              )}
            </p>
            <p>
              {tr(
                locale,
                "Una prestación. Una transacción trazable. Un ciclo de ingresos conectado.",
                "One service. One traceable transaction. One connected revenue cycle.",
              )}
            </p>
            <p>
              <Link
                href="/use-cases/revenue-cycle"
                className={cn(
                  "inline-flex items-center gap-2 text-base font-semibold text-foreground",
                  focusRing,
                )}
              >
                {tr(locale, "Explorar ciclo de ingresos", "Explore the revenue cycle")}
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
