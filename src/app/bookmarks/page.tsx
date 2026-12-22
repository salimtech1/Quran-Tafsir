"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  Bookmark,
  Loader2,
  Sparkles,
  Trash2,
  Lock,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { TAFSIR_SOURCES } from "@/lib/quran-meta";

interface BookmarkItem {
  id: number;
  type: "ayah" | "tafsir" | "daily_lesson";
  verseKey: string;
  tafsirSource: string | null;
  dailyLessonId: number | null;
  note: string | null;
  createdAt: string;
  verse: {
    verseKey: string;
    surahId: number;
    numberInSurah: number;
    textArabic: string;
    transliteration: string;
    textSaheeh: string;
    surahNameEnglish: string;
    surahNameArabic: string;
  } | null;
  dailyLesson: {
    id: number;
    dayIndex: number;
    title: string;
    keyLesson: string;
  } | null;
}

export default function BookmarksPage() {
  const { user, authLoading, notify } = useApp();
  const [items, setItems] = useState<BookmarkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"all" | "ayah" | "tafsir" | "daily_lesson">(
    "all"
  );

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }
    fetch("/api/bookmarks")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.bookmarks)) setItems(data.bookmarks);
      })
      .finally(() => setLoading(false));
  }, [user, authLoading]);

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/bookmarks?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((b) => b.id !== id));
      notify("Bookmark removed.", "info");
    }
  };

  if (!authLoading && !user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center animate-fade-slide">
        <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-10 shadow-sm">
          <Lock className="mx-auto h-10 w-10 text-emerald-800/50 dark:text-emerald-300/50" />
          <h1 className="font-editorial mt-4 text-3xl font-bold text-[var(--text-primary)]">
            Your Personal Study Bookmarks
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            Sign in or create an account to save Ayahs, classical Tafsir
            explanations, and Daily Quran Lessons across sessions.
          </p>
          <Link
            href="/auth"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-semibold text-amber-50 hover:bg-emerald-800"
          >
            Sign In / Create Account
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  const filtered =
    tab === "all" ? items : items.filter((b) => b.type === tab);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      <div className="border-b border-[var(--border-warm)] pb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-800 dark:text-amber-400">
          <Bookmark className="h-3.5 w-3.5" />
          Saved Library
        </span>
        <h1 className="font-editorial mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Bookmarks &amp; Saved Explanations
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Revisit your bookmarked Ayahs, saved classical Tafsir studies, and
          daily reflections.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: "all", label: `All (${items.length})` },
            {
              id: "ayah",
              label: `Ayahs (${items.filter((i) => i.type === "ayah").length})`,
            },
            {
              id: "tafsir",
              label: `Tafsir (${items.filter((i) => i.type === "tafsir").length})`,
            },
            {
              id: "daily_lesson",
              label: `Daily Lessons (${
                items.filter((i) => i.type === "daily_lesson").length
              })`,
            },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() =>
                setTab(t.id as "all" | "ayah" | "tafsir" | "daily_lesson")
              }
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                tab === t.id
                  ? "bg-emerald-900 text-amber-50"
                  : "border border-[var(--border-warm)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-20 text-sm text-[var(--text-secondary)]">
          <Loader2 className="h-4 w-4 animate-spin text-emerald-700" />
          Loading your saved items...
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-10 text-center">
          <Bookmark className="mx-auto h-9 w-9 text-emerald-800/35" />
          <h2 className="font-editorial mt-3 text-2xl font-semibold text-[var(--text-primary)]">
            No saved items yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            While reading the Quran, studying Tafsir, or reflecting on a Daily
            Lesson, click Save to collect verses here.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              href="/quran"
              className="rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-amber-50"
            >
              Explore Quran
            </Link>
            <Link
              href="/daily-lessons"
              className="rounded-xl border border-[var(--border-warm)] px-4 py-2 text-xs font-semibold"
            >
              Daily Lesson
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((item) => {
            const tafsirMeta = item.tafsirSource
              ? TAFSIR_SOURCES.find((s) => s.slug === item.tafsirSource)
              : null;
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-5 shadow-xs sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-warm)]/70 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-900/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300">
                      {item.type === "tafsir" ? (
                        <BookMarked className="h-3 w-3" />
                      ) : item.type === "daily_lesson" ? (
                        <Sparkles className="h-3 w-3" />
                      ) : (
                        <Bookmark className="h-3 w-3" />
                      )}
                      {item.type === "tafsir"
                        ? `Saved Tafsir · ${tafsirMeta?.name ?? item.tafsirSource}`
                        : item.type === "daily_lesson"
                        ? `Daily Lesson · Day ${item.dailyLesson?.dayIndex ?? ""}`
                        : "Bookmarked Ayah"}
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-secondary)]">
                      {item.verse?.surahNameEnglish} ({item.verseKey})
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/tafsir?verse=${encodeURIComponent(item.verseKey)}`}
                      className="rounded-lg bg-emerald-900 px-3 py-1 text-xs font-medium text-amber-50 hover:bg-emerald-800"
                    >
                      Open Tafsir
                    </Link>
                    {item.verse && (
                      <Link
                        href={`/quran/${item.verse.surahId}?ayah=${item.verse.numberInSurah}`}
                        className="rounded-lg border border-[var(--border-warm)] px-3 py-1 text-xs font-medium hover:border-emerald-700"
                      >
                        Open Surah
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label="Delete bookmark"
                      className="rounded-lg border border-[var(--border-warm)] p-1.5 text-[var(--text-secondary)] hover:border-red-400 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {item.dailyLesson && (
                  <div className="mt-3 rounded-xl bg-amber-50/50 p-3.5 dark:bg-amber-950/20">
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {item.dailyLesson.title}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {item.dailyLesson.keyLesson}
                    </p>
                  </div>
                )}

                {item.verse && (
                  <>
                    <p className="font-arabic mt-4 text-right text-2xl leading-[2.1] text-[var(--text-primary)]">
                      {item.verse.textArabic}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
                      {item.verse.textSaheeh}
                    </p>
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
