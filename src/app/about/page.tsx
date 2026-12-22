import React from "react";
import Link from "next/link";
import { BookMarked, BookOpen, CheckCircle2, ShieldCheck } from "lucide-react";
import { TAFSIR_SOURCES, TRANSLATION_EDITIONS } from "@/lib/quran-meta";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-slide">
      <div className="border-b border-[var(--border-warm)] pb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-800 dark:text-amber-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          Purpose, Methodology &amp; Sources
        </span>
        <h1 className="font-editorial mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          About Al-Bayan Quran &amp; Tafsir Platform
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          Al-Bayan is designed around a simple conviction: reading the Noble
          Quran reaches its fullest light when we understand what we recite,
          ground that understanding in trusted Islamic scholarship, and carry
          its teachings into everyday character and action.
        </p>
      </div>

      {/* Principles */}
      <section className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-xs">
          <BookOpen className="h-6 w-6 text-emerald-800 dark:text-emerald-300" />
          <h2 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
            Exact Quranic Text
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            All 114 Surahs and 6,236 Ayahs use the verified Uthmani script
            dataset via Al-Quran Cloud—never altered, paraphrased, or generated.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-xs">
          <BookMarked className="h-6 w-6 text-amber-700 dark:text-amber-400" />
          <h2 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
            Transparent Attribution
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Every classical and contemporary Tafsir is displayed verbatim from
            established editions with clear attribution to its author, era, and
            source compilation.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-xs">
          <CheckCircle2 className="h-6 w-6 text-emerald-700 dark:text-emerald-400" />
          <h2 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
            Clear Separation
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Revelation (Quran), revelation reports (Asbab al-Nuzul), classical
            Tafsir scholarship, and simplified educational reflections are
            distinctly labeled on every page.
          </p>
        </div>
      </section>

      {/* Tafsir Sources */}
      <section className="mt-12 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-xs sm:p-8">
        <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
          Recognized Tafsir &amp; Historical Context Sources
        </h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Historical occasions of revelation are retrieved exclusively from{" "}
          <strong>Asbab al-Nuzul</strong> by Imam &apos;Ali ibn Ahmad
          al-Wahidi (d. 468 AH). When no dedicated occasion is transmitted for a
          verse, the platform explicitly states so rather than speculating.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {TAFSIR_SOURCES.map((src) => (
            <div
              key={src.slug}
              className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)]/70 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-[var(--text-primary)]">
                  {src.name}
                </h3>
                <span className="rounded-full bg-emerald-900/10 px-2 py-0.5 text-[11px] font-medium text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300">
                  {src.language.toUpperCase()} · {src.category}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-amber-800 dark:text-amber-400">
                {src.author}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {src.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Translations */}
      <section className="mt-8 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-xs sm:p-8">
        <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
          Verified Quran Translations Available
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TRANSLATION_EDITIONS.map((ed) => (
            <div
              key={ed.id}
              className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)]/60 p-3.5"
            >
              <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
                {ed.languageLabel}
              </div>
              <div className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                {ed.translator}
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {ed.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-warm)] pt-6">
          <Link
            href="/quran"
            className="rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-amber-50 hover:bg-emerald-800"
          >
            Start Reading Quran
          </Link>
          <Link
            href="/tafsir?verse=2:255"
            className="rounded-xl border border-[var(--border-warm)] px-5 py-2.5 text-sm font-semibold hover:border-emerald-700"
          >
            Explore Tafsir Studio
          </Link>
        </div>
      </section>
    </div>
  );
}
