import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticleClient from "./BlogArticleClient";
import { BLOG_SLUGS, getBlogPost } from "@/data/blogPosts";
import { isValidLocale, LOCALE_LIST } from "@/lib/locales";
import type { Locale } from "@/lib/locales/types";

export function generateStaticParams() {
  return LOCALE_LIST.flatMap((lang) =>
    BLOG_SLUGS.map((slug) => ({ lang, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const validLang: Locale = isValidLocale(lang) ? lang : "th";
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Essay Not Found | Aether Arcana",
    };
  }

  const localized = post.locales[validLang];
  return {
    title: `${localized.title} | Aether Arcana`,
    description: localized.excerpt,
  };
}

export default async function LocalizedBlogArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const validLang: Locale = isValidLocale(lang) ? lang : "th";
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return <BlogArticleClient post={post} routeLang={validLang} />;
}
