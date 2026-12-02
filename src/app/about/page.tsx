"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Eye, Globe2, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const PILLAR_ICONS = [Eye, Compass, Globe2];

export default function AboutPage() {
  const { dict } = useI18n();

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hero Header */}
        <header className="max-w-3xl mb-14">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#f5b8a8] mb-3">
            {dict.about.kicker}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#f7dcb8] leading-[1.08] tracking-tight mb-5">
            {dict.about.title}
          </h1>
          <p className="text-base sm:text-lg text-[#c4cad2] leading-relaxed">
            {dict.about.subtitle}
          </p>
        </header>

        {/* Story Section */}
        <section
          aria-labelledby="about-story-heading"
          className="border-t border-[#f7dcb8]/12 pt-10 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-4">
            <h2
              id="about-story-heading"
              className="font-display text-2xl sm:text-3xl text-[#f7dcb8] leading-snug"
            >
              {dict.about.storyTitle}
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5">
            {dict.about.storyParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base text-[#c4cad2] leading-[1.85]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Three Guiding Principles */}
        <section aria-labelledby="about-pillars-heading" className="mb-16">
          <h2
            id="about-pillars-heading"
            className="font-display text-2xl sm:text-3xl text-[#f7dcb8] mb-7"
          >
            {dict.about.philosophyTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dict.about.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <article
                  key={idx}
                  className="card-ember-surface p-7 flex flex-col justify-between"
                >
                  <div className="relative z-10">
                    <div className="w-8 h-8 rounded-full border border-[#f7dcb8]/25 bg-[#021322]/80 flex items-center justify-center mb-5">
                      <Icon className="w-4 h-4 text-[#f5b8a8]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl text-[#f7dcb8] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#c4cad2] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Scope Disclaimer & CTA */}
        <section className="auth-card-panel p-7 sm:p-10 border-l-2 border-l-[#dc4e41]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#f5b8a8] mb-2">
                <ShieldCheck className="w-4 h-4 text-[#dc4e41]" aria-hidden="true" />
                <span>{dict.about.disclaimerTitle}</span>
              </div>
              <p className="text-sm sm:text-base text-[#c4cad2] leading-relaxed">
                {dict.about.disclaimerBody}
              </p>
            </div>

            <Link
              href="/reading/"
              className="button-brand-glow px-7 py-3.5 text-sm font-medium tracking-[0.06em] inline-flex items-center justify-center gap-2 shrink-0 rounded-none"
            >
              <span>{dict.about.ctaButton}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
