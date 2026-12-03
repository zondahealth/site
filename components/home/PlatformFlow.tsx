import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button/button";
import { getLocale } from "@/lib/i18n";
import { tr } from "@/lib/translate";

const modules = [
  {
    title: "Multifinanciador",
    titleEn: "Multi-payer",
    copy: "Conectate una sola vez y operá con todos tus financiadores: cobertura, autorizaciones y reglas disponibles en el mismo flujo.",
    copyEn:
      "Connect once and work with every payer: coverage, authorizations, and rules available in the same flow.",
    href: "/use-cases/multi-payer-care",
    image: "/assets/home/products/1.png",
    imageAlt:
      "Institución conectada a financiadores como OSDE, Medicus, Sura, Omint y Medifé.",
    imageAltEn:
      "An organization connected to payers such as OSDE, Medicus, Sura, Omint, and Medifé.",
  },
  {
    title: "Ingresos y cobranzas",
    titleEn: "Revenue and collections",
    copy: "Seguí cada prestación desde la orden hasta el cobro, anticipá débitos y reducí los rechazos antes de presentar la factura.",
    copyEn:
      "Follow each service from the order through to payment, anticipate debits, and reduce denials before you submit the invoice.",
    href: "/use-cases/revenue-cycle",
    image: "/assets/home/products/2.png",
    imageAlt:
      "Liquidación de una sesión médica, con el profesional, el monto y la cuenta verificada.",
    imageAltEn:
      "Settlement of a medical visit, with the professional, the amount, and the verified account.",
  },
  {
    title: "Fraude y riesgo",
    titleEn: "Fraud and risk",
    copy: "Detectá prestaciones duplicadas, consumos fuera de patrón e inconsistencias antes del pago, con evidencia para que tu equipo actúe.",
    copyEn:
      "Detect duplicate services, out-of-pattern utilization, and inconsistencies before payment, with evidence your team can act on.",
    href: "/use-cases/fraud-risk-prevention",
    image: "/assets/home/products/3.png",
    imageAlt: "Alerta de anomalía con un monto y una ubicación sospechosa.",
    imageAltEn: "An anomaly alert with an amount and a suspicious location.",
  },
  {
    title: "Operaciones digitales",
    titleEn: "Digital operations",
    copy: "Digitalizá procesos que todavía viven en papel y conectá a tus equipos con herramientas simples para gestionar cada caso.",
    copyEn:
      "Digitize processes that still live on paper, and connect your teams with simple tools to manage each case.",
    href: "/use-cases/operations",
    image: "/assets/home/products/4.png",
    imageAlt:
      "Panel de una red de clínicas con ingresos, egresos y el detalle de cada transacción.",
    imageAltEn:
      "A clinic-network dashboard with revenue, expenses, and the detail of each transaction.",
  },
] as const;

export async function PlatformFlow() {
  const locale = await getLocale();

  return (
    <section aria-labelledby="platform-title" className="px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col items-start gap-6">
          <h2 id="platform-title" className="max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {tr(
              locale,
              "Soluciones para los desafíos concretos de tu operación.",
              "Solutions for the specific challenges in your operation.",
            )}
          </h2>
          <Button variant="black" asChild>
            <Link href="/solutions">{tr(locale, "Ver la plataforma", "See the platform")}</Link>
          </Button>
        </header>

        <ol className="mt-16 lg:mt-24">
          {modules.map(({ title, titleEn, copy, copyEn, href, image, imageAlt, imageAltEn }) => (
            <li key={title} className="grid gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-16">
              <div className="flex flex-col pt-4 lg:pt-6">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {tr(locale, title, titleEn)}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  {tr(locale, copy, copyEn)}
                </p>
                <Link href={href} className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#164a7c]">
                  {tr(locale, "Cómo funciona", "How it works")}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <Image
                src={image}
                alt={tr(locale, imageAlt, imageAltEn)}
                width={1732}
                height={908}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="h-auto w-full rounded-lg"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
