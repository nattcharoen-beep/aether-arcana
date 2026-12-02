"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User } from "lucide-react";
import { LOCALE_LIST, blogPath, useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/locales/types";
import { useSession } from "@/lib/session";

function AetherEmblem() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="14" cy="14" r="12.5" stroke="#f7dcb8" strokeWidth="1" strokeOpacity="0.65" />
      <path
        d="M16.8 6.4A7.6 7.6 0 1 0 21.6 17.2A6.4 6.4 0 1 1 16.8 6.4Z"
        stroke="#f7dcb8"
        strokeWidth="1.2"
        fill="rgba(247, 220, 184, 0.12)"
      />
      <path
        d="M18.5 7.5L19.3 9.7L21.5 10.5L19.3 11.3L18.5 13.5L17.7 11.3L15.5 10.5L17.7 9.7L18.5 7.5Z"
        fill="#dc4e41"
      />
    </svg>
  );
}

function normalizePath(pathname: string | null): string {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, dict, setLocale } = useI18n();
  const { hydrated, user, isUnlimited, totalAvailableCredits } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const normPath = normalizePath(pathname);

  const handleLocaleSwitch = (code: Locale) => {
    setLocale(code);
    const blogMatch = normPath.match(/^\/(?:(th|en|zh)\/)?blog(?:\/([^/]+))?$/);
    if (blogMatch) {
      const currentSlug = blogMatch[2];
      router.push(blogPath(code, currentSlug));
    }
  };

  const navItems = [
    {
      href: "/",
      label: dict.nav.home,
      active: normPath === "/",
    },
    {
      href: "/pricing/",
      label: dict.nav.services,
      active: normPath === "/pricing",
    },
    {
      href: "/reading/",
      label: dict.nav.reading,
      active: normPath === "/reading",
    },
    {
      href: blogPath(locale),
      label: dict.nav.blog,
      active:
        pathname?.startsWith("/blog") ||
        /^\/(th|en|zh)\/blog(\/.*)?$/.test(normPath),
    },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[72px] nav-shell">
        <div className="max-w-7xl mx-auto h-full px-6 lg:px-10 flex items-center justify-between gap-6">
          {/* Left: Emblem + Display Wordmark */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f7dcb8] focus-visible:outline-offset-4"
          >
            <AetherEmblem />
            <span className="font-display text-lg sm:text-xl tracking-[0.2em] uppercase text-[#f7dcb8] group-hover:text-white transition-colors">
              AETHER ARCANA
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-sm tracking-[0.06em] transition-colors ${
                  item.active
                    ? "text-[#f7dcb8]"
                    : "text-[#c4cad2] hover:text-white"
                }`}
              >
                {item.label}
                {item.active && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-[#dc4e41] via-white to-[#f7dcb8] shadow-[0_0_8px_rgba(247,220,184,0.85)]"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-4">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center gap-1"
            >
              {LOCALE_LIST.map((code) => {
                const isActive = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLocaleSwitch(code)}
                    aria-pressed={isActive}
                    className={`rounded-none px-2.5 py-1 text-xs font-medium tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#f7dcb8] border-[rgba(247,220,184,0.38)] bg-[rgba(247,220,184,0.08)]"
                        : "text-[#c4cad2]/75 border-transparent hover:text-[#f7dcb8]"
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <span
              aria-hidden="true"
              className="h-5 w-px bg-[rgba(247,220,184,0.16)]"
            />

            {hydrated && user ? (
              <Link
                href="/profile/"
                className="rounded-none inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[rgba(247,220,184,0.2)] bg-[rgba(19,41,60,0.55)] hover:border-[rgba(247,220,184,0.45)] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${
                    isUnlimited
                      ? "bg-[#dc4e41] shadow-[0_0_8px_rgba(220,78,65,0.9)]"
                      : "bg-[#f7dcb8]"
                  }`}
                />
                <span className="text-xs font-medium text-[#f7dcb8] max-w-[120px] truncate">
                  {user.name || "Astral Seeker"}
                </span>
                <span className="text-[11px] text-[#f5b8a8] border-l border-[rgba(247,220,184,0.18)] pl-2">
                  {isUnlimited ? "∞" : `${totalAvailableCredits}`}
                </span>
              </Link>
            ) : (
              <Link
                href="/login/"
                className="rounded-none inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f7dcb8] border border-[rgba(247,220,184,0.28)] hover:border-[#f7dcb8] hover:bg-[rgba(247,220,184,0.08)] transition-colors"
              >
                <User className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.nav.signIn}</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? dict.nav.menuClose : dict.nav.menuOpen}
            aria-expanded={mobileOpen}
            aria-controls="mobile-cosmic-drawer"
            className="lg:hidden rounded-none p-2 text-[#f7dcb8] border border-[rgba(247,220,184,0.22)] hover:border-[#f7dcb8] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Cosmic Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-cosmic-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 pt-[72px] bg-[#021322]/95 backdrop-blur-xl lg:hidden overflow-y-auto"
          >
            <div className="max-w-lg mx-auto px-6 py-10 flex flex-col justify-between min-h-[calc(100vh-72px)] gap-10">
              <nav aria-label="Mobile links" className="flex flex-col divide-y divide-[rgba(247,220,184,0.1)]">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-4 font-display text-3xl tracking-wide transition-colors ${
                      item.active ? "text-[#f7dcb8]" : "text-[#c4cad2] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/about/"
                  onClick={() => setMobileOpen(false)}
                  className={`py-4 font-display text-3xl tracking-wide transition-colors ${
                    normPath === "/about"
                      ? "text-[#f7dcb8]"
                      : "text-[#c4cad2] hover:text-white"
                  }`}
                >
                  {dict.nav.about}
                </Link>
              </nav>

              <div className="space-y-6 border-t border-[rgba(247,220,184,0.14)] pt-8">
                {/* Language Switcher */}
                <div className="flex items-center gap-2">
                  {LOCALE_LIST.map((code) => {
                    const isActive = locale === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleLocaleSwitch(code)}
                        aria-pressed={isActive}
                        className={`rounded-none flex-1 py-2.5 text-xs font-medium tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                          isActive
                            ? "text-[#f7dcb8] border-[rgba(247,220,184,0.45)] bg-[rgba(247,220,184,0.1)]"
                            : "text-[#c4cad2] border-[rgba(247,220,184,0.14)] hover:text-[#f7dcb8]"
                        }`}
                      >
                        {code.toUpperCase()}
                      </button>
                    );
                  })}
                </div>

                {/* Sign In or Profile Link */}
                {hydrated && user ? (
                  <Link
                    href="/profile/"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-none w-full flex items-center justify-between px-5 py-4 border border-[rgba(247,220,184,0.28)] bg-[#0b2033]"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`w-2.5 h-2.5 rounded-full ${
                          isUnlimited ? "bg-[#dc4e41]" : "bg-[#f7dcb8]"
                        }`}
                      />
                      <span className="text-sm font-medium text-[#f7dcb8]">
                        {user.name || "Astral Seeker"}
                      </span>
                    </span>
                    <span className="text-xs uppercase tracking-[0.16em] text-[#f5b8a8]">
                      {dict.nav.profile} • {isUnlimited ? "∞" : totalAvailableCredits}
                    </span>
                  </Link>
                ) : (
                  <Link
                    href="/login/"
                    onClick={() => setMobileOpen(false)}
                    className="button-brand-glow w-full flex items-center justify-center gap-2 px-6 py-4 text-xs font-medium uppercase tracking-[0.2em]"
                  >
                    <User className="w-4 h-4" aria-hidden="true" />
                    <span>{dict.nav.signIn}</span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
