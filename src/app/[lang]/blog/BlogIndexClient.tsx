"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Sparkles } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogPosts";
import { blogPath, getDictionary, isValidLocale, LOCALE_LIST, useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/locales/types";

const LANG_LABELS: Record<Locale, string> = {
  th: "ไทย (TH)",
  en: "English (EN)",
  zh: "繁體中文 (ZH)",
};

export default function BlogIndexClient({ routeLang }: { routeLang?: Locale }) {
  const { locale, setLocale } = useI18n();
  const setLocaleRef = useRef(setLocale);
  setLocaleRef.current = setLocale;

  useEffect(() => {
    if (isValidLocale(routeLang)) {
      setLocaleRef.current(routeLang);
    }
  }, [routeLang]);

  const activeLang: Locale = routeLang ?? locale;
  const dict = getDictionary(activeLang);

  const [leadPost, ...restPosts] = BLOG_POSTS;
  const leadLocalized = leadPost.locales[activeLang];

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="max-w-3xl mb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#f5b8a8] mb-3">
            {dict.blog.kicker}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#f7dcb8] leading-[1.08] tracking-tight mb-5">
            {dict.blog.title}
          </h1>
          <p className="text-base sm:text-lg text-[#c4cad2] leading-relaxed">
            {dict.blog.subtitle}
          </p>
        </header>

        {/* Localized Route Switcher */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#f7dcb8]/12 bg-[#061b2c]/80 px-5 py-4 rounded-none">
          <p className="text-xs text-[#c4cad2] leading-relaxed flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-[#f5b8a8] shrink-0" aria-hidden="true" />
            <span>{dict.blog.langNote}</span>
          </p>

          <nav aria-label="Blog language versions" className="flex flex-wrap items-center gap-2 shrink-0">
            {LOCALE_LIST.map((l) => {
              const isCurrent = l === activeLang;
              return (
                <Link
                  key={l}
                  href={blogPath(l)}
                  onClick={() => setLocale(l)}
                  className={`px-3 py-1.5 text-xs uppercase tracking-[0.12em] border rounded-none transition-colors ${
                    isCurrent
                      ? "bg-[#b83226] text-white border-[#dc4e41]"
                      : "bg-[#021322]/75 text-[#c4cad2] border-[#f7dcb8]/18 hover:border-[#f7dcb8]/45 hover:text-[#f7dcb8]"
                  }`}
                >
                  {LANG_LABELS[l]}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Lead Featured Essay */}
        <article className="card-ember-surface mb-8 group">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            <Link
              href={blogPath(activeLang, leadPost.slug)}
              className="lg:col-span-6 block overflow-hidden border-b lg:border-b-0 lg:border-r border-[#f7dcb8]/12 aspect-[16/9] lg:aspect-auto lg:min-h-[340px]"
            >
              <img
                src={leadPost.image}
                alt={leadLocalized.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#f5b8a8] mb-4">
                  <span className="border border-[#dc4e41]/55 bg-[#b83226]/20 px-2.5 py-1 text-[#f7dcb8]">
                    {leadLocalized.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#c4cad2]">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {leadLocalized.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#c4cad2]">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {leadLocalized.publishedAt}
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-normal text-[#f7dcb8] leading-snug mb-4">
                  <Link
                    href={blogPath(activeLang, leadPost.slug)}
                    className="hover:text-white transition-colors"
                  >
                    {leadLocalized.title}
                  </Link>
                </h2>

                <p className="text-sm sm:text-base text-[#c4cad2] leading-relaxed mb-6">
                  {leadLocalized.excerpt}
                </p>
              </div>

              <div>
                <Link
                  href={blogPath(activeLang, leadPost.slug)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#f7dcb8] hover:text-[#dc4e41] transition-colors"
                >
                  <span>{dict.blog.readMore}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Remaining 4 Essays in Balanced 2-Column Grid */}
        <section
          aria-label={dict.blog.allArticles}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
        >
          {restPosts.map((post) => {
            const localized = post.locales[activeLang];
            return (
              <article
                key={post.slug}
                className="card-ember-surface flex flex-col justify-between group hover:border-[#f7dcb8]/28 transition-colors"
              >
                <div className="relative z-10">
                  <Link
                    href={blogPath(activeLang, post.slug)}
                    className="block overflow-hidden border-b border-[#f7dcb8]/12 aspect-[16/9]"
                  >
                    <img
                      src={post.image}
                      alt={localized.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em] mb-3">
                      <span className="border border-[#f7dcb8]/20 bg-[#021322]/70 px-2.5 py-1 text-[#f5b8a8]">
                        {localized.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#c4cad2]">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {localized.readTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#c4cad2]">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {localized.publishedAt}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-normal text-[#f7dcb8] leading-snug mb-3">
                      <Link
                        href={blogPath(activeLang, post.slug)}
                        className="hover:text-white transition-colors"
                      >
                        {localized.title}
                      </Link>
                    </h2>

                    <p className="text-sm text-[#c4cad2] leading-relaxed mb-5">
                      {localized.excerpt}
                    </p>

                    <Link
                      href={blogPath(activeLang, post.slug)}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#f7dcb8] hover:text-[#dc4e41] transition-colors"
                    >
                      <span>{dict.blog.readMore}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Bottom CTA to Reading Room */}
        <section className="auth-card-panel p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#f5b8a8] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#dc4e41]" aria-hidden="true" />
              <span>Aether Arcana</span>
            </div>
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
      </div>
    </div>
  );
}
