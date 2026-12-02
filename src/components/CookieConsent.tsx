"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSession } from "@/lib/session";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

export function CookieConsent() {
  const { dict } = useI18n();
  const {
    hydrated,
    cookiePreferences,
    isCookieModalOpen,
    updateCookiePreferences,
    openCookieModal,
    closeCookieModal,
  } = useSession();

  const [prefsEnabled, setPrefsEnabled] = useState(cookiePreferences.preferences);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(cookiePreferences.analytics);
  const [marketingEnabled, setMarketingEnabled] = useState(cookiePreferences.marketing);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const customizeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isCookieModalOpen) {
      setPrefsEnabled(cookiePreferences.preferences);
      setAnalyticsEnabled(cookiePreferences.analytics);
      setMarketingEnabled(cookiePreferences.marketing);
    }
  }, [
    isCookieModalOpen,
    cookiePreferences.preferences,
    cookiePreferences.analytics,
    cookiePreferences.marketing,
  ]);

  useEffect(() => {
    if (isCookieModalOpen && !wasOpenRef.current) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      wasOpenRef.current = true;
      window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
    } else if (!isCookieModalOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      const previousTarget = previousFocusRef.current;
      previousFocusRef.current = null;
      window.requestAnimationFrame(() => {
        if (previousTarget && previousTarget.isConnected) {
          previousTarget.focus();
        } else if (customizeButtonRef.current && customizeButtonRef.current.isConnected) {
          customizeButtonRef.current.focus();
        }
      });
    }
  }, [isCookieModalOpen]);

  useEffect(() => {
    if (!isCookieModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeCookieModal();
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.getClientRects().length > 0);

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !modalRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !modalRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCookieModalOpen, closeCookieModal]);

  const showBanner = hydrated && !cookiePreferences.consentedAt && !isCookieModalOpen;

  return (
    <>
      {showBanner && (
        <aside
          aria-label={dict.cookie.bannerTitle}
          className="fixed bottom-5 right-5 z-40 w-[calc(100vw-2.5rem)] max-w-md auth-card-panel p-6 rounded-none"
        >
          <h2 className="font-display text-2xl text-[#f7dcb8]">
            {dict.cookie.bannerTitle}
          </h2>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#c4cad2]">
            {dict.cookie.bannerBody}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                updateCookiePreferences({
                  preferences: true,
                  analytics: true,
                  marketing: true,
                })
              }
              className="button-brand-glow rounded-none px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] cursor-pointer"
            >
              {dict.cookie.acceptAll}
            </button>
            <button
              type="button"
              onClick={() =>
                updateCookiePreferences({
                  preferences: false,
                  analytics: false,
                  marketing: false,
                })
              }
              className="rounded-none px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f7dcb8] border border-[rgba(247,220,184,0.24)] hover:border-[#f7dcb8] transition-colors cursor-pointer"
            >
              {dict.cookie.essentialOnly}
            </button>
            <button
              ref={customizeButtonRef}
              type="button"
              onClick={openCookieModal}
              className="rounded-none px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#c4cad2] hover:text-white transition-colors cursor-pointer"
            >
              {dict.cookie.customize}
            </button>
          </div>
        </aside>
      )}

      {isCookieModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#021322]/80 backdrop-blur-md"
          onClick={closeCookieModal}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
            className="auth-card-panel rounded-none w-full max-w-lg p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeCookieModal}
              aria-label={dict.nav.menuClose}
              className="rounded-none absolute top-5 right-5 p-2 text-[#c4cad2] hover:text-[#f7dcb8] border border-[rgba(247,220,184,0.14)] hover:border-[rgba(247,220,184,0.38)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <h2
              id="cookie-modal-title"
              className="font-display text-3xl text-[#f7dcb8] pr-10"
            >
              {dict.cookie.modalTitle}
            </h2>
            <p className="mt-2 text-sm text-[#c4cad2]">{dict.cookie.modalDesc}</p>

            <div className="mt-6 space-y-4">
              {/* Strictly Necessary */}
              <div className="p-4 border border-[rgba(247,220,184,0.12)] bg-[#061b2c]/70 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#f7dcb8]">
                    {dict.cookie.necessaryTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#c4cad2]/85">
                    {dict.cookie.necessaryDesc}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-[#f5b8a8] border border-[rgba(245,184,168,0.28)] px-2.5 py-1">
                  {dict.cookie.alwaysActive}
                </span>
              </div>

              {/* Preferences */}
              <div className="p-4 border border-[rgba(247,220,184,0.12)] bg-[#061b2c]/70 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#f7dcb8]">
                    {dict.cookie.prefsTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#c4cad2]/85">
                    {dict.cookie.prefsDesc}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefsEnabled}
                  aria-label={dict.cookie.prefsTitle}
                  onClick={() => setPrefsEnabled((prev) => !prev)}
                  className={`rounded-none shrink-0 w-12 h-6 border relative transition-colors cursor-pointer ${
                    prefsEnabled
                      ? "bg-[#b83226] border-[#dc4e41]"
                      : "bg-[#021322] border-[rgba(247,220,184,0.25)]"
                  }`}
                >
                  <span
                    className={`block w-4 h-4 bg-[#f7dcb8] transition-transform ${
                      prefsEnabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              {/* Optional Analytics */}
              <div className="p-4 border border-[rgba(247,220,184,0.12)] bg-[#061b2c]/70 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#f7dcb8]">
                    {dict.cookie.analyticsTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#c4cad2]/85">
                    {dict.cookie.analyticsDesc}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={analyticsEnabled}
                  aria-label={dict.cookie.analyticsTitle}
                  onClick={() => setAnalyticsEnabled((prev) => !prev)}
                  className={`rounded-none shrink-0 w-12 h-6 border relative transition-colors cursor-pointer ${
                    analyticsEnabled
                      ? "bg-[#b83226] border-[#dc4e41]"
                      : "bg-[#021322] border-[rgba(247,220,184,0.25)]"
                  }`}
                >
                  <span
                    className={`block w-4 h-4 bg-[#f7dcb8] transition-transform ${
                      analyticsEnabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              {/* Optional Marketing (Off by default; zero external ad trackers) */}
              <div className="p-4 border border-[rgba(247,220,184,0.12)] bg-[#061b2c]/70 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#f7dcb8]">
                    {dict.cookie.marketingTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#c4cad2]/85">
                    {dict.cookie.marketingDesc}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={marketingEnabled}
                  aria-label={dict.cookie.marketingTitle}
                  onClick={() => setMarketingEnabled((prev) => !prev)}
                  className={`rounded-none shrink-0 w-12 h-6 border relative transition-colors cursor-pointer ${
                    marketingEnabled
                      ? "bg-[#b83226] border-[#dc4e41]"
                      : "bg-[#021322] border-[rgba(247,220,184,0.25)]"
                  }`}
                >
                  <span
                    className={`block w-4 h-4 bg-[#f7dcb8] transition-transform ${
                      marketingEnabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[rgba(247,220,184,0.12)]">
              <Link
                href="/privacy/#clause-20"
                onClick={closeCookieModal}
                className="text-xs text-[#f5b8a8] hover:text-[#f7dcb8] underline underline-offset-4 transition-colors"
              >
                {dict.cookie.policyLinkLabel}
              </Link>
              <button
                type="button"
                onClick={() =>
                  updateCookiePreferences({
                    preferences: prefsEnabled,
                    analytics: analyticsEnabled,
                    marketing: marketingEnabled,
                  })
                }
                className="button-brand-glow rounded-none px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] cursor-pointer"
              >
                {dict.cookie.savePrefs}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
