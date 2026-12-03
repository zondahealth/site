import Link from "next/link";

import { Button } from "@/components/ui/button/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder/ImagePlaceholder";
import { Pending } from "@/components/ui/pending/Pending";
import { getLocale } from "@/lib/i18n";
import { tr } from "@/lib/translate";

const changes = [
  {
    before: "Cada área consultaba un sistema distinto para el mismo caso",
    beforeEn: "Each department checked a different system for the same case",
    after: "Admisión, auditoría y facturación trabajan sobre el mismo dato",
    afterEn: "Admissions, audit, and billing work from the same data",
  },
  {
    before: "Los débitos se descubrían cuando llegaba la liquidación",
    beforeEn: "Debits turned up only when the settlement arrived",
    after: "Las inconsistencias se ven antes de presentar",
    afterEn: "Inconsistencies show up before you submit",
  },
  {
    before: "Sumar un financiador nuevo era un proyecto de meses",
    beforeEn: "Adding a new payer was a months-long project",
    after: "Se conecta como una fuente más",
    afterEn: "It connects as one more source",
  },
] as const;

export async function ProofSection() {
  const locale = await getLocale();
  return (
    <section aria-labelledby="proof-title" className="px-6 sm:px-10 md:px-16">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20">
        <ImagePlaceholder
          width={560}
          height={680}
          label={tr(
            locale,
            "Retrato en lineart (mismo grabado que Hipócrates/Higea) de la persona real de Interdom que da la cita, en su lugar de trabajo. Opcional: al hacer click abre un video de 30–60 s con subtítulos.",
            "Line-art portrait (the same engraving as Hippocrates/Hygeia) of the real person at Interdom who gives the quote, at their workplace. Optional: clicking opens a 30–60 s video with subtitles.",
          )}
        />

        <figure>
          <h2 id="proof-title" className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            {tr(
              locale,
              "Cómo cambió la operación de Interdom",
              "How Interdom's operation changed",
            )}
          </h2>

          <dl className="mt-10 divide-y divide-foreground/10 border-y border-foreground/10">
            {changes.map(({ before, beforeEn, after, afterEn }) => (
              <div key={before} className="grid gap-2 py-5 sm:grid-cols-2 sm:gap-8">
                <dt className="text-sm leading-relaxed text-muted-foreground">
                  <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.14em]">{tr(locale, "Antes", "Before")}</span>
                  {tr(locale, before, beforeEn)}
                </dt>
                <dd className="text-sm font-medium leading-relaxed text-foreground">
                  <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#174C62]">{tr(locale, "Con Zonda", "With Zonda")}</span>
                  {tr(locale, after, afterEn)}
                </dd>
              </div>
            ))}
          </dl>

          <blockquote className="mt-10 font-display text-xl font-medium leading-snug tracking-tight text-foreground sm:text-2xl">
            <Pending>
              {tr(
                locale,
                "“[Cita real sobre cómo cambió el trabajo del equipo. Ej: ‘Dejamos de discutir qué dato era el correcto y empezamos a resolver los casos.’]”",
                "“[A real quote about how the team's work changed. E.g. ‘We stopped arguing about which data point was right and started resolving the cases.’]”",
              )}
            </Pending>
          </blockquote>
          <figcaption className="mt-4 text-sm text-muted-foreground">
            <Pending>{tr(locale, "[Nombre Apellido]", "[Name Surname]")}</Pending>,{" "}
            <Pending>{tr(locale, "[Cargo]", "[Role]")}</Pending> ·
            Interdom
          </figcaption>

          <Button variant="black" className="mt-8" asChild>
            <Link href="/customer-stories/interdom">
              {tr(locale, "Leer el caso completo", "Read the full case")}
            </Link>
          </Button>
        </figure>
      </div>
    </section>
  );
}
