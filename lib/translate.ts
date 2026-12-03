import type { Locale } from "@/lib/locale";

/**
 * Spanish source string → English. Shared labels (navigation, footer, product cards).
 * Page copy passes its own English as the third argument of `tr`.
 */
const dictionary: Record<string, string> = {
  "Inteligencia y datos": "Intelligence and data",
  "Agentes de IA": "AI agents",
  "Agentes que responden en lenguaje natural sobre datos clínicos, operativos y financieros conectados.":
    "Agents that answer in natural language over connected clinical, operational, and financial data.",
  Analítica: "Analytics",
  "Dashboards, alertas y reportes por región, sede, unidad o profesional.":
    "Dashboards, alerts, and reports by region, site, unit, or professional.",
  "Segmentación poblacional": "Population segmentation",
  "Agrupá a tu población por riesgo, cobertura, territorio y condición.":
    "Group your population by risk, coverage, territory, and condition.",
  "Transacción e ingresos": "Transactions and revenue",
  "Atención multi-financiador": "Multi-payer care",
  "Tu organización se conecta una vez y opera con todos sus financiadores.":
    "Your organization connects once and works with every payer.",
  "Ciclo de ingresos": "Revenue cycle",
  "De cada prestación realizada a cada ingreso cobrado y liquidado.":
    "From each service delivered to each payment collected and settled.",
  "Fraude y prevención de riesgos": "Fraud and risk prevention",
  "Riesgo explicable por transacción, antes del pago.":
    "Explainable risk on each transaction, before payment.",
  "Identidad y profesionales": "Identity and professionals",
  Identidad: "Identity",
  "Un registro único para cada paciente, profesional y organización.":
    "One record for every patient, professional, and organization.",
  Operación: "Operations",
  Automatización: "Automation",
  "Validaciones, conciliaciones, reclamos y asignaciones que se ejecutan solas.":
    "Validations, reconciliations, claims, and assignments that run on their own.",
  "Operaciones digitales": "Digital operations",
  "Herramientas listas para organizaciones que todavía trabajan en papel.":
    "Ready-made tools for organizations that still work on paper.",
  "Sector público": "Public sector",
  "Gobiernos y sector público": "Government and public sector",
  "Sector privado": "Private sector",
  "Internación domiciliaria": "Home health",
  Hospitales: "Hospitals",
  "Atención primaria": "Primary care",
  "Asociaciones médicas": "Medical associations",
  "Obras sociales, prepagas y aseguradoras":
    "Health plans, prepaid medicine, and insurers",
  "Laboratorios y diagnóstico": "Laboratories and diagnostics",
  Farmacias: "Pharmacies",
  Inicio: "Home",
  Soluciones: "Solutions",
  Precios: "Pricing",
  Recursos: "Resources",
  "Historias de clientes": "Customer stories",
  Nosotros: "About",
  Contacto: "Contact",
  "Política de privacidad": "Privacy policy",
  "Zonda en las noticias": "Zonda in the news",
  "Ver todas": "See all",
  Documentación: "Documentation",
  "Referencia de la API": "API reference",
  Desarrolladores: "Developers",
  Sectores: "Sectors",
  Compañía: "Company",
  "Iniciar sesión": "Sign in",
  "Por caso de uso": "By use case",
  "Por sector": "By sector",
  Próximamente: "Coming soon",
  Contactar: "Contact us",
  "Navegación principal": "Main navigation",
  "Ir al inicio": "Go to home",
  "Seleccionar idioma": "Choose language",
  "Cerrar menú": "Close menu",
  "Abrir menú": "Open menu",
  "Tipos de soluciones": "Solution types",
  "Tus preguntas, respondidas": "Your questions, answered",
  "Preguntas frecuentes": "Frequently asked questions",
  "Páginas relacionadas": "Related pages",
};

export function tr(locale: Locale, es: string, en?: string) {
  if (locale !== "en") return es;
  return en ?? dictionary[es] ?? es;
}
