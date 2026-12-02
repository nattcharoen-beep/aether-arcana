"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Locale, LocaleDictionary } from "@/lib/locales/types";
import {
  LOCALE_LIST,
  DICTIONARIES,
  isValidLocale,
  getDictionary,
  blogPath,
} from "@/lib/locales";

export { LOCALE_LIST, isValidLocale, getDictionary, blogPath };

const LOCALE_STORAGE_KEY = "aether_arcana_locale";

interface I18nContextValue {
  locale: Locale;
  dict: LocaleDictionary;
  setLocale: (next: Locale) => void;
}

const I18nContext = createContext<I18nContextValue>({
  locale: "th",
  dict: DICTIONARIES.th,
  setLocale: () => {},
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("th");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (isValidLocale(saved)) {
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage access errors in strict privacy mode
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale === "zh" ? "zh-Hant" : locale;
    }
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <I18nContext.Provider
      value={{
        locale,
        dict: DICTIONARIES[locale],
        setLocale,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
