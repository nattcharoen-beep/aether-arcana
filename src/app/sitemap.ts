import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blogPosts";
import type { Locale } from "@/lib/locales/types";

export const dynamic = "force-static";

const BASE_URL = "https://aether-arcana-tarot.pages.dev";
const CORE_LAST_MODIFIED = new Date("2026-11-28");
const LOCALES: readonly Locale[] = ["th", "en", "zh"];

const CORE_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/reading/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/pricing/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog/", changeFrequency: "weekly", priority: 0.8 },
  { path: "/privacy/", changeFrequency: "monthly", priority: 0.5 },
  { path: "/terms/", changeFrequency: "monthly", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const coreEntries: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: CORE_LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogIndexEntries: MetadataRoute.Sitemap = LOCALES.map((lang) => ({
    url: `${BASE_URL}/${lang}/blog/`,
    lastModified: CORE_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogArticleEntries: MetadataRoute.Sitemap = LOCALES.flatMap((lang) =>
    BLOG_POSTS.map((post) => ({
      url: `${BASE_URL}/${lang}/blog/${post.slug}/`,
      lastModified: new Date(post.locales[lang].publishedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    }))
  );

  return [...coreEntries, ...blogIndexEntries, ...blogArticleEntries];
}
