"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { tr } from "@/lib/translate";
import {
  defaultLocale,
  isLocale,
  type Locale,
  localeCookieName,
  localeStorageKey,
} from "@/lib/locale";
import enMessages from "@/messages/en.json";
import esMessages from "@/messages/es.json";

type Messages = Record<string, unknown>;

const dictionaries: Record<Locale, Messages> = {
  en: enMessages,
  es: esMessages,
};

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  raw: <T = unknown>(path: string) => T;
  t: (path: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readPath(messages: Messages, path: string) {
  return path.split(".").reduce<unknown>(
    (current, key) =>
      current && typeof current === "object"
        ? (current as Record<string, unknown>)[key]
        : undefined,
    messages
  );
}

function readString(messages: Messages, path: string) {
  const value = readPath(messages, path);
  return typeof value === "string" ? value : path;
}

export function LanguageProvider({
  children,
  initialLocale = defaultLocale,
}: {
  children: ReactNode;
  initialLocale?: Locale;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    const storedLocale = window.localStorage.getItem(localeStorageKey);

    if (!isLocale(storedLocale) || storedLocale === initialLocale) return;

    setLocaleState(storedLocale);
    document.cookie = `${localeCookieName}=${storedLocale}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = storedLocale;
    router.refresh();
  }, [initialLocale, router]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      raw: <T = unknown,>(path: string) =>
        readPath(dictionaries[locale], path) as T,
      t: (path: string) => readString(dictionaries[locale], path),
      setLocale: (nextLocale) => {
        setLocaleState(nextLocale);
        window.localStorage.setItem(localeStorageKey, nextLocale);
        document.cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
        document.documentElement.lang = nextLocale;
        router.refresh();
      },
    }),
    [locale, router]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}

export function useTx() {
  const { locale } = useLanguage();
  return (es: string, en?: string) => tr(locale, es, en);
}
