"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Compass,
  Search,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { useApp } from "./AppProvider";

interface HomeTopic {
  id: number;
  slug: string;
  title: string;
  titleArabic: string;
  summary: string;
}

interface HomeDailyLesson {
  id: number;
  dayIndex: number;
  verseKey: string;
  title: string;
  tafsirReference: string;
  keyLesson: string;
  reflectionQuestion: string;
  verse: {
    textArabic: string;
    transliteration: string;
    textSaheeh: string;
    surahNameEnglish: string;
    surahId: number;
    numberInSurah: number;
  } | null;
}

interface FeaturedSurah {
  id: number;
  nameArabic: string;
  nameEnglish: string;
  nameTranslation: string;
  revelationType: string;
  ayahCount: number;
}

export function HomeClient({
  todayLesson,
  featuredTopics,
  featuredSurahs,
}: {
  todayLesson: HomeDailyLesson | null;
  featuredTopics: HomeTopic[];
  featuredSurahs: FeaturedSurah[];
}) {
  const { user } = useApp();
  const router = useRouter();
  const [searchInput, setSearchInput] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/search");
    }
  };

  return (
    <div className="animate-fade-slide">
      {/* Hero Section */}
      <section className="islamic-lattice-bg relative overflow-hidden border-b border-[var(--border-warm)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-600/30 bg-amber-50/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-900 dark:border-amber-400/25 dark:bg-amber-950/30 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Understand What You Recite
            </div>

            <h1 className="font-editorial mt-5 text-4xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50 sm:text-5xl lg:text-6xl">
              Read the Noble Quran with{" "}
              <span className="text-emerald-800 dark:text-emerald-400">
                Authentic Tafsir
              </span>{" "}
              &amp; Purpose
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Explore all 114 Surahs and 6,236 Ayahs alongside recognized
              translations, classical scholarship from Ibn Kathir, At-Tabari,
              Al-Qurtubi, and As-Sa&apos;di, and practical guidance for everyday
              life.
            </p>

            {/* Quick Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-2 shadow-md focus-within:border-emerald-700"
            >
              <Search className="ml-2.5 h-5 w-5 shrink-0 text-[var(--text-secondary)]" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search verse (2:255), Surah, Arabic word, or topic (patience)..."
                className="w-full bg-transparent px-2 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-medium text-amber-50 transition hover:bg-emerald-800"
              >
                Search
              </button>
            </form>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/quran"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-amber-50 shadow-sm transition hover:bg-emerald-800"
              >
                <BookOpen className="h-4 w-4" />
                Open Quran Explorer
              </Link>
              <Link
                href="/tafsir?verse=2:255"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-900/20 bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-900/5 dark:border-emerald-400/25 dark:text-emerald-200"
              >
                <BookMarked className="h-4 w-4" />
                Study Classical Tafsir
              </Link>
              <Link
                href="/topics"
                className="inline-flex items-center gap-2 rounded-xl border border-amber-700/25 bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-amber-900 transition hover:bg-amber-900/5 dark:border-amber-400/25 dark:text-amber-300"
              >
                <Compass className="h-4 w-4" />
                Explore 15 Topics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid: Continue Reading + Daily Lesson */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Today's Daily Quran Lesson */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-semibold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Today&apos;s Daily Quran Lesson
                  </span>
                  {todayLesson?.verse && (
                    <span className="text-xs font-medium text-amber-800 dark:text-amber-400">
                      {todayLesson.verse.surahNameEnglish} · {todayLesson.verseKey}
                    </span>
                  )}
                </div>

                {todayLesson && todayLesson.verse ? (
                  <>
                    <h2 className="font-editorial mt-4 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                      {todayLesson.title}
                    </h2>

                    <div className="mt-5 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory-muted)]/60 p-5">
                      <p className="font-arabic text-right text-2xl leading-[2.1] text-[var(--text-primary)] sm:text-3xl">
                        {todayLesson.verse.textArabic}
                      </p>
                      <p className="mt-2.5 text-xs italic text-[var(--text-secondary)]">
                        {todayLesson.verse.transliteration}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                        &ldquo;{todayLesson.verse.textSaheeh}&rdquo;
                      </p>
                      <p className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                        Saheeh International · {todayLesson.tafsirReference}
                      </p>
                    </div>

                    <div className="mt-4 rounded-xl border border-amber-700/20 bg-amber-50/40 p-4 dark:border-amber-500/20 dark:bg-amber-950/20">
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                        Key Lesson
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                        {todayLesson.keyLesson}
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="mt-4 text-sm text-[var(--text-secondary)]">
                    Explore daily reflections grounded in authentic Tafsir.
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-warm)] pt-4">
                <Link
                  href="/daily-lessons"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-700 dark:text-emerald-300"
                >
                  Read Full Lesson &amp; Reflection
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {todayLesson && (
                  <Link
                    href={`/tafsir?verse=${encodeURIComponent(todayLesson.verseKey)}`}
                    className="text-xs font-medium text-[var(--text-secondary)] underline hover:text-emerald-800 dark:hover:text-emerald-300"
                  >
                    Open Full Tafsir ({todayLesson.verseKey})
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Continue Reading & Authenticity Charter */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-emerald-900/20 bg-emerald-950 p-6 text-amber-50 shadow-md sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                  Continue Reading
                </span>
                <BookOpen className="h-4 w-4 text-emerald-300" />
              </div>

              {user ? (
                <>
                  <h3 className="font-editorial mt-3 text-2xl font-bold">
                    Welcome back, {user.username}
                  </h3>
                  <p className="mt-2 text-sm text-emerald-100/80">
                    Your last saved position is Surah {user.lastReadSurah}, Ayah{" "}
                    {user.lastReadAyah}.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={`/quran/${user.lastReadSurah}?ayah=${user.lastReadAyah}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-amber-300"
                    >
                      Resume Surah {user.lastReadSurah}:{user.lastReadAyah}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/profile"
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-700 px-4 py-2.5 text-sm font-medium text-emerald-100 hover:bg-emerald-900"
                    >
                      View Progress
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="font-editorial mt-3 text-2xl font-bold">
                    Track Your Quran Journey
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                    Create a personal account to bookmark verses, save Tafsir
                    explanations, track completed Surahs, and sync reading
                    preferences across sessions.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href="/quran/1"
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-amber-300"
                    >
                      Start at Al-Fatihah
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/auth"
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-700 px-4 py-2.5 text-sm font-medium text-emerald-100 hover:bg-emerald-900"
                    >
                      Create Account
                    </Link>
                  </div>
                </>
              )}
            </div>

            <div className="flex-1 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Scholarly Authenticity Commitment
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li>
                  <strong className="text-[var(--text-primary)]">
                    Verified Uthmani Text:
                  </strong>{" "}
                  All 114 Surahs and 6,236 Ayahs preserved verbatim without AI
                  modification.
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">
                    Attributed Classical Tafsir:
                  </strong>{" "}
                  Ibn Kathir, At-Tabari, Al-Qurtubi, As-Sa&apos;di, Al-Jalalayn,
                  and Al-Wahidi&apos;s Asbab al-Nuzul.
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">
                    Clear Distinction:
                  </strong>{" "}
                  Quran, classical Tafsir, and practical educational commentary
                  are always labeled separately.
                </li>
              </ul>
              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline dark:text-emerald-300"
              >
                Read our Methodology &amp; Sources
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Topics */}
      <section className="border-t border-[var(--border-warm)] bg-[var(--bg-ivory-muted)]/45 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-800 dark:text-amber-400">
                Understand the Quran
              </span>
              <h2 className="font-editorial mt-1 text-3xl font-bold text-[var(--text-primary)]">
                Featured Quranic Teachings by Topic
              </h2>
            </div>
            <Link
              href="/topics"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:underline dark:text-emerald-300"
            >
              Browse All 15 Topics
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTopics.map((topic) => (
              <Link
                key={topic.id}
                href={`/topics?slug=${encodeURIComponent(topic.slug)}`}
                className="group rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-700/40 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-emerald-800 dark:group-hover:text-emerald-300">
                    {topic.title}
                  </h3>
                  <span className="font-arabic text-xl text-amber-700 dark:text-amber-400">
                    {topic.titleArabic}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {topic.summary}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  Study verses &amp; Tafsir
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Essential Surahs Shelf */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-800 dark:text-amber-400">
              Complete Quran Explorer
            </span>
            <h2 className="font-editorial mt-1 text-3xl font-bold text-[var(--text-primary)]">
              Begin with Essential Surahs
            </h2>
          </div>
          <Link
            href="/quran"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:underline dark:text-emerald-300"
          >
            View All 114 Surahs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredSurahs.map((s) => (
            <Link
              key={s.id}
              href={`/quran/${s.id}`}
              className="group flex items-center justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-4 shadow-xs transition hover:border-emerald-700/40 hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-900/10 text-sm font-bold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300">
                  {s.id}
                </div>
                <div>
                  <div className="font-semibold text-[var(--text-primary)] group-hover:text-emerald-800 dark:group-hover:text-emerald-300">
                    {s.nameEnglish}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {s.nameTranslation} · {s.ayahCount} Ayahs
                  </div>
                </div>
              </div>
              <div className="font-arabic text-lg text-emerald-900 dark:text-emerald-300">
                {s.nameArabic.replace("سُورَةُ ", "")}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
