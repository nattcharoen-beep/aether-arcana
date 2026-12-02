"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, Compass, Layers, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { FeatureCardItem } from "@/lib/locales/types";
import { StarlightCanvas } from "@/components/StarlightCanvas";
import { AstrolabeWheel } from "@/components/AstrolabeWheel";

const CARD_ICONS: Record<FeatureCardItem["id"], typeof Sparkles> = {
  trial: Sparkles,
  packages: Layers,
  room: Compass,
};

const WORKFLOW_OFFSETS = ["lg:pt-0", "lg:pt-16", "lg:pt-32", "lg:pt-48"];

function ensureTrailingSlash(href: string): string {
  if (href === "/") return "/";
  return href.endsWith("/") ? href : `${href}/`;
}

export default function HomePage() {
  const { dict } = useI18n();

  return (
    <div className="bg-[#021322] text-[#c4cad2]">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] lg:min-h-[820px] flex items-center justify-center pt-[72px] pb-32 overflow-hidden">
        <img
          src="/images/hero-nebula.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(2,19,34,0.28)_0%,rgba(2,19,34,0.72)_72%,#021322_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#021322] via-[#021322]/80 to-transparent"
        />
        <StarlightCanvas />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-[#f5b8a8] mb-6">
            {dict.hero.kicker}
          </p>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-[92px] leading-[1.03] tracking-[-0.01em] text-white font-normal">
            <span className="block">{dict.hero.titleTop}</span>
            <span className="block text-[#f7dcb8]">{dict.hero.titleBottom}</span>
          </h1>

          <p className="mt-7 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-[#c4cad2]">
            {dict.hero.subtitle}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/reading/"
              className="button-brand-glow rounded-none inline-flex items-center justify-center gap-3 px-9 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.22em]"
            >
              <span>{dict.hero.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/pricing/"
              className="rounded-none inline-flex items-center justify-center px-9 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#f7dcb8] border border-[rgba(247,220,184,0.28)] bg-[#061b2c]/55 backdrop-blur-sm hover:border-[#f7dcb8]/65 hover:bg-[#13293c]/60 transition-colors"
            >
              {dict.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      {/* Overlapping Asymmetric 3-Card Showcase */}
      <section
        aria-label="Sanctuary pathways"
        className="relative z-20 -mt-24 max-w-7xl mx-auto px-6 lg:px-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">
          {dict.cards.map((card, index) => {
            const Icon = CARD_ICONS[card.id] ?? Sparkles;
            const href = ensureTrailingSlash(card.href);

            return (
              <article
                key={card.id}
                className={`card-ember-surface p-8 lg:p-10 min-h-[420px] lg:h-[500px] flex flex-col justify-between group transition-all duration-300 shadow-[0_24px_60px_-24px_rgba(220,78,65,0.36),0_20px_50px_-24px_rgba(0,0,0,0.85)] border-[rgba(247,220,184,0.18)] hover:border-[#dc4e41]/60 hover:shadow-[0_24px_60px_-20px_rgba(220,78,65,0.48)] ${
                  index === 1 ? "lg:mt-10 !border-[#dc4e41]/45" : ""
                }`}
              >
                <img
                  src="/images/card-ember.jpg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-screen transition-opacity duration-500 group-hover:opacity-30"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-12 -left-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(220,78,65,0.38)_0%,rgba(184,50,38,0.18)_42%,rgba(184,50,38,0)_72%)] blur-2xl opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f7dcb8]/30 to-transparent"
                />
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#f5b8a8]">
                      {card.badge}
                    </span>
                    <span className="w-8 h-8 rounded-full border border-[rgba(247,220,184,0.28)] bg-[#061b2c]/70 flex items-center justify-center text-[#f7dcb8] group-hover:border-[#dc4e41] group-hover:text-white transition-colors shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-display text-3xl leading-tight text-[#f7dcb8]">
                      {card.title}
                    </h2>
                    <p className="text-sm font-medium text-[#f5b8a8]/90">
                      {card.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-[#c4cad2]">
                    {card.description}
                  </p>
                </div>

                <div className="relative z-10 pt-8 border-t border-[rgba(247,220,184,0.12)]">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#f7dcb8] group-hover:text-white transition-colors"
                  >
                    <span>{card.cta}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Editorial Intro Section */}
      <section className="relative py-28 lg:py-36 overflow-hidden">
        <AstrolabeWheel className="pointer-events-none absolute -right-44 lg:-right-20 top-1/2 -translate-y-1/2 w-[520px] h-[520px] lg:w-[680px] lg:h-[680px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-[#f5b8a8]">
              {dict.intro.kicker}
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#f7dcb8]">
              {dict.intro.title}
            </h2>
            <p className="mt-7 text-lg sm:text-xl leading-relaxed text-white/90">
              {dict.intro.lead}
            </p>
            <div className="mt-6 space-y-4 text-base leading-8 text-[#c4cad2]">
              <p>{dict.intro.body1}</p>
              <p>{dict.intro.body2}</p>
            </div>
          </div>

          {/* 3 Pillar Cards / Stats Strip */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 border border-[rgba(247,220,184,0.12)] bg-[#061b2c]/55 backdrop-blur-sm divide-y md:divide-y-0 md:divide-x divide-[rgba(247,220,184,0.12)]">
            {dict.intro.pillars.map((pillar) => (
              <div key={pillar.label} className="p-7 lg:p-8">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#f5b8a8]">
                  {pillar.label}
                </p>
                <p className="mt-3 font-display text-3xl text-[#f7dcb8]">
                  {pillar.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01-04 Staggered Staircase Workflow */}
      <section className="relative py-24 lg:py-32 border-t border-[rgba(247,220,184,0.08)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-16 lg:mb-20">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-[#f5b8a8]">
              {dict.workflow.kicker}
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.1] text-[#f7dcb8]">
              {dict.workflow.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c4cad2]">
              {dict.workflow.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0">
            {dict.workflow.steps.map((step, index) => (
              <div
                key={step.step}
                className={`lg:border-l lg:border-[rgba(247,220,184,0.12)] lg:pl-7 lg:pr-6 ${
                  WORKFLOW_OFFSETS[index] ?? "lg:pt-0"
                }`}
              >
                <span className="block font-display text-5xl text-[#f7dcb8]/45">
                  {step.step}
                </span>
                <h3 className="mt-5 font-display text-2xl sm:text-3xl text-[#f7dcb8]">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#c4cad2]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6-Item Native <details> FAQ Accordion */}
      <section className="relative py-24 lg:py-32 border-t border-[rgba(247,220,184,0.08)]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="mb-14">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-[#f5b8a8]">
              {dict.faq.kicker}
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.1] text-[#f7dcb8]">
              {dict.faq.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#c4cad2]">
              {dict.faq.subtitle}
            </p>
          </div>

          <div className="border-t border-[rgba(247,220,184,0.12)]">
            {dict.faq.items.map((item) => (
              <details
                key={item.question}
                className="group border-b border-[rgba(247,220,184,0.12)] py-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-2xl sm:text-[26px] leading-snug text-[#f7dcb8] group-hover:text-white transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className="w-5 h-5 shrink-0 text-[#f5b8a8] transition-transform duration-300 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-4 pr-10 text-sm sm:text-base leading-relaxed text-[#c4cad2]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
