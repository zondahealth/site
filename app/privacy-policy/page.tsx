import type { Metadata } from "next";
import Link from "next/link";

import { getLocale, type Locale } from "@/lib/i18n";
import { tr } from "@/lib/translate";

function sections(locale: Locale) {
  return [
    {
      id: "recopilacion",
      title: tr(locale, "Recopilación de datos", "Data collection"),
      content: tr(
        locale,
        "Recopilamos información personal que proporcionás al usar nuestro formulario de contacto, crear una cuenta o interactuar con nuestra plataforma. Esto puede incluir tu nombre, dirección de correo electrónico, número de teléfono, nombre de tu organización y los mensajes que nos envíes.",
        "We collect personal information you provide when you use our contact form, create an account, or interact with our platform. This can include your name, email address, phone number, the name of your organization, and the messages you send us.",
      ),
    },
    {
      id: "uso",
      title: tr(locale, "Cómo usamos tus datos", "How we use your data"),
      content: tr(
        locale,
        "Usamos la información que recopilamos para responder a tus consultas, proporcionar y mejorar nuestros servicios, enviar comunicaciones relevantes sobre nuestra plataforma y cumplir con obligaciones legales. No utilizamos tus datos para fines no relacionados con los servicios que solicitaste.",
        "We use the information we collect to respond to your inquiries, provide and improve our services, send relevant communications about our platform, and meet legal obligations. We do not use your data for purposes unrelated to the services you requested.",
      ),
    },
    {
      id: "compartir",
      title: tr(locale, "Compartir datos", "Sharing data"),
      content: tr(
        locale,
        "No vendemos tus datos personales. Podemos compartir información con proveedores de servicios de confianza que nos ayudan a operar nuestra plataforma, siempre que acepten mantener tu información confidencial. También podemos divulgar información cuando la ley lo requiera.",
        "We do not sell your personal data. We may share information with trusted service providers that help us operate our platform, as long as they agree to keep your information confidential. We may also disclose information when the law requires it.",
      ),
    },
    {
      id: "seguridad",
      title: tr(locale, "Seguridad de los datos", "Data security"),
      content: tr(
        locale,
        "Implementamos medidas de seguridad estándar de la industria para proteger tu información personal, incluyendo cifrado en tránsito y en reposo, controles de acceso y auditorías de seguridad periódicas. Nuestra infraestructura está diseñada para cumplir con los requisitos de protección de datos de salud.",
        "We implement industry-standard security measures to protect your personal information, including encryption in transit and at rest, access controls, and periodic security audits. Our infrastructure is designed to meet health data protection requirements.",
      ),
    },
    {
      id: "derechos",
      title: tr(locale, "Tus derechos", "Your rights"),
      content: tr(
        locale,
        "Tenés derecho a acceder, corregir o eliminar tus datos personales. También podés solicitar una copia de los datos que tenemos sobre vos o pedirnos que restrinjamos su procesamiento.",
        "You have the right to access, correct, or delete your personal data. You can also request a copy of the data we hold about you or ask us to restrict its processing.",
      ),
    },
  ];
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: tr(locale, "Política de privacidad"),
    description: tr(
      locale,
      "Conocé cómo Zonda Health recopila, utiliza y protege tus datos personales.",
      "Learn how Zonda Health collects, uses, and protects your personal data.",
    ),
  };
}

export default async function PrivacyPolicyPage() {
  const locale = await getLocale();
  const policySections = sections(locale);

  return (
    <main lang={locale} className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border/70 px-6 pb-14 pt-32 sm:px-10 sm:pb-16 sm:pt-40 lg:px-16 lg:pb-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            {tr(locale, "Política de Privacidad", "Privacy Policy")}
          </h1>
        </div>
      </section>

      <section className="px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-4xl gap-12 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
          <nav
            aria-label={tr(locale, "Contenido de la política", "Policy contents")}
            className="self-start lg:sticky lg:top-28"
          >
            <p className="mb-4 text-sm font-semibold text-foreground">
              {tr(locale, "Contenido", "Contents")}
            </p>
            <ol className="space-y-3 border-l border-border pl-4 text-sm text-muted-foreground">
              {policySections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="transition-colors hover:text-foreground focus-visible:text-foreground"
                  >
                    {index + 1}. {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contacto"
                  className="transition-colors hover:text-foreground focus-visible:text-foreground"
                >
                  6. {tr(locale, "Contacto")}
                </a>
              </li>
            </ol>
          </nav>

          <article className="max-w-2xl">
            <p className="text-base leading-8 text-muted-foreground sm:text-lg">
              {tr(
                locale,
                "En Zonda Health cuidamos la información que nos confiás. Esta política explica qué datos recopilamos, para qué los usamos y cuáles son tus derechos.",
                "At Zonda Health we take care of the information you trust us with. This policy explains what data we collect, what we use it for, and what your rights are.",
              )}
            </p>

            <div className="mt-12 space-y-12">
              {policySections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28"
                >
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                    {section.title}
                  </h2>
                  <p className="mt-4 text-base leading-8 text-muted-foreground">
                    {section.content}
                  </p>
                  {section.id === "derechos" ? (
                    <p className="mt-4 text-base leading-8 text-muted-foreground">
                      {tr(
                        locale,
                        "Para ejercer cualquiera de estos derechos, escribinos a",
                        "To exercise any of these rights, write to us at",
                      )}{" "}
                      <a
                        href="mailto:support@zondahealth.com"
                        className="font-medium text-foreground underline decoration-secondary/60 underline-offset-4 hover:decoration-foreground"
                      >
                        support@zondahealth.com
                      </a>
                      .
                    </p>
                  ) : null}
                </section>
              ))}

              <section id="contacto" className="scroll-mt-28">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                  {tr(locale, "Contacto")}
                </h2>
                <p className="mt-4 text-base leading-8 text-muted-foreground">
                  {tr(
                    locale,
                    "Si tenés preguntas sobre esta política de privacidad o cómo manejamos tus datos, contactanos a",
                    "If you have questions about this privacy policy or how we handle your data, contact us at",
                  )}{" "}
                  <a
                    href="mailto:support@zondahealth.com"
                    className="font-medium text-foreground underline decoration-secondary/60 underline-offset-4 hover:decoration-foreground"
                  >
                    support@zondahealth.com
                  </a>
                  .
                </p>
              </section>
            </div>

            <div className="mt-14 rounded-2xl bg-[#eef5ff] p-6 sm:p-8">
              <p className="font-display text-xl font-semibold tracking-[-0.02em]">
                {tr(locale, "¿Necesitás ayuda?", "Need help?")}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {tr(
                  locale,
                  "Nuestro equipo puede orientarte sobre el tratamiento de tus datos personales.",
                  "Our team can guide you on how your personal data is handled.",
                )}
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex text-sm font-semibold text-foreground underline decoration-secondary underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {tr(locale, "Contactanos", "Contact us")}
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
