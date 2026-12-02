"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Info, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSession } from "@/lib/session";

export default function PricingPage() {
  const { dict } = useI18n();
  const { hydrated, planId } = useSession();

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="max-w-3xl mb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#f5b8a8] mb-3">
            {dict.pricing.kicker}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#f7dcb8] leading-[1.08] tracking-tight mb-5">
            {dict.pricing.title}
          </h1>
          <p className="text-base sm:text-lg text-[#c4cad2] leading-relaxed">
            {dict.pricing.subtitle}
          </p>
        </header>

        {/* Honest Preview Banner */}
        <div className="mb-12 border border-[#f7dcb8]/15 border-l-2 border-l-[#dc4e41] bg-[#061b2c]/85 px-5 py-4 flex items-start gap-3.5 rounded-none">
          <Info className="w-5 h-5 text-[#dc4e41] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-[#f7dcb8]/90 leading-relaxed">
            {dict.pricing.demoBanner}
          </p>
        </div>

        {/* 5-Plan Responsive Grid */}
        <section
          aria-label={dict.pricing.title}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {dict.pricing.plans.map((plan) => {
            const isPopular = Boolean(plan.popular);
            const isActive = hydrated && planId === plan.id;

            return (
              <article
                key={plan.id}
                className={`card-ember-surface p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 ${
                  isPopular
                    ? "border-[#dc4e41]/75! shadow-[0_24px_60px_-24px_rgba(220,78,65,0.42)]"
                    : "hover:border-[#f7dcb8]/28"
                }`}
              >
                <div className="relative z-10">
                  {/* Top Badge Row */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] px-2.5 py-1 rounded-none border ${
                        isPopular
                          ? "bg-[#b83226] text-white border-[#dc4e41]/70"
                          : "bg-[#021322]/70 text-[#f5b8a8] border-[#f7dcb8]/18"
                      }`}
                    >
                      {isPopular && <Sparkles className="w-3 h-3" aria-hidden="true" />}
                      {plan.badge}
                    </span>

                    {isActive && (
                      <span className="text-[10px] uppercase tracking-[0.16em] px-2 py-1 border border-[#f7dcb8]/35 bg-[#021322]/80 text-[#f7dcb8] rounded-none">
                        {dict.pricing.activeBadge}
                      </span>
                    )}
                  </div>

                  {/* Plan Name & Price */}
                  <h2 className="font-display text-2xl sm:text-[1.75rem] font-medium text-[#f7dcb8] leading-snug mb-3">
                    {plan.name}
                  </h2>

                  <div className="flex items-baseline gap-2.5 mb-3">
                    <span className="font-display text-4xl sm:text-5xl font-normal text-white tracking-tight">
                      ฿{plan.priceThb}
                    </span>
                    <span className="text-xs uppercase tracking-[0.12em] text-[#c4cad2]">
                      {plan.periodLabel}
                    </span>
                  </div>

                  <p className="text-sm text-[#c4cad2] leading-relaxed min-h-[3rem]">
                    {plan.description}
                  </p>

                  {/* Character Limit Divider */}
                  <div className="border-y border-[#f7dcb8]/12 py-3 my-5 flex items-center justify-between text-xs">
                    <span className="uppercase tracking-[0.14em] text-[#c4cad2]">
                      {dict.pricing.promptLimitLabel}
                    </span>
                    <span className="font-medium text-[#f7dcb8] tracking-wide">
                      {plan.charLimit}
                    </span>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#c4cad2] leading-snug"
                      >
                        <Check
                          className="w-4 h-4 text-[#dc4e41] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="relative z-10 pt-2">
                  <Link
                    href={`/checkout/?plan=${plan.id}`}
                    className={
                      isPopular
                        ? "button-brand-glow w-full py-3.5 px-5 text-sm font-medium tracking-[0.06em] inline-flex items-center justify-center gap-2 rounded-none"
                        : "w-full py-3.5 px-5 text-sm font-medium tracking-[0.06em] inline-flex items-center justify-center gap-2 rounded-none border border-[#f7dcb8]/25 bg-[#021322]/75 text-[#f7dcb8] hover:border-[#dc4e41] hover:bg-[#b83226] hover:text-white transition-colors"
                    }
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        {/* Billing Note */}
        <p className="mt-10 text-center text-xs uppercase tracking-[0.14em] text-[#c4cad2]/80">
          {dict.pricing.billingNote}
        </p>
      </div>
    </div>
  );
}
