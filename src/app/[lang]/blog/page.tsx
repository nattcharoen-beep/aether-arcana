import type { Metadata } from "next";
import BlogIndexClient from "./BlogIndexClient";
import { getDictionary, isValidLocale, LOCALE_LIST } from "@/lib/locales";
import type { Locale } from "@/lib/locales/types";

export function generateStaticParams() {
  return LOCALE_LIST.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const validLang: Locale = isValidLocale(lang) ? lang : "th";
  const dict = getDictionary(validLang);

  return {
    title: `${dict.blog.title} | Aether Arcana`,
    description: dict.blog.subtitle,
  };
}

export default async function LocalizedBlogIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const validLang: Locale = isValidLocale(lang) ? lang : "th";

  return <BlogIndexClient routeLang={validLang} />;
}
