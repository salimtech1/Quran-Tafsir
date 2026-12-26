"use client";
import {demoFetch as fetch} from "../lib/demo-api";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookmarkCheck,
  BookmarkPlus,
  Calendar,
  Compass,
  HelpCircle,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  BookMarked,
} from "lucide-react";
import { useApp } from "./AppProvider";
import { TafsirInspector } from "./TafsirInspector";

interface DailyLessonItem {
  id: number;
  dayIndex: number;
  verseKey: string;
  title: string;
  tafsirReference: string;
  tafsirHighlight: string;
  keyLesson: string;
  practicalExample: string;
  reflectionQuestion: string;
  isToday: boolean;
  verse: {
    verseKey: string;
    surahId: number;
    numberInSurah: number;
    textArabic: string;
    transliteration: string;
    textSaheeh: string;
    surahNameEnglish: string;
    surahNameArabic: string;
    surahTranslation: string;
  } | null;
}

export function DailyLessonsClient({
  todayDayIndex,
  lessons,
  initialSavedIds,
}: {
  todayDayIndex: number;
  lessons: DailyLessonItem[];
  initialSavedIds: number[];
}) {
  const { user, notify } = useApp();
  const [selectedDay, setSelectedDay] = useState(todayDayIndex);
  const [savedIds, setSavedIds] = useState<Set<number>>(
    () => new Set(initialSavedIds)
  );
  const [showFullTafsir, setShowFullTafsir] = useState(false);

  const activeLesson =
    lessons.find((l) => l.dayIndex === selectedDay) ?? lessons[0];

  useEffect(() => {
    setShowFullTafsir(false);
  }, [selectedDay]);

  const handleSaveLesson = async () => {
    if (!user) {
      notify("Sign in to save daily Quran lessons to your library.", "info");
      return;
    }
    if (!activeLesson) return;

    const already = savedIds.has(activeLesson.id);
    if (already) {
      const res = await fetch(
        `/api/bookmarks?verseKey=${encodeURIComponent(
          activeLesson.verseKey
        )}&type=daily_lesson`,
        { method: "DELETE" }
      );
      if (res.ok) {
        setSavedIds((prev) => {
          const next = new Set(prev);
          next.delete(activeLesson.id);
          return next;
        });
        notify("Removed daily lesson from saved list.", "info");
      }
      return;
    }

    const res = await fetch("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "daily_lesson",
        verseKey: activeLesson.verseKey,
        dailyLessonId: activeLesson.id,
      }),
    });
    if (res.ok) {
      setSavedIds((prev) => new Set(prev).add(activeLesson.id));
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "log_history",
          activityType: "daily_lesson",
          reference: activeLesson.verseKey,
          title: `Saved Daily Lesson: ${activeLesson.title}`,
        }),
      }).catch(() => {});
      notify(`Saved Daily Lesson: "${activeLesson.title}"`);
    }
  };

  if (!activeLesson || !activeLesson.verse) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-[var(--text-secondary)]">
        No daily lessons available yet.
      </div>
    );
  }

  const isSaved = savedIds.has(activeLesson.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      <div className="flex flex-col gap-4 border-b border-[var(--border-warm)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-800 dark:text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />
            One Verse · One Authentic Reflection Every Day
          </span>
          <h1 className="font-editorial mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Daily Quran Lesson
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            Concise, meaningful daily study connecting the Quranic text,
            classical Tafsir scholarship, and real-world reflection.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSelectedDay(todayDayIndex)}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border-warm)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-emerald-900 hover:border-emerald-700 dark:text-emerald-200"
        >
          <Calendar className="h-4 w-4" />
          Jump to Today (Day {todayDayIndex})
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Main Lesson Card */}
        <section className="lg:col-span-8">
          <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-900 px-3 py-1 text-xs font-semibold text-amber-50">
                  {activeLesson.isToday
                    ? `Today's Lesson · Day ${activeLesson.dayIndex}`
                    : `Archive · Day ${activeLesson.dayIndex}`}
                </span>
                <span className="text-xs font-medium text-amber-800 dark:text-amber-400">
                  Surah {activeLesson.verse.surahNameEnglish} ({activeLesson.verseKey})
                </span>
              </div>

              <button
                type="button"
                onClick={handleSaveLesson}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  isSaved
                    ? "bg-emerald-900 text-amber-50"
                    : "border border-[var(--border-warm)] bg-[var(--bg-ivory)] text-[var(--text-primary)] hover:border-emerald-700"
                }`}
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck className="h-4 w-4 text-amber-300" />
                    Lesson Saved
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="h-4 w-4" />
                    Save Lesson
                  </>
                )}
              </button>
            </div>

            <h2 className="font-editorial mt-4 text-3xl font-bold text-[var(--text-primary)]">
              {activeLesson.title}
            </h2>

            {/* Verse Box */}
            <div className="islamic-lattice-bg mt-6 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-ivory-muted)]/60 p-6">
              <p className="font-arabic text-right text-3xl leading-[2.2] text-[var(--text-primary)]">
                {activeLesson.verse.textArabic}
              </p>
              <p className="mt-3 text-sm italic text-[var(--text-secondary)]">
                {activeLesson.verse.transliteration}
              </p>
              <div className="mt-4 border-t border-[var(--border-warm)] pt-3.5">
                <p className="text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
                  &ldquo;{activeLesson.verse.textSaheeh}&rdquo;
                </p>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                  Saheeh International ·{" "}
                  <Link
                    href={`/quran/${activeLesson.verse.surahId}?ayah=${activeLesson.verse.numberInSurah}`}
                    className="font-medium text-emerald-800 underline dark:text-emerald-300"
                  >
                    Read in Surah Context
                  </Link>
                </p>
              </div>
            </div>

            {/* Authentic Tafsir Highlight */}
            <div className="mt-6 rounded-xl border border-emerald-900/15 bg-[var(--bg-ivory)]/80 p-5 dark:border-emerald-500/20">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                Authentic Tafsir ({activeLesson.tafsirReference})
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                {activeLesson.tafsirHighlight}
              </p>
              <button
                type="button"
                onClick={() => setShowFullTafsir((v) => !v)}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline dark:text-emerald-300"
              >
                <BookMarked className="h-3.5 w-3.5" />
                {showFullTafsir
                  ? "Hide Full Classical Tafsir"
                  : "Read Verbatim Classical Tafsir (Ibn Kathir / Al-Jalalayn / At-Tabari)"}
              </button>
            </div>

            {showFullTafsir && (
              <div className="mt-4">
                <TafsirInspector verseKey={activeLesson.verseKey} compact />
              </div>
            )}

            {/* Lesson, Example, Reflection */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-amber-700/20 bg-amber-50/45 p-5 dark:border-amber-500/20 dark:bg-amber-950/20">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                  <Lightbulb className="h-4 w-4" />
                  Important Lesson
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {activeLesson.keyLesson}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-700/20 bg-emerald-50/45 p-5 dark:border-emerald-500/20 dark:bg-emerald-950/25">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  <Compass className="h-4 w-4" />
                  Practical Example
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {activeLesson.practicalExample}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory-muted)]/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-300">
                <HelpCircle className="h-4 w-4" />
                Personal Reflection Question
              </div>
              <p className="font-editorial mt-2 text-xl font-semibold text-[var(--text-primary)]">
                {activeLesson.reflectionQuestion}
              </p>
            </div>
          </div>
        </section>

        {/* Right Archive Sidebar */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-4 shadow-xs">
            <div className="px-2 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Revisit All 30 Daily Lessons
            </div>
            <div className="mt-2 max-h-[640px] space-y-1.5 overflow-y-auto pr-1">
              {lessons.map((l) => {
                const active = l.dayIndex === selectedDay;
                const saved = savedIds.has(l.id);
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setSelectedDay(l.dayIndex)}
                    className={`w-full rounded-xl p-3 text-left transition ${
                      active
                        ? "bg-emerald-900 text-amber-50 shadow-xs"
                        : "border border-transparent hover:border-[var(--border-warm)] hover:bg-[var(--bg-ivory-muted)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className={
                          active ? "text-amber-300 font-semibold" : "text-amber-700 dark:text-amber-400 font-semibold"
                        }
                      >
                        {l.isToday ? `Day ${l.dayIndex} · Today` : `Day ${l.dayIndex}`}
                      </span>
                      <span className={active ? "text-emerald-200" : "text-[var(--text-secondary)]"}>
                        {l.verseKey} {saved ? "· Saved" : ""}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-medium">{l.title}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
