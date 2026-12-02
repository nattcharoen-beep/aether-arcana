"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function TermsPage() {
  const { dict } = useI18n();

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#f5b8a8] mb-3">
            <Scale className="w-3.5 h-3.5 text-[#dc4e41]" aria-hidden="true" />
            <span>{dict.terms.kicker}</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-normal text-[#f7dcb8] leading-[1.1] mb-4">
            {dict.terms.title}
          </h1>
          <p className="text-xs uppercase tracking-[0.16em] text-[#f5b8a8]/90 mb-5">
            {dict.terms.lastUpdated}
          </p>
          <p className="text-base text-[#c4cad2] leading-relaxed max-w-3xl">
            {dict.terms.intro}
          </p>
        </header>

        {/* Clauses 1–11 */}
        <div className="border-b border-[#f7dcb8]/12">
          {dict.terms.clauses.map((clause, idx) => (
            <section
              key={idx}
              className="border-t border-[#f7dcb8]/12 py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="inline-block text-[11px] uppercase tracking-[0.18em] text-[#f5b8a8] mb-1.5">
                  {clause.num}
                </span>
                <h2 className="font-display text-xl sm:text-2xl text-[#f7dcb8] leading-snug">
                  {clause.title}
                </h2>
              </div>

              <div className="md:col-span-8 space-y-3">
                {clause.body.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-base text-[#c4cad2] leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Cross Navigation */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-[#f7dcb8]/12 bg-[#061b2c]/80 px-6 py-5 rounded-none">
          <Link
            href="/privacy/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#f7dcb8] hover:text-[#dc4e41] transition-colors"
          >
            <span>{dict.footer.privacyLink}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/about/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#c4cad2] hover:text-[#f7dcb8] transition-colors"
          >
            <span>{dict.footer.aboutLink}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </div>
  );
}
