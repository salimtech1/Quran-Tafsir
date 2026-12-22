import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border-warm)] bg-[var(--bg-ivory-muted)]/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900 text-amber-300">
                <span className="font-arabic text-lg">البيان</span>
              </div>
              <span className="font-editorial text-xl font-bold text-emerald-950 dark:text-emerald-100">
                Al-Bayan Quran &amp; Tafsir
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              An authentic Islamic learning platform built to help readers move
              beyond surface reading—uniting verified Uthmani Quranic text,
              recognized translations, classical Tafsir scholarship, and practical
              daily application.
            </p>
            <p className="mt-3 text-xs text-[var(--text-secondary)]">
              Quran text sourced from Al-Quran Cloud (Uthmani script); classical
              exegeses attributed verbatim to Ibn Kathir, At-Tabari, Al-Qurtubi,
              As-Sa&apos;di, Al-Jalalayn, and Al-Wahidi.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
              Study &amp; Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/quran" className="hover:text-emerald-800 dark:hover:text-emerald-300">
                  Complete Quran (114 Surahs)
                </Link>
              </li>
              <li>
                <Link href="/tafsir" className="hover:text-emerald-800 dark:hover:text-emerald-300">
                  Classical Tafsir Explorer
                </Link>
              </li>
              <li>
                <Link href="/topics" className="hover:text-emerald-800 dark:hover:text-emerald-300">
                  Understand the Quran (Topics)
                </Link>
              </li>
              <li>
                <Link href="/daily-lessons" className="hover:text-emerald-800 dark:hover:text-emerald-300">
                  Daily Quran Lesson
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
              Platform &amp; Integrity
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/search" className="hover:text-emerald-800 dark:hover:text-emerald-300">
                  Quran Search Engine
                </Link>
              </li>
              <li>
                <Link href="/bookmarks" className="hover:text-emerald-800 dark:hover:text-emerald-300">
                  Bookmarks &amp; Saved Tafsir
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-emerald-800 dark:hover:text-emerald-300">
                  Learning Progress &amp; Profile
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-800 dark:hover:text-emerald-300">
                  Methodology &amp; Sources
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-warm)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row">
          <span>Al-Bayan Islamic Learning Platform — Verified Quran &amp; Tafsir Sources</span>
          <span>Preserving authenticity between revelation, scholarly exegesis, and reflection.</span>
        </div>
      </div>
    </footer>
  );
}
