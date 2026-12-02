import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/lib/i18n";
import { MotionReducedConfig, SessionProvider } from "@/lib/session";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";

export const metadata: Metadata = {
  metadataBase: new URL("https://aether-arcana-tarot.pages.dev"),
  title: "Aether Arcana — Cosmic Tarot & Quiet Self-Reflection",
  description:
    "A calm nocturnal tarot sanctuary across all 22 Major Arcana. Draw upright and reversed spreads interactively in Thai, English, and Traditional Chinese.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Aether Arcana — Cosmic Tarot & Quiet Self-Reflection",
    description:
      "A calm nocturnal tarot sanctuary across all 22 Major Arcana. Draw upright and reversed spreads interactively in Thai, English, and Traditional Chinese.",
    images: ["/images/og-cover.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="dark">
      <body>
        <MotionReducedConfig>
          <LocaleProvider>
            <SessionProvider>
              <Navbar />
              <main className="min-h-screen">{children}</main>
              <Footer />
              <CookieConsent />
            </SessionProvider>
          </LocaleProvider>
        </MotionReducedConfig>
      </body>
    </html>
  );
}
