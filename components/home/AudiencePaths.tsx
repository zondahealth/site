"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { useTx } from "@/components/LanguageProvider";

const audiences = [
  {
    title: "Financiadores",
    titleEn: "Payers",
    tasks: [
      ["Validar cobertura en tiempo real", "Validate coverage in real time"],
      ["Auditar prestaciones antes de pagar", "Audit services before payment"],
      ["Detectar consumos anómalos", "Detect unusual utilization"],
    ],
    href: "/industries/payers",
  },
  {
    title: "Hospitales y clínicas",
    titleEn: "Hospitals and clinics",
    tasks: [
      ["Confirmar elegibilidad en la admisión", "Confirm eligibility at admission"],
      ["Reducir débitos y rechazos", "Reduce debits and denials"],
      ["Seguir cada caso hasta el cobro", "Follow each case through to payment"],
    ],
    href: "/industries/hospitals",
  },
  {
    title: "Atención primaria",
    titleEn: "Primary care",
    tasks: [
      ["Organizar la población a cargo", "Organize the population in your care"],
      ["Anticipar necesidades de atención", "Anticipate care needs"],
      ["Reducir tareas administrativas", "Reduce administrative work"],
    ],
    href: "/industries/primary-care",
  },
  {
    title: "Laboratorios",
    titleEn: "Laboratories",
    tasks: [
      ["Conectar órdenes y resultados", "Connect orders and results"],
      ["Validar cobertura antes de atender", "Validate coverage before the visit"],
      ["Integrar la información clínica", "Integrate clinical information"],
    ],
    href: "/industries/laboratories",
  },
  {
    title: "Farmacias",
    titleEn: "Pharmacies",
    tasks: [
      ["Validar recetas y coberturas", "Validate prescriptions and coverage"],
      ["Reducir rechazos en mostrador", "Reduce denials at the counter"],
      ["Tener trazabilidad de cada dispensa", "Trace every dispense"],
    ],
    href: "/industries/pharmacies",
  },
  {
    title: "Asociaciones médicas",
    titleEn: "Medical associations",
    tasks: [
      ["Centralizar la gestión de prestaciones", "Centralize service management"],
      ["Ordenar la relación con financiadores", "Bring order to payer relationships"],
      ["Dar herramientas a los profesionales", "Give professionals the tools they need"],
    ],
    href: "/industries/medical-associations",
  },
  {
    title: "Atención domiciliaria",
    titleEn: "Home health",
    tasks: [
      ["Coordinar equipos en territorio", "Coordinate teams in the field"],
      ["Registrar cada prestación", "Record every service"],
      ["Detectar desvíos en la operación", "Detect operational deviations"],
    ],
    href: "/industries/home-health",
  },
  {
    title: "Sector público",
    titleEn: "Public sector",
    tasks: [
      ["Construir un padrón único", "Build a single registry"],
      ["Seguir programas por población", "Track programs by population"],
      ["Conectar datos entre jurisdicciones", "Connect data across jurisdictions"],
    ],
    href: "/industries/government-public-sector",
  },
] as const;

export function AudiencePaths() {
  const tx = useTx();
  const trackRef = useRef<HTMLUListElement>(null);

  function scroll(direction: "previous" | "next") {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: (direction === "next" ? 1 : -1) * track.clientWidth * 0.85,
      behavior: "smooth",
    });
  }

  return (
    <section aria-labelledby="audience-title" className="px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <header className="flex items-end justify-between gap-6">
          <h2 id="audience-title" className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {tx("Para quién es Zonda", "Who Zonda is for")}
          </h2>
          <div className="hidden items-center gap-3 sm:flex">
            <CarouselButton direction="previous" onClick={() => scroll("previous")} />
            <CarouselButton direction="next" onClick={() => scroll("next")} />
          </div>
        </header>
        <ul
          ref={trackRef}
          aria-label={tx(
            "Sectores para los que está pensada Zonda",
            "Sectors Zonda is built for",
          )}
          className="mt-12 -mr-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mr-0 sm:gap-6 sm:pr-0"
        >
          {audiences.map(({ title, titleEn, tasks, href }) => (
            <li key={title} className="w-[82vw] shrink-0 snap-start sm:w-[22rem] lg:w-[calc((100%-3rem)/3)]">
              <Link href={href} className="group flex h-full min-h-80 flex-col rounded-2xl bg-foreground/[0.04] p-6 outline-none transition-colors hover:bg-foreground/[0.07] focus-visible:ring-2 focus-visible:ring-ring sm:p-8">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">{tx(title, titleEn)}</h3>
                <ul className="mt-6 space-y-3">
                  {tasks.map(([task, taskEn]) => (
                    <li key={task} className="text-sm leading-relaxed text-muted-foreground">{tx(task, taskEn)}</li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-[#164a7c]">
                  {tx("Ver soluciones", "See solutions")}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center justify-end gap-3 sm:hidden">
          <CarouselButton direction="previous" onClick={() => scroll("previous")} />
          <CarouselButton direction="next" onClick={() => scroll("next")} />
        </div>
      </div>
    </section>
  );
}

function CarouselButton({ direction, onClick }: { direction: "previous" | "next"; onClick: () => void }) {
  const tx = useTx();
  const isNext = direction === "next";
  const Icon = isNext ? ArrowRight : ArrowLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        isNext
          ? tx("Ver siguientes sectores", "See next sectors")
          : tx("Ver sectores anteriores", "See previous sectors")
      }
      className="grid size-10 place-items-center rounded-full border border-foreground/15 text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}
