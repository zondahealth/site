import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BreakpointIndicator } from "@/components/BreakpointIndicator";
import { LanguageProvider } from "@/components/LanguageProvider";
import { getLocale } from "@/lib/i18n";
import { shareImage } from "@/lib/share-image";
import { tr } from "@/lib/translate";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = tr(
    locale,
    "Zonda Health · La infraestructura de datos de salud para Latinoamérica",
    "Zonda Health · The health data infrastructure for Latin America",
  );
  const description = tr(
    locale,
    "Zonda conecta organizaciones, profesionales y pacientes en una capa de inteligencia de salud unificada, sin reemplazar lo que ya existe.",
    "Zonda connects organizations, professionals, and patients in one health intelligence layer, without replacing what already exists.",
  );

  return {
    metadataBase: new URL("https://zondahealth.com"),
    title: {
      default: title,
      template: "%s | Zonda",
    },
    description,
    openGraph: {
      siteName: "Zonda Health",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      images: [shareImage],
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${plusJakartaSans.variable} ${manrope.variable}`}
    >
      <body className="antialiased">
        {/* <BreakpointIndicator /> */}
        <LanguageProvider initialLocale={locale}>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
