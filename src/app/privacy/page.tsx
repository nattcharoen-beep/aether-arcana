"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Cookie, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSession } from "@/lib/session";

export default function PrivacyPage() {
  const { dict } = useI18n();
  const { openCookieModal } = useSession();

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#f5b8a8] mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#dc4e41]" aria-hidden="true" />
            <span>{dict.privacy.kicker}</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-normal text-[#f7dcb8] leading-[1.1] mb-4">
            {dict.privacy.title}
          </h1>
          <p className="text-xs uppercase tracking-[0.16em] text-[#f5b8a8]/90 mb-5">
            {dict.privacy.lastUpdated}
          </p>
          <p className="text-base text-[#c4cad2] leading-relaxed max-w-3xl">
            {dict.privacy.intro}
          </p>
        </header>

        {/* Directory TOC (#clause-12 .. #clause-21) */}
        <nav
          aria-label={dict.privacy.tocTitle}
          className="card-ember-surface p-6 sm:p-8 mb-12"
        >
          <div className="relative z-10">
            <h2 className="font-display text-2xl text-[#f7dcb8] mb-5">
              {dict.privacy.tocTitle}
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {dict.privacy.clauses.map((clause, idx) => {
                const anchorId = clause.id ?? `clause-${12 + idx}`;
                return (
                  <li key={anchorId}>
                    <a
                      href={`#${anchorId}`}
                      className="group flex items-baseline gap-2.5 text-sm text-[#c4cad2] hover:text-[#f7dcb8] transition-colors py-1"
                    >
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#f5b8a8] shrink-0">
                        {clause.num}
                      </span>
                      <span className="group-hover:underline underline-offset-4">
                        {clause.title}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>

        {/* Clauses 12–21 */}
        <div className="border-b border-[#f7dcb8]/12">
          {dict.privacy.clauses.map((clause, idx) => {
            const anchorId = clause.id ?? `clause-${12 + idx}`;
            const isCookieClause = anchorId === "clause-20";

            return (
              <section
                key={anchorId}
                id={anchorId}
                className="scroll-mt-24 border-t border-[#f7dcb8]/12 py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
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

                  {isCookieClause && (
                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={openCookieModal}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] border border-[#dc4e41]/60 bg-[#b83226]/20 text-[#f7dcb8] hover:bg-[#b83226] hover:text-white transition-colors rounded-none cursor-pointer"
                      >
                        <Cookie className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{dict.footer.cookieSettingsBtn}</span>
                      </button>
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* Cross Navigation */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-[#f7dcb8]/12 bg-[#061b2c]/80 px-6 py-5 rounded-none">
          <Link
            href="/terms/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#f7dcb8] hover:text-[#dc4e41] transition-colors"
          >
            <span>{dict.footer.termsLink}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/reading/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#c4cad2] hover:text-[#f7dcb8] transition-colors"
          >
            <span>{dict.nav.reading}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </div>
  );
}
