"use client";

import Link from "next/link";
import { blogPath, useI18n } from "@/lib/i18n";
import { useSession } from "@/lib/session";

export function Footer() {
  const { locale, dict } = useI18n();
  const { openCookieModal } = useSession();

  return (
    <footer className="bg-[#021322] border-t border-[rgba(247,220,184,0.12)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] gap-12">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <circle
                  cx="14"
                  cy="14"
                  r="12.5"
                  stroke="#f7dcb8"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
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
              <span className="font-display text-xl tracking-[0.2em] uppercase text-[#f7dcb8] group-hover:text-white transition-colors">
                AETHER ARCANA
              </span>
            </Link>

            <p className="font-display text-2xl text-[#f7dcb8]/90">
              {dict.footer.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#c4cad2]/85 max-w-md">
              {dict.footer.brandNote}
            </p>
          </div>

          {/* Column 1: Explore */}
          <div className="space-y-4">
            <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-[#f5b8a8]">
              {dict.footer.exploreTitle}
            </h2>
            <ul className="space-y-3 text-sm text-[#c4cad2]">
              <li>
                <Link href="/" className="hover:text-[#f7dcb8] transition-colors">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/pricing/" className="hover:text-[#f7dcb8] transition-colors">
                  {dict.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/reading/" className="hover:text-[#f7dcb8] transition-colors">
                  {dict.nav.reading}
                </Link>
              </li>
              <li>
                <Link href={blogPath(locale)} className="hover:text-[#f7dcb8] transition-colors">
                  {dict.nav.blog}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Governance */}
          <div className="space-y-4">
            <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-[#f5b8a8]">
              {dict.footer.legalTitle}
            </h2>
            <ul className="space-y-3 text-sm text-[#c4cad2]">
              <li>
                <Link href="/about/" className="hover:text-[#f7dcb8] transition-colors">
                  {dict.footer.aboutLink}
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="hover:text-[#f7dcb8] transition-colors">
                  {dict.footer.termsLink}
                </Link>
              </li>
              <li>
                <Link href="/privacy/" className="hover:text-[#f7dcb8] transition-colors">
                  {dict.footer.privacyLink}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookieModal}
                  className="rounded-none text-left text-sm text-[#c4cad2] hover:text-[#f7dcb8] transition-colors cursor-pointer"
                >
                  {dict.footer.cookieSettingsBtn}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-[#f5b8a8]">
              {dict.footer.contactTitle}
            </h2>
            <p className="text-sm">
              <a
                href="mailto:hello@aether-arcana.studio"
                className="text-[#f7dcb8] hover:text-white transition-colors sm:whitespace-nowrap lg:whitespace-nowrap"
              >
                {dict.footer.contactEmail}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer Strip */}
        <div className="mt-14 pt-8 border-t border-[rgba(247,220,184,0.08)] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#c4cad2]/70">
          <p>{dict.footer.copyright}</p>
          <p className="max-w-xl md:text-right">{dict.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
