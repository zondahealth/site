export type Testimonial = {
  id: string;
  title: string;
  titleEn?: string;
  image: string;
  href?: string;
  summary?: string;
  summaryEn?: string;
  /** Route-shaped slugs. A page passes the ones it cares about as `filter`. */
  tags: readonly string[];
};

export const testimonials: readonly Testimonial[] = [
  {
    id: "interdom",
    title: "Interdom transforma su organización y se hace más eficiente",
    titleEn: "Interdom transforms its organization and runs more efficiently",
    href: "/customer-stories/interdom",
    // VALIDAR: fuente métricas Interdom — dato publicado en site-new
    summary: "Internación domiciliaria · −23% costos operativos",
    summaryEn: "Home health · −23% operating costs",
    image: "/assets/home/testimonials/t1.png",
    tags: ["home-health", "fraud-risk-prevention", "revenue-cycle"],
  },
  {
    id: "ams",
    title:
      "De una operación fragmentada a un ciclo de ingresos conectado de punta a punta",
    titleEn: "From a fragmented operation to a revenue cycle connected end to end",
    href: "/customer-stories/ams",
    summary: "Caso de estudio · Ciclo de ingresos",
    summaryEn: "Case study · Revenue cycle",
    image: "/assets/home/testimonials/t2.png",
    tags: ["revenue-cycle"],
  },
  {
    id: "pami",
    title: "Cuando los sistemas fallan, la atención no debería detenerse",
    titleEn: "When systems fail, care should not stop",
    href: "/customer-stories/pami",
    summary: "Caso de estudio · Continuidad operativa",
    summaryEn: "Case study · Operational continuity",
    image: "/assets/home/testimonials/t3.png",
    tags: ["multi-payer-care", "government-public-sector"],
  },
];

/** Stories that share at least one tag. No filter returns every story. */
export function filterTestimonials(filter?: readonly string[]) {
  if (!filter || filter.length === 0) return testimonials;

  const wanted = new Set(filter);
  return testimonials.filter((story) =>
    story.tags.some((tag) => wanted.has(tag)),
  );
}

export function hasTestimonials(filter?: readonly string[]) {
  return filterTestimonials(filter).length > 0;
}
