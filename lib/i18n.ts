import { cookies } from "next/headers";

import { getSupportedLocale, localeCookieName, type Locale } from "@/lib/locale";

export async function getLocale(): Promise<Locale> {
  return getSupportedLocale((await cookies()).get(localeCookieName)?.value);
}

export type { Locale };
