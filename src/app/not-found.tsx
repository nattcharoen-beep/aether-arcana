"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function NotFoundPage() {
  const { dict } = useI18n();

  return (
    <section className="relative min-h-screen bg-[#021322] text-[#c4cad2] pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center overflow-hidden">
      {/* Nocturnal ember radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(52% 45% at 50% 38%, rgba(220, 78, 65, 0.16) 0%, rgba(11, 32, 51, 0.3) 48%, rgba(2, 19, 34, 0) 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-xl">
        <div className="auth-card-panel rounded-none p-8 sm:p-12 border border-[rgba(247,220,184,0.16)] text-center relative">
          {/* Crisp architectural corner ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t border-l border-[#dc4e41]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t border-r border-[#dc4e41]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#dc4e41]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#dc4e41]"
          />

          {/* Celestial 404 Astrolabe Emblem */}
          <div className="mx-auto mb-6 flex items-center justify-center">
            <div className="relative inline-flex items-center justify-center w-28 h-28">
              <svg
                viewBox="0 0 112 112"
                fill="none"
                aria-hidden="true"
                className="w-28 h-28"
              >
                <circle
                  cx="56"
                  cy="56"
                  r="52"
                  stroke="rgba(247,220,184,0.22)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="41"
                  stroke="rgba(220,78,65,0.48)"
                  strokeWidth="1"
                />
                <line
                  x1="56"
                  y1="4"
                  x2="56"
                  y2="16"
                  stroke="#f7dcb8"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                <line
                  x1="56"
                  y1="96"
                  x2="56"
                  y2="108"
                  stroke="#f7dcb8"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                <line
                  x1="4"
                  y1="56"
                  x2="16"
                  y2="56"
                  stroke="#f7dcb8"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                <line
                  x1="96"
                  y1="56"
                  x2="108"
                  y2="56"
                  stroke="#f7dcb8"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                <path
                  d="M56 19L58.4 25.6L65 28L58.4 30.4L56 37L53.6 30.4L47 28L53.6 25.6L56 19Z"
                  fill="#dc4e41"
                />
              </svg>
              <span className="absolute font-display text-3xl sm:text-4xl font-medium tracking-[0.12em] text-[#f7dcb8]">
                404
              </span>
            </div>
          </div>

          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#f5b8a8]">
            {dict.notFound.kicker}
          </p>

          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-medium text-[#f7dcb8] tracking-tight">
            {dict.notFound.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#c4cad2]/85 max-w-md mx-auto">
            {dict.notFound.subtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/reading/"
              className="button-brand-glow rounded-none w-full sm:w-auto px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{dict.notFound.readingCta}</span>
            </Link>

            <Link
              href="/"
              className="rounded-none w-full sm:w-auto px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#f7dcb8] border border-[rgba(247,220,184,0.24)] hover:border-[#f7dcb8] hover:bg-[#0b2033]/70 transition-colors inline-flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{dict.notFound.homeCta}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
