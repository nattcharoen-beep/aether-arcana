"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Sparkles, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSession } from "@/lib/session";

export default function LoginPage() {
  const router = useRouter();
  const { dict } = useI18n();
  const { signIn, signInDemo } = useSession();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = signIn(email, password);
    if (!result.ok) {
      setError(
        result.errorType === "required"
          ? dict.auth.errorRequired
          : dict.auth.errorInvalid
      );
      return;
    }
    setError(null);
    router.push("/profile/");
  };

  const handleDemoSignIn = () => {
    signInDemo();
    router.push("/profile/");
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
              {dict.auth.loginKicker}
            </p>
            <h1 className="font-display text-3xl font-medium text-[#f7dcb8]">
              {dict.auth.loginTitle}
            </h1>
            <p className="mt-2 text-sm text-[#c4cad2]/80 leading-relaxed">
              {dict.auth.loginSubtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-medium uppercase tracking-[0.16em] text-[#f7dcb8] mb-2"
              >
                {dict.auth.emailLabel}
              </label>
              <input
                id="login-email"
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

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-medium uppercase tracking-[0.16em] text-[#f7dcb8]"
                >
                  {dict.auth.passwordLabel}
                </label>
                <Link
                  href="/forgot-password/"
                  className="text-xs text-[#f5b8a8] hover:text-[#f7dcb8] transition-colors"
                >
                  {dict.auth.forgotLink}
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="••••••••"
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
              className="button-brand-glow w-full py-3.5 px-5 text-xs font-medium uppercase tracking-[0.18em] flex items-center justify-center gap-2 cursor-pointer"
            >
              {dict.auth.signInButton}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#f7dcb8]/15" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#c4cad2]/50">
              {dict.auth.orDivider}
            </span>
            <div className="h-px flex-1 bg-[#f7dcb8]/15" />
          </div>

          {/* 1-Click Demo Sign In */}
          <button
            type="button"
            onClick={handleDemoSignIn}
            className="w-full rounded-none border border-[#f7dcb8]/35 bg-[#13293c]/70 hover:bg-[#183146] hover:border-[#f7dcb8]/60 py-3.5 px-5 text-xs font-medium uppercase tracking-[0.16em] text-[#f7dcb8] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#dc4e41]" />
            {dict.auth.demoSignInButton}
          </button>

          {/* Register link */}
          <p className="mt-7 pt-5 border-t border-[#f7dcb8]/12 text-center text-xs text-[#c4cad2]/80">
            {dict.auth.noAccount}{" "}
            <Link
              href="/register/"
              className="font-medium text-[#f7dcb8] hover:text-[#dc4e41] underline underline-offset-4 transition-colors"
            >
              {dict.auth.registerLink}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
