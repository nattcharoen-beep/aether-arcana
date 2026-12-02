"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, ArrowLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function ForgotPasswordPage() {
  const { dict } = useI18n();

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError(dict.auth.errorRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError(dict.auth.errorInvalid);
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen bg-[#021322] text-[#c4cad2] pt-28 pb-20 px-4 sm:px-6 flex items-center justify-center overflow-x-hidden">
      {/* Radial cosmic ambient glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 35%, rgba(184, 50, 38, 0.16) 0%, rgba(11, 32, 51, 0.25) 45%, rgba(2, 19, 34, 0) 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md space-y-5">
        {/* Transparent Local Demo Banner */}
        <div className="border border-[#f7dcb8]/20 bg-[#061b2c]/90 px-4 py-3 text-xs text-[#f7dcb8]/85 leading-relaxed rounded-none">
          {dict.auth.demoBanner}
        </div>

        <div className="auth-card-panel p-8 sm:p-10 rounded-none">
          <div className="mb-7">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#f5b8a8] mb-2">
              {dict.auth.forgotKicker}
            </p>
            <h1 className="font-display text-3xl font-medium text-[#f7dcb8]">
              {dict.auth.forgotTitle}
            </h1>
            <p className="mt-2 text-sm text-[#c4cad2]/80 leading-relaxed">
              {dict.auth.forgotSubtitle}
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="forgot-email"
                  className="block text-xs font-medium uppercase tracking-[0.16em] text-[#f7dcb8] mb-2"
                >
                  {dict.auth.emailLabel}
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="seeker@aether-arcana.studio"
                  className="w-full rounded-none bg-[#021322]/90 border border-[#f7dcb8]/20 focus:border-[#dc4e41] focus:outline-none px-4 py-3 text-sm text-[#f7dcb8] placeholder:text-[#c4cad2]/35 transition-colors"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-[#dc4e41]/55 bg-[#b83226]/20 p-3 text-xs text-[#f5b8a8] rounded-none"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#dc4e41]" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="button-brand-glow w-full py-3.5 px-5 text-xs font-medium uppercase tracking-[0.18em] cursor-pointer"
              >
                {dict.auth.resetButton}
              </button>
            </form>
          ) : (
            <div className="border border-[#f7dcb8]/30 bg-[#13293c]/75 p-5 space-y-4 rounded-none">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#f7dcb8] shrink-0 mt-0.5" />
                <p className="text-sm text-[#f7dcb8] leading-relaxed">
                  {dict.auth.resetSuccess}
                </p>
              </div>
              <Link
                href="/login/"
                className="button-brand-glow w-full py-3 px-4 text-xs font-medium uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                {dict.auth.backToLogin}
              </Link>
            </div>
          )}

          <div className="mt-7 pt-5 border-t border-[#f7dcb8]/12 text-center">
            <Link
              href="/login/"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#f5b8a8] hover:text-[#f7dcb8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {dict.auth.backToLogin}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
