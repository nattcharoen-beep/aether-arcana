"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  RotateCcw,
  BookmarkCheck,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Layers,
  Eye,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import {
  MAJOR_ARCANA,
  synthesizeTarotReading,
  type DrawnCardResult,
  type TarotCard,
} from "@/data/tarotDeck";
import { LOCALE_LIST, getDictionary, useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/locales/types";
import { useSession } from "@/lib/session";
import {
  FlippableTarotCard,
  TarotCardBack,
  TarotCardFace,
} from "@/components/TarotCardArtwork";

type ReadingStage = "setup" | "pick" | "result";

interface ShuffledDeckItem {
  card: TarotCard;
  isReversed: boolean;
}

const LOCALE_LABELS: Record<Locale, string> = {
  th: "ไทย",
  en: "English",
  zh: "中文",
};

function fisherYatesShuffle(deck: TarotCard[]): ShuffledDeckItem[] {
  const copy = [...deck];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.map((card) => ({
    card,
    isReversed: Math.random() < 0.35,
  }));
}

export default function ReadingPage() {
  const { locale, dict } = useI18n();
  const {
    hydrated,
    user,
    isUnlimited,
    maxQuestionChars,
    totalAvailableCredits,
    canDraw,
    consumeReadingCredit,
    saveReading,
  } = useSession();

  const [stage, setStage] = useState<ReadingStage>("setup");
  const [spreadMode, setSpreadMode] = useState<1 | 3>(3);
  const [question, setQuestion] = useState("");
  const [promptsOpen, setPromptsOpen] = useState(false);

  const [outputLang, setOutputLang] = useState<Locale>(locale);
  const hasManualLangRef = useRef(false);

  const [errorMsg, setErrorMsg] = useState<"empty" | "noCredits" | null>(null);
  const [shuffledDeck, setShuffledDeck] = useState<ShuffledDeckItem[]>([]);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [isSaved, setIsSaved] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearScheduledTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (!hasManualLangRef.current) {
      setOutputLang(locale);
    }
  }, [locale]);

  useEffect(() => {
    return () => {
      clearScheduledTimers();
    };
  }, []);

  const effectiveQuestion = question.slice(0, maxQuestionChars);

  const handleSelectOutputLang = (next: Locale) => {
    hasManualLangRef.current = true;
    setOutputLang(next);
  };

  const handleStartDraw = () => {
    if (!effectiveQuestion.trim()) {
      setErrorMsg("empty");
      return;
    }
    if (!canDraw) {
      setErrorMsg("noCredits");
      return;
    }

    const ok = consumeReadingCredit();
    if (!ok) {
      setErrorMsg("noCredits");
      return;
    }

    clearScheduledTimers();
    setErrorMsg(null);
    setShuffledDeck(fisherYatesShuffle(MAJOR_ARCANA));
    setPickedIndices([]);
    setFlippedIndices([]);
    setIsSaved(false);
    setStage("pick");
  };

  const handleReshuffleInPick = () => {
    clearScheduledTimers();
    setShuffledDeck(fisherYatesShuffle(MAJOR_ARCANA));
    setPickedIndices([]);
    setFlippedIndices([]);
    setIsSaved(false);
  };

  const scheduleFlipAndCheckComplete = (
    newlyPickedDeckIdx: number[],
    nextPickedTotal: number[]
  ) => {
    newlyPickedDeckIdx.forEach((deckIdx, offset) => {
      const flipTimer = window.setTimeout(() => {
        setFlippedIndices((prev) =>
          prev.includes(deckIdx) ? prev : [...prev, deckIdx]
        );
      }, 70 + offset * 140);
      timersRef.current.push(flipTimer);
    });

    if (nextPickedTotal.length >= spreadMode) {
      const advanceDelay = 70 + newlyPickedDeckIdx.length * 140 + 750;
      const doneTimer = window.setTimeout(() => {
        setStage("result");
      }, advanceDelay);
      timersRef.current.push(doneTimer);
    }
  };

  const handlePickCard = (deckIdx: number) => {
    if (pickedIndices.includes(deckIdx)) return;
    if (pickedIndices.length >= spreadMode) return;

    const nextPicked = [...pickedIndices, deckIdx];
    setPickedIndices(nextPicked);
    scheduleFlipAndCheckComplete([deckIdx], nextPicked);
  };

  const handleRevealRemaining = () => {
    const needed = spreadMode - pickedIndices.length;
    if (needed <= 0) return;

    const available = shuffledDeck
      .map((_, i) => i)
      .filter((i) => !pickedIndices.includes(i));

    const autoSelected: number[] = [];
    for (let k = 0; k < needed && available.length > 0; k += 1) {
      const randPos = Math.floor(Math.random() * available.length);
      autoSelected.push(available[randPos]);
      available.splice(randPos, 1);
    }

    const nextPicked = [...pickedIndices, ...autoSelected];
    setPickedIndices(nextPicked);
    scheduleFlipAndCheckComplete(autoSelected, nextPicked);
  };

  const handleResetToSetup = () => {
    clearScheduledTimers();
    setStage("setup");
    setPickedIndices([]);
    setFlippedIndices([]);
    setIsSaved(false);
    setErrorMsg(null);
  };

  const drawnCards: DrawnCardResult[] = useMemo(() => {
    return pickedIndices
      .map((deckIdx, posIdx) => {
        const item = shuffledDeck[deckIdx];
        if (!item) return null;
        return {
          card: item.card,
          isReversed: item.isReversed,
          positionIndex: posIdx,
        };
      })
      .filter((v): v is DrawnCardResult => v !== null);
  }, [pickedIndices, shuffledDeck]);

  const outputDict = useMemo(() => getDictionary(outputLang), [outputLang]);

  const positionLabels = useMemo(() => {
    return spreadMode === 1
      ? [...outputDict.reading.positionsOne]
      : [...outputDict.reading.positionsThree];
  }, [outputDict, spreadMode]);

  const synthesizedReading = useMemo(() => {
    if (drawnCards.length !== spreadMode) return null;
    return synthesizeTarotReading(
      effectiveQuestion,
      drawnCards,
      outputLang,
      positionLabels
    );
  }, [drawnCards, spreadMode, effectiveQuestion, outputLang, positionLabels]);

  const handleSaveToJournal = () => {
    if (!synthesizedReading || isSaved) return;
    saveReading({
      question: effectiveQuestion.trim(),
      lang: outputLang,
      spreadMode,
      headline: synthesizedReading.headline,
      synthesis: synthesizedReading.synthesis,
      reflectionQuestion: synthesizedReading.reflectionQuestion,
      cards: synthesizedReading.cardInsights.map((c) => ({
        id: c.cardId,
        roman: c.roman,
        name: c.name,
        isReversed: c.isReversed,
        positionLabel: c.positionLabel,
      })),
    });
    setIsSaved(true);
  };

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

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header & Status Bar */}
        <header className="mb-10 border-b border-[#f7dcb8]/15 pb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#f5b8a8] mb-3">
                {dict.reading.kicker}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#f7dcb8] tracking-tight">
                {dict.reading.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#c4cad2]/85 leading-relaxed">
                {dict.reading.subtitle}
              </p>
            </div>

            {/* Credits & Guest Status Box */}
            <div className="bg-[#061b2c]/90 border border-[#f7dcb8]/15 p-4 sm:p-5 rounded-none lg:min-w-[300px] lg:max-w-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#f7dcb8]">
                  <Sparkles className="w-3.5 h-3.5 text-[#dc4e41]" />
                  {hydrated
                    ? isUnlimited
                      ? dict.reading.unlimitedBadge
                      : `${dict.reading.creditBadge}: ${totalAvailableCredits}`
                    : "..."}
                </span>
                {!isUnlimited && (
                  <Link
                    href="/pricing/"
                    className="text-[11px] uppercase tracking-[0.16em] text-[#f5b8a8] hover:text-[#f7dcb8] underline underline-offset-4 transition-colors shrink-0"
                  >
                    {dict.reading.upgradeCta}
                  </Link>
                )}
              </div>

              {!user && (
                <div className="mt-3 pt-3 border-t border-[#f7dcb8]/10 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[#c4cad2]/75 leading-snug">
                    {dict.reading.guestHint}
                  </p>
                  <Link
                    href="/login/"
                    className="text-xs font-medium text-[#f7dcb8] hover:text-[#dc4e41] transition-colors whitespace-nowrap"
                  >
                    {dict.reading.signInCta} →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* STAGE 1: INQUIRY & SPREAD SETUP */}
        {stage === "setup" && (
          <section aria-label="Reading Setup" className="space-y-8">
            {/* Spread Mode Selection */}
            <div>
              <label className="block text-xs font-medium uppercase tracking-[0.2em] text-[#f7dcb8] mb-3">
                {dict.reading.spreadLabel}
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setSpreadMode(1)}
                  className={`text-left p-5 rounded-none border transition-all cursor-pointer ${
                    spreadMode === 1
                      ? "bg-[#13293c] border-[#dc4e41] shadow-[0_0_24px_-8px_rgba(220,78,65,0.45)]"
                      : "bg-[#061b2c]/80 border-[#f7dcb8]/15 hover:border-[#f7dcb8]/35"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-medium text-[#f7dcb8]">
                      {dict.reading.spreadOne}
                    </span>
                    <span
                      className={`w-4 h-4 border flex items-center justify-center ${
                        spreadMode === 1
                          ? "border-[#dc4e41] bg-[#b83226]"
                          : "border-[#f7dcb8]/30"
                      }`}
                    >
                      {spreadMode === 1 && (
                        <span className="w-1.5 h-1.5 bg-white" />
                      )}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#c4cad2]/80">
                    {dict.reading.spreadOneDesc}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSpreadMode(3)}
                  className={`text-left p-5 rounded-none border transition-all cursor-pointer ${
                    spreadMode === 3
                      ? "bg-[#13293c] border-[#dc4e41] shadow-[0_0_24px_-8px_rgba(220,78,65,0.45)]"
                      : "bg-[#061b2c]/80 border-[#f7dcb8]/15 hover:border-[#f7dcb8]/35"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-medium text-[#f7dcb8]">
                      {dict.reading.spreadThree}
                    </span>
                    <span
                      className={`w-4 h-4 border flex items-center justify-center ${
                        spreadMode === 3
                          ? "border-[#dc4e41] bg-[#b83226]"
                          : "border-[#f7dcb8]/30"
                      }`}
                    >
                      {spreadMode === 3 && (
                        <span className="w-1.5 h-1.5 bg-white" />
                      )}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#c4cad2]/80">
                    {dict.reading.spreadThreeDesc}
                  </p>
                </button>
              </div>
            </div>

            {/* Question Textarea & Guided Prompt Pills */}
            <div className="bg-[#061b2c]/85 border border-[#f7dcb8]/15 p-5 sm:p-7 rounded-none">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label
                  htmlFor="tarot-question"
                  className="text-xs font-medium uppercase tracking-[0.2em] text-[#f7dcb8]"
                >
                  {dict.reading.questionLabel}
                </label>
                <span className="text-xs text-[#c4cad2]/70 tabular-nums">
                  {effectiveQuestion.length} / {maxQuestionChars}{" "}
                  {dict.reading.charLimitLabel}
                </span>
              </div>

              <textarea
                id="tarot-question"
                rows={4}
                maxLength={maxQuestionChars}
                value={effectiveQuestion}
                onChange={(e) => {
                  setQuestion(e.target.value.slice(0, maxQuestionChars));
                  if (errorMsg === "empty") setErrorMsg(null);
                }}
                placeholder={dict.reading.inputPlaceholder}
                className="w-full rounded-none bg-[#021322]/90 border border-[#f7dcb8]/20 focus:border-[#dc4e41] focus:outline-none p-4 text-sm sm:text-base text-[#f7dcb8] placeholder:text-[#c4cad2]/40 leading-relaxed resize-y transition-colors"
              />

              {/* Collapsible 5 Guided Prompt Pills */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setPromptsOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#f5b8a8] hover:text-[#f7dcb8] transition-colors cursor-pointer"
                >
                  {promptsOpen ? (
                    <>
                      <ChevronUp className="w-4 h-4" />
                      {dict.reading.promptToggleClose}
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4" />
                      {dict.reading.promptToggleOpen}
                    </>
                  )}
                </button>

                {promptsOpen && (
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {dict.reading.promptPills.map((pill, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setQuestion(pill.slice(0, maxQuestionChars));
                          setErrorMsg(null);
                        }}
                        className="rounded-full border border-[#f7dcb8]/25 bg-[#13293c]/70 hover:bg-[#183146] hover:border-[#dc4e41]/70 px-4 py-2 text-xs sm:text-sm text-[#f7dcb8]/90 text-left transition-colors cursor-pointer"
                      >
                        {pill}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Output Language & Draw CTA */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#0b2033]/70 border border-[#f7dcb8]/15 p-5 sm:p-6 rounded-none">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f7dcb8] mb-2.5">
                  {dict.reading.outputLangLabel}
                </p>
                <div className="inline-flex border border-[#f7dcb8]/20 bg-[#021322]">
                  {LOCALE_LIST.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleSelectOutputLang(code)}
                      className={`px-4 py-2 text-xs font-medium tracking-wider transition-colors cursor-pointer ${
                        outputLang === code
                          ? "bg-[#b83226] text-white"
                          : "text-[#c4cad2] hover:text-[#f7dcb8] hover:bg-[#0b2033]"
                      }`}
                    >
                      {LOCALE_LABELS[code]}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartDraw}
                className="button-brand-glow px-7 py-4 text-sm font-medium tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                {dict.reading.drawButton}
              </button>
            </div>

            {/* Inline Validation / Credits Alert */}
            {errorMsg === "empty" && (
              <div
                role="alert"
                className="flex items-start gap-3 border border-[#dc4e41]/50 bg-[#b83226]/15 p-4 text-sm text-[#f5b8a8] rounded-none"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#dc4e41]" />
                <span>{dict.reading.emptyQuestionAlert}</span>
              </div>
            )}

            {errorMsg === "noCredits" && (
              <div
                role="alert"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#dc4e41]/60 bg-[#b83226]/20 p-5 text-sm text-[#f7dcb8] rounded-none"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#dc4e41]" />
                  <span>{dict.reading.noCreditsAlert}</span>
                </div>
                <Link
                  href="/pricing/"
                  className="button-brand-glow px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap text-center"
                >
                  {dict.reading.upgradeCta}
                </Link>
              </div>
            )}
          </section>
        )}

        {/* STAGE 2: INTERACTIVE SHUFFLE & PICK SPREAD */}
        {stage === "pick" && (
          <section aria-label="Interactive Card Selection" className="space-y-8">
            {/* Shuffle Status Banner */}
            <div className="bg-[#0b2033]/90 border border-[#f7dcb8]/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-none">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#f5b8a8]">
                  {dict.reading.shuffleBanner}
                </p>
                <p className="mt-1 text-sm text-[#f7dcb8]">
                  {spreadMode === 1
                    ? dict.reading.pickInstructionOne
                    : dict.reading.pickInstructionThree}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="border border-[#f7dcb8]/25 bg-[#021322] px-3.5 py-2 text-xs">
                  <span className="text-[#c4cad2]/80">
                    {dict.reading.pickRemaining}:{" "}
                  </span>
                  <span className="font-semibold text-[#f7dcb8] tabular-nums">
                    {Math.max(0, spreadMode - pickedIndices.length)} /{" "}
                    {spreadMode}
                  </span>
                </div>
              </div>
            </div>

            {/* Selected Slots Tray */}
            <div className="py-2">
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                {Array.from({ length: spreadMode }).map((_, slotIdx) => {
                  const pickedDeckIdx = pickedIndices[slotIdx];
                  const hasCard = typeof pickedDeckIdx === "number";
                  const item = hasCard ? shuffledDeck[pickedDeckIdx] : null;
                  const isFlipped =
                    hasCard && flippedIndices.includes(pickedDeckIdx);
                  const posLabel = positionLabels[slotIdx] ?? `#${slotIdx + 1}`;

                  return (
                    <div
                      key={slotIdx}
                      className="w-[152px] sm:w-[196px] flex flex-col items-center"
                    >
                      <span className="mb-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#f5b8a8] text-center">
                        {posLabel}
                      </span>

                      {item ? (
                        <FlippableTarotCard
                          card={item.card}
                          isFlipped={isFlipped}
                          isReversed={item.isReversed}
                          lang={outputLang}
                          className="w-full"
                        />
                      ) : (
                        <div className="aspect-[2/3] w-full rounded-none border border-dashed border-[#f7dcb8]/25 bg-[#061b2c]/50 flex flex-col items-center justify-center p-4 text-center">
                          <span className="font-display text-2xl text-[#f7dcb8]/30">
                            {slotIdx + 1}
                          </span>
                          <span className="mt-1 text-[10px] tracking-[0.18em] uppercase text-[#c4cad2]/45">
                            {spreadMode === 1
                              ? outputDict.reading.positionsOne[0]
                              : posLabel}
                          </span>
                        </div>
                      )}

                      {/* Orientation Badge once flipped */}
                      <div className="mt-2 min-h-[22px] flex items-center justify-center">
                        {item && isFlipped && (
                          <span
                            className={`px-2.5 py-0.5 text-[10px] tracking-[0.16em] uppercase border ${
                              item.isReversed
                                ? "border-[#dc4e41]/50 bg-[#b83226]/20 text-[#f5b8a8]"
                                : "border-[#f7dcb8]/30 bg-[#13293c] text-[#f7dcb8]"
                            }`}
                          >
                            {item.isReversed
                              ? outputDict.reading.reversedBadge
                              : outputDict.reading.uprightBadge}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 22-Card Fanned Deck (Desktop 2 Balanced Arched Rows of 11 + Mobile Grid) */}
            <div className="bg-[#061b2c]/70 border border-[#f7dcb8]/15 p-4 sm:p-7 rounded-none">
              {/* Desktop 2-Row Arched Fan */}
              <div className="hidden md:flex flex-col items-center gap-6 pt-6 pb-8 px-2">
                {[0, 11].map((rowStart) => {
                  const rowItems = shuffledDeck.slice(rowStart, rowStart + 11);
                  return (
                    <div
                      key={rowStart}
                      className="flex justify-center items-end"
                    >
                      {rowItems.map((_, indexInRow) => {
                        const idx = rowStart + indexInRow;
                        const isPicked = pickedIndices.includes(idx);
                        const offset = indexInRow - 5;
                        const rotateDeg = offset * 2.1;
                        const arcLiftY = Math.pow(offset, 2) * 0.65;
                        const canPickMore = pickedIndices.length < spreadMode;

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isPicked || !canPickMore}
                            onClick={() => handlePickCard(idx)}
                            aria-label={dict.reading.pickCardAria.replace(
                              "{n}",
                              String(idx + 1)
                            )}
                            style={{
                              transform: `translateY(${arcLiftY}px) rotate(${rotateDeg}deg)`,
                            }}
                            className={`relative w-[56px] lg:w-[68px] ${
                              indexInRow === 0 ? "" : "-ml-4 lg:-ml-3"
                            } transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#f7dcb8] focus-visible:outline-offset-2 ${
                              isPicked
                                ? "opacity-15 pointer-events-none scale-95"
                                : canPickMore
                                ? "cursor-pointer hover:-translate-y-4 hover:z-30 hover:shadow-[0_0_24px_rgba(220,78,65,0.55)]"
                                : "opacity-50 cursor-not-allowed"
                            }`}
                          >
                            <TarotCardBack
                              compact
                              className={
                                !isPicked && canPickMore
                                  ? "hover:border-[#dc4e41]"
                                  : ""
                              }
                            />
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              {/* Mobile Compact Grid (Zero Horizontal Overflow on 390px) */}
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 md:hidden">
                {shuffledDeck.map((_, idx) => {
                  const isPicked = pickedIndices.includes(idx);
                  const canPickMore = pickedIndices.length < spreadMode;

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isPicked || !canPickMore}
                      onClick={() => handlePickCard(idx)}
                      aria-label={dict.reading.pickCardAria.replace(
                        "{n}",
                        String(idx + 1)
                      )}
                      className={`transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#f7dcb8] focus-visible:outline-offset-2 ${
                        isPicked
                          ? "opacity-20 pointer-events-none"
                          : canPickMore
                          ? "active:scale-95 hover:-translate-y-1 cursor-pointer"
                          : "opacity-50 cursor-not-allowed"
                      }`}
                    >
                      <TarotCardBack compact />
                    </button>
                  );
                })}
              </div>

              {/* Stage 2 Action Buttons */}
              <div className="mt-6 pt-5 border-t border-[#f7dcb8]/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleReshuffleInPick}
                  className="inline-flex items-center gap-2 border border-[#f7dcb8]/25 bg-[#021322] hover:border-[#f7dcb8]/50 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#f7dcb8] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {dict.reading.resetButton}
                </button>

                {pickedIndices.length < spreadMode && (
                  <button
                    type="button"
                    onClick={handleRevealRemaining}
                    className="button-brand-glow inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {dict.reading.revealAllButton}
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* STAGE 3: RICH SYNTHESIZED READING OUTPUT */}
        {stage === "result" && synthesizedReading && (
          <section aria-label="Synthesized Tarot Reading" className="space-y-8">
            {/* Result Top Bar + Live Output Language Toggle */}
            <div className="card-ember-surface p-6 sm:p-8 rounded-none">
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-[#f5b8a8]/35 bg-[#b83226]/20 px-3.5 py-1 text-[11px] font-medium tracking-[0.14em] uppercase text-[#f5b8a8]">
                      {synthesizedReading.themeLabel}
                    </span>
                    <span className="border border-[#f7dcb8]/25 bg-[#021322]/80 px-3 py-1 text-[11px] tracking-[0.12em] uppercase text-[#f7dcb8]">
                      {outputDict.reading.elementalTitle}:{" "}
                      {synthesizedReading.elementalBalance}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-4xl font-medium text-[#f7dcb8] leading-snug">
                    {synthesizedReading.headline}
                  </h2>

                  <p className="text-sm sm:text-base text-[#c4cad2] leading-relaxed">
                    {synthesizedReading.energySummary}
                  </p>
                </div>

                {/* Live Reading Language Switcher */}
                <div className="shrink-0">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#c4cad2]/75 mb-2">
                    {dict.reading.outputLangLabel}
                  </p>
                  <div className="inline-flex border border-[#f7dcb8]/20 bg-[#021322]">
                    {LOCALE_LIST.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleSelectOutputLang(code)}
                        className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          outputLang === code
                            ? "bg-[#b83226] text-white"
                            : "text-[#c4cad2] hover:text-[#f7dcb8]"
                        }`}
                      >
                        {LOCALE_LABELS[code]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Echoed User Inquiry */}
              <div className="relative z-10 mt-6 pt-5 border-t border-[#f7dcb8]/15">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#f5b8a8] mb-1">
                  {outputDict.reading.questionLabel}
                </p>
                <p className="text-sm sm:text-base text-[#f7dcb8]/95 italic">
                  &ldquo;{effectiveQuestion.trim()}&rdquo;
                </p>
              </div>
            </div>

            {/* Card Breakdown Grid */}
            <div
              className={
                spreadMode === 1
                  ? "max-w-md mx-auto"
                  : "grid grid-cols-1 lg:grid-cols-3 gap-6"
              }
            >
              {synthesizedReading.cardInsights.map((insight, idx) => {
                const matched = drawnCards[idx];
                if (!matched) return null;

                return (
                  <article
                    key={`${insight.cardId}-${idx}`}
                    className="bg-[#061b2c]/95 border border-[#f7dcb8]/15 p-5 sm:p-6 flex flex-col justify-between rounded-none"
                  >
                    <div>
                      {/* Position & Orientation Header */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#f5b8a8]">
                          {insight.positionLabel}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] border ${
                            insight.isReversed
                              ? "border-[#dc4e41]/50 bg-[#b83226]/20 text-[#f5b8a8]"
                              : "border-[#f7dcb8]/30 bg-[#13293c] text-[#f7dcb8]"
                          }`}
                        >
                          {insight.isReversed
                            ? outputDict.reading.reversedBadge
                            : outputDict.reading.uprightBadge}
                        </span>
                      </div>

                      {/* Card Artwork */}
                      <div className="max-w-[200px] mx-auto mb-5">
                        <TarotCardFace
                          card={matched.card}
                          isReversed={insight.isReversed}
                          lang={outputLang}
                          cardName={insight.name}
                        />
                      </div>

                      {/* 3 Keyword Pills */}
                      <div className="flex flex-wrap justify-center gap-1.5 mb-5">
                        {insight.keywords.map((kw, kIdx) => (
                          <span
                            key={kIdx}
                            className="rounded-full border border-[#f7dcb8]/20 bg-[#0b2033] px-3 py-1 text-[11px] text-[#f7dcb8]/90"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>

                      {/* Interpretation */}
                      <p className="text-sm text-[#c4cad2] leading-relaxed">
                        {insight.interpretation}
                      </p>
                    </div>

                    {/* Grounded Advice */}
                    <div className="mt-5 pt-4 border-t border-[#f7dcb8]/12">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#f5b8a8] mb-1">
                        {outputDict.reading.adviceLabel}
                      </p>
                      <p className="text-sm text-[#f7dcb8]/95 leading-relaxed">
                        {insight.advice}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Integrated Synthesis + Closing Reflection */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-[#0b2033]/90 border border-[#f7dcb8]/20 p-6 sm:p-7 rounded-none">
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#f5b8a8] mb-3">
                  {outputDict.reading.synthesisTitle}
                </h3>
                <p className="text-base sm:text-lg text-[#f7dcb8] leading-relaxed">
                  {synthesizedReading.synthesis}
                </p>
              </div>

              <div className="bg-[#13293c]/80 border border-[#dc4e41]/35 p-6 sm:p-7 rounded-none flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#f5b8a8] mb-3">
                    {outputDict.reading.reflectionTitle}
                  </h3>
                  <p className="font-display text-xl sm:text-2xl text-[#f7dcb8] leading-snug italic">
                    {synthesizedReading.reflectionQuestion}
                  </p>
                </div>
              </div>
            </div>

            {/* Save to Journal & Start Fresh Inquiry Action Bar */}
            <div className="bg-[#061b2c] border border-[#f7dcb8]/15 p-5 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 rounded-none">
              <div className="flex flex-wrap items-center gap-3">
                {!isSaved ? (
                  <button
                    type="button"
                    onClick={handleSaveToJournal}
                    className="button-brand-glow inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] cursor-pointer"
                  >
                    <Bookmark className="w-4 h-4" />
                    {dict.reading.saveButton}
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 border border-[#f7dcb8]/35 bg-[#13293c] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f7dcb8]">
                      <BookmarkCheck className="w-4 h-4 text-[#dc4e41]" />
                      {dict.reading.savedBadge}
                    </span>
                    <Link
                      href="/profile/"
                      className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#f5b8a8] hover:text-[#f7dcb8] underline underline-offset-4"
                    >
                      {dict.reading.journalLink}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleResetToSetup}
                className="inline-flex items-center justify-center gap-2 border border-[#f7dcb8]/25 bg-[#021322] hover:border-[#f7dcb8]/55 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f7dcb8] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                {dict.reading.redrawButton}
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
