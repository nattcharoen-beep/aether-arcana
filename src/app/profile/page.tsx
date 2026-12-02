"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Trash2,
  LogOut,
  ArrowRight,
  BookOpen,
  UserCheck,
  Crown,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSession } from "@/lib/session";
import type { Locale } from "@/lib/locales/types";

function formatDateByLocale(iso: string, locale: Locale): string {
  try {
    const d = new Date(iso);
    const intlLocale =
      locale === "th" ? "th-TH" : locale === "zh" ? "zh-Hant" : "en-US";
    return d.toLocaleDateString(intlLocale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso.slice(0, 10);
  }
}

export default function ProfilePage() {
  const { locale, dict } = useI18n();
  const {
    hydrated,
    user,
    planId,
    isUnlimited,
    totalAvailableCredits,
    savedReadings,
    deleteReading,
    clearReadings,
    signOut,
  } = useSession();

  const freeTierLabel =
    locale === "th"
      ? "ฟรี (2 ครั้ง/วัน)"
      : locale === "zh"
      ? "免費方案（每日 2 次）"
      : "Complimentary (2/Day)";

  const activePlanName =
    planId === "free"
      ? freeTierLabel
      : dict.pricing.plans.find((p) => p.id === planId)?.name ?? planId;

  return (
    <div className="relative min-h-screen bg-[#021322] text-[#c4cad2] pt-24 sm:pt-28 pb-20 overflow-x-hidden">
      {/* Subtle cosmic ambient glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 45% at 50% 8%, rgba(184, 50, 38, 0.14) 0%, rgba(6, 27, 44, 0.25) 45%, rgba(2, 19, 34, 0) 100%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Page Header */}
        <header className="border-b border-[#f7dcb8]/15 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#f5b8a8] mb-3">
              {dict.profile.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#f7dcb8] tracking-tight">
              {user ? user.name : dict.profile.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#c4cad2]/85 max-w-2xl leading-relaxed">
              {dict.profile.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/reading/"
              className="button-brand-glow px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {dict.profile.newReadingLink}
            </Link>
            <Link
              href="/pricing/"
              className="border border-[#f7dcb8]/30 bg-[#061b2c] hover:border-[#f7dcb8]/60 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f7dcb8] transition-colors inline-flex items-center gap-2"
            >
              <Crown className="w-4 h-4 text-[#f5b8a8]" />
              {dict.profile.upgradePlanLink}
            </Link>
            {user && (
              <button
                type="button"
                onClick={signOut}
                className="border border-[#dc4e41]/40 bg-[#b83226]/15 hover:bg-[#b83226]/30 px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f5b8a8] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                {dict.profile.signOutButton}
              </button>
            )}
          </div>
        </header>

        {/* Guest Fallback Notice Banner */}
        {hydrated && !user && (
          <div className="border border-[#f7dcb8]/25 bg-[#0b2033]/90 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-none">
            <div className="flex items-start gap-3">
              <UserCheck className="w-5 h-5 text-[#f5b8a8] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display text-xl text-[#f7dcb8]">
                  {dict.profile.guestFallbackTitle}
                </h2>
                <p className="mt-1 text-sm text-[#c4cad2]/85">
                  {dict.profile.guestFallbackDesc}
                </p>
              </div>
            </div>
            <Link
              href="/login/"
              className="button-brand-glow px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] whitespace-nowrap text-center shrink-0"
            >
              {dict.profile.guestSignInBtn}
            </Link>
          </div>
        )}

        {/* Status Summary Grid */}
        <section
          aria-label="Account Status Summary"
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="card-ember-surface p-6 rounded-none">
            <div className="relative z-10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#f5b8a8] mb-2">
                {dict.profile.memberTierLabel}
              </p>
              <p className="font-display text-2xl sm:text-3xl font-medium text-[#f7dcb8]">
                {hydrated ? activePlanName : "..."}
              </p>
            </div>
          </div>

          <div className="bg-[#061b2c]/95 border border-[#f7dcb8]/15 p-6 rounded-none">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#f5b8a8] mb-2">
              {dict.profile.dailyCreditsLabel}
            </p>
            <p className="font-display text-2xl sm:text-3xl font-medium text-[#f7dcb8] tabular-nums">
              {hydrated
                ? isUnlimited
                  ? dict.profile.unlimitedLabel
                  : totalAvailableCredits
                : "..."}
            </p>
          </div>

          <div className="bg-[#061b2c]/95 border border-[#f7dcb8]/15 p-6 rounded-none">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#f5b8a8] mb-2">
              {dict.profile.accountEmailLabel}
            </p>
            <p className="text-base sm:text-lg font-medium text-[#f7dcb8] break-all">
              {hydrated ? user?.email ?? dict.profile.guestFallbackTitle : "..."}
            </p>
          </div>
        </section>

        {/* Saved Tarot Journal */}
        <section aria-label="Saved Tarot Journal" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f7dcb8]/15 pb-4">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-[#dc4e41]" />
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#f7dcb8]">
                {dict.profile.historyTitle}
              </h2>
              <span className="border border-[#f7dcb8]/25 bg-[#061b2c] px-2.5 py-0.5 text-xs text-[#f7dcb8] tabular-nums">
                {savedReadings.length}
              </span>
            </div>

            {savedReadings.length > 0 && (
              <button
                type="button"
                onClick={clearReadings}
                className="inline-flex items-center gap-2 border border-[#dc4e41]/40 bg-[#b83226]/10 hover:bg-[#b83226]/25 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#f5b8a8] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {dict.profile.clearHistoryButton}
              </button>
            )}
          </div>

          {hydrated && savedReadings.length === 0 ? (
            <div className="bg-[#061b2c]/80 border border-[#f7dcb8]/15 p-8 sm:p-12 text-center rounded-none">
              <p className="text-sm sm:text-base text-[#c4cad2]/85 max-w-xl mx-auto leading-relaxed">
                {dict.profile.historyEmpty}
              </p>
              <Link
                href="/reading/"
                className="button-brand-glow mt-6 inline-flex items-center gap-2 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em]"
              >
                {dict.profile.historyEmptyCta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {savedReadings.map((entry) => (
                <article
                  key={entry.id}
                  className="bg-[#061b2c]/95 border border-[#f7dcb8]/15 p-5 sm:p-7 rounded-none space-y-4"
                >
                  {/* Top metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs text-[#c4cad2]/75 tabular-nums">
                        {formatDateByLocale(entry.createdAt, locale)}
                      </span>
                      <span className="border border-[#f7dcb8]/25 bg-[#13293c] px-2.5 py-0.5 text-[11px] uppercase tracking-[0.12em] text-[#f7dcb8]">
                        {entry.spreadMode === 1
                          ? dict.profile.spreadLabel1
                          : dict.profile.spreadLabel3}
                      </span>
                      <span className="border border-[#f7dcb8]/15 bg-[#021322] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#f5b8a8]">
                        {entry.lang.toUpperCase()}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteReading(entry.id)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#c4cad2]/70 hover:text-[#dc4e41] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {dict.profile.deleteEntryButton}
                    </button>
                  </div>

                  {/* Headline & Question */}
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#f7dcb8]">
                      {entry.headline}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#c4cad2]/90">
                      <span className="text-[#f5b8a8] font-medium mr-1.5">
                        {dict.profile.questionLabel}:
                      </span>
                      &ldquo;{entry.question}&rdquo;
                    </p>
                  </div>

                  {/* Card Tags */}
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#c4cad2]/70 mb-2">
                      {dict.profile.drawnCardsLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {entry.cards.map((card, idx) => (
                        <span
                          key={`${entry.id}-${card.id}-${idx}`}
                          className="border border-[#f7dcb8]/25 bg-[#0b2033] px-3 py-1.5 text-xs text-[#f7dcb8]"
                        >
                          <span className="text-[#f5b8a8] mr-1.5">
                            {card.positionLabel}:
                          </span>
                          {card.roman} • {card.name} •{" "}
                          <span className="text-[#c4cad2]">
                            {card.isReversed
                              ? dict.reading.reversedBadge
                              : dict.reading.uprightBadge}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Synthesis Excerpt & Reflection Question */}
                  <div className="pt-3 border-t border-[#f7dcb8]/10 space-y-2">
                    <p className="text-sm text-[#c4cad2] leading-relaxed">
                      {entry.synthesis}
                    </p>
                    {entry.reflectionQuestion && (
                      <p className="text-sm text-[#f7dcb8]/90 italic">
                        {entry.reflectionQuestion}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
