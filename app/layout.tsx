import type { Metadata, Viewport } from "next";
import { Manrope, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/* ─── Typography: Manrope + IBM Plex Sans + JetBrains Mono ─────────────
 *
 * Note: изначально планировался Space Grotesk, но у него нет кириллицы
 * в Google Fonts (только latin/latin-ext). Для русского hero нужен
 * шрифт с cyrillic subset — Manrope максимально близок по характеру
 * (геометрический grotesque с выраженной индивидуальностью).
 */

const manrope = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-space-grotesk", // сохраняем CSS-переменную
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

/* ─── Metadata ───────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: {
    default: "Валерий — веб-дизайнер",
    template: "%s · Валерий",
  },
  description:
    "Портфолио веб-дизайнера. Каждый проект — это отдельная вселенная: уникальная визуальная идентичность, а не шаблон.",
  keywords: ["web design", "веб-дизайн", "portfolio", "landing page", "UI/UX"],
  authors: [{ name: "Валерий" }],
  creator: "Валерий",
  metadataBase: new URL("https://valerii-portfolio.vercel.app"),
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title: "Валерий — веб-дизайнер",
    description:
      "Мои проекты не выглядят одинаково. Каждый лендинг — отдельная история.",
    siteName: "Валерий · Портфолио",
  },
  twitter: {
    card: "summary_large_image",
    title: "Валерий — веб-дизайнер",
    description: "Портфолио проектов, в которых каждый экран — отдельная вселенная.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#141210" },
  ],
};

/* ─── Root layout ─────────────────────────────────────────────────────── */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        {/* Skip-to-content link for keyboard users (hidden until focused) */}
        <a href="#main-content" className="skip-link">
          Перейти к содержимому
        </a>
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
