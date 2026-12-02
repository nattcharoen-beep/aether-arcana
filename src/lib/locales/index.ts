import type { Locale, LocaleDictionary } from "./types";
import { th } from "./th";
import { en } from "./en";
import { zh } from "./zh";

export const LOCALE_LIST: Locale[] = ["th", "en", "zh"];

export const DICTIONARIES: Record<Locale, LocaleDictionary> = { th, en, zh };

export function isValidLocale(value: string | null | undefined): value is Locale {
  return value === "th" || value === "en" || value === "zh";
}

export function getDictionary(locale: Locale): LocaleDictionary {
  return DICTIONARIES[locale] ?? th;
}

export function blogPath(locale: Locale, slug?: string): string {
  return slug ? `/${locale}/blog/${slug}/` : `/${locale}/blog/`;
}
