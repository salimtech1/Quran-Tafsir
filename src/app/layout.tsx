import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Amiri, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-editorial",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al-Bayan | Quran Tafsir & Islamic Learning Platform",
  description:
    "Read the entire Noble Quran, study authentic classical Tafsir (Ibn Kathir, At-Tabari, Al-Qurtubi, As-Sa'di), explore thematic teachings, and apply Quranic guidance daily.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${cormorant.variable} ${amiri.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased selection:bg-emerald-900/20 selection:text-emerald-950 dark:selection:bg-emerald-400/20 dark:selection:text-emerald-100">
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
