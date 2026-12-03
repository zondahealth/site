import type { ReactNode } from "react";
import Image from "next/image";

import { getLocale } from "@/lib/i18n";

/** Long-form story pages: a rounded sheet over the nebula, inset from the viewport. */
export async function StorySheet({ children }: { children: ReactNode }) {
  const locale = await getLocale();

  return (
    <main lang={locale} className="relative isolate px-3 text-foreground sm:px-5 lg:px-8">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <Image
          src="/assets/home/hero-nebula.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="relative mx-auto mt-24 mb-8 w-full max-w-3xl rounded-[2rem] bg-background sm:mt-28 sm:mb-12">
        {children}
      </div>
    </main>
  );
}
