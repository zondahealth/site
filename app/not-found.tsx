import Link from "next/link";

import { getLocale } from "@/lib/i18n";
import { tr } from "@/lib/translate";

export default async function NotFound() {
  const locale = await getLocale();

  return (
    <main
      lang={locale}
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-foreground"
    >
      <h1 className="font-display text-3xl font-medium tracking-tight">
        {tr(
          locale,
          "No encontramos esta página",
          "We couldn't find this page",
        )}
      </h1>
      <Link href="/" className="text-secondary underline-offset-4 hover:underline">
        {tr(locale, "Volver al inicio", "Back to home")}
      </Link>
    </main>
  );
}
