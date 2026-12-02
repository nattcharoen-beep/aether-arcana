"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, Sparkles } from "lucide-react";
import { BLOG_POSTS, type BlogPostEntry } from "@/data/blogPosts";
import { blogPath, getDictionary, isValidLocale, LOCALE_LIST, useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/locales/types";

const LANG_LABELS: Record<Locale, string> = {
  th: "ไทย",
  en: "EN",
  zh: "中文",
};

export default function BlogArticleClient({
  post,
  routeLang,
}: {
  post: BlogPostEntry;
  routeLang: Locale;
}) {
  const { setLocale } = useI18n();
  const setLocaleRef = useRef(setLocale);
  setLocaleRef.current = setLocale;

  useEffect(() => {
    if (isValidLocale(routeLang)) {
      setLocaleRef.current(routeLang);
    }
  }, [routeLang]);

  const dict = getDictionary(routeLang);
  const localized = post.locales[routeLang];
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <article className="max-w-4xl mx-auto">
        {/* Top Bar: Back + Language Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f7dcb8]/12 pb-5 mb-8">
          <Link
            href={blogPath(routeLang)}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#c4cad2] hover:text-[#f7dcb8] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{dict.blog.backToBlog}</span>
          </Link>

          <nav aria-label="Article language versions" className="flex items-center gap-1.5">
            {LOCALE_LIST.map((l) => {
              const isCurrent = l === routeLang;
              return (
                <Link
                  key={l}
                  href={blogPath(l, post.slug)}
                  onClick={() => setLocale(l)}
                  className={`px-3 py-1 text-[11px] uppercase tracking-[0.14em] border rounded-none transition-colors ${
                    isCurrent
                      ? "bg-[#b83226] text-white border-[#dc4e41]"
                      : "bg-[#061b2c] text-[#c4cad2] border-[#f7dcb8]/18 hover:border-[#f7dcb8]/45 hover:text-[#f7dcb8]"
                  }`}
                >
                  {LANG_LABELS[l]}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em] mb-4">
            <span className="border border-[#dc4e41]/55 bg-[#b83226]/20 px-2.5 py-1 text-[#f7dcb8]">
              {localized.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#c4cad2]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {dict.blog.minRead}: {localized.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#c4cad2]">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              {dict.blog.publishedLabel}: {localized.publishedAt}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-normal text-[#f7dcb8] leading-[1.12] tracking-tight mb-5">
            {localized.title}
          </h1>

          <p className="text-base sm:text-lg text-[#c4cad2] leading-relaxed">
            {localized.excerpt}
          </p>
        </header>

        {/* Cover Image */}
        <figure className="mb-10 border border-[#f7dcb8]/15 bg-[#061b2c] overflow-hidden rounded-none">
          <img
            src={post.image}
            alt={localized.title}
            className="w-full aspect-[16/9] object-cover"
          />
        </figure>

        {/* Structured Sections */}
        <div className="space-y-10 mb-12">
          {localized.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#f7dcb8] leading-snug">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base sm:text-[1.0625rem] text-[#c4cad2] leading-[1.85]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Highlighted Takeaway Block */}
        <aside className="card-ember-surface border-l-2 border-l-[#dc4e41] p-6 sm:p-8 mb-14">
          <div className="relative z-10 flex items-start gap-3.5">
            <Sparkles
              className="w-5 h-5 text-[#dc4e41] shrink-0 mt-1"
              aria-hidden="true"
            />
            <p className="font-display text-xl sm:text-2xl italic text-[#f7dcb8] leading-relaxed">
              {localized.takeaway}
            </p>
          </div>
        </aside>

        {/* Related Articles */}
        <section
          aria-label={dict.blog.relatedTitle}
          className="border-t border-[#f7dcb8]/12 pt-10 mb-12"
        >
          <h2 className="font-display text-2xl sm:text-3xl text-[#f7dcb8] mb-6">
            {dict.blog.relatedTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedPosts.map((rel) => {
              const relLocalized = rel.locales[routeLang];
              return (
                <article
                  key={rel.slug}
                  className="card-ember-surface group hover:border-[#f7dcb8]/28 transition-colors"
                >
                  <div className="relative z-10">
                    <Link
                      href={blogPath(routeLang, rel.slug)}
                      className="block overflow-hidden border-b border-[#f7dcb8]/12 aspect-[16/9]"
                    >
                      <img
                        src={rel.image}
                        alt={relLocalized.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="p-6">
                      <div className="text-[11px] uppercase tracking-[0.16em] text-[#f5b8a8] mb-2">
                        {relLocalized.category} • {relLocalized.readTime}
                      </div>
                      <h3 className="font-display text-xl text-[#f7dcb8] leading-snug mb-3">
                        <Link
                          href={blogPath(routeLang, rel.slug)}
                          className="hover:text-white transition-colors"
                        >
                          {relLocalized.title}
                        </Link>
                      </h3>
                      <Link
                        href={blogPath(routeLang, rel.slug)}
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#f7dcb8] hover:text-[#dc4e41] transition-colors"
                      >
                        <span>{dict.blog.readMore}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom Reading Room CTA */}
        <section className="auth-card-panel p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-lg">
            <h2 className="font-display text-2xl sm:text-3xl text-[#f7dcb8] mb-2">
              {dict.blog.ctaTitle}
            </h2>
            <p className="text-sm text-[#c4cad2] leading-relaxed">
              {dict.blog.ctaSubtitle}
            </p>
          </div>

          <Link
            href="/reading/"
            className="button-brand-glow px-7 py-3.5 text-sm font-medium tracking-[0.06em] inline-flex items-center justify-center gap-2 shrink-0 rounded-none"
          >
            <span>{dict.blog.ctaButton}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>
      </article>
    </div>
  );
}
