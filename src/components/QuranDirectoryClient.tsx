"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, CheckCircle2, Search, Sparkles } from "lucide-react";
import { useApp } from "./AppProvider";

interface SurahItem {
  id: number;
  nameArabic: string;
  nameEnglish: string;
  nameTranslation: string;
  revelationType: string;
  ayahCount: number;
}

export function QuranDirectoryClient({
  surahs,
  completedIds,
}: {
  surahs: SurahItem[];
  completedIds: number[];
}) {
  const { user } = useApp();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [revelationFilter, setRevelationFilter] = useState<
    "ALL" | "Meccan" | "Medinan"
  >("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return surahs.filter((s) => {
      if (revelationFilter !== "ALL" && s.revelationType !== revelationFilter) {
        return false;
      }
      if (!q) return true;
      return (
        String(s.id) === q ||
        s.nameEnglish.toLowerCase().includes(q) ||
        s.nameTranslation.toLowerCase().includes(q) ||
        s.nameArabic.includes(query.trim())
      );
    });
  }, [surahs, query, revelationFilter]);

  const handleQuickJump = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = query.trim().match(/^(\d{1,3}):(\d{1,3})$/);
    if (ref) {
      router.push(`/quran/${ref[1]}?ayah=${ref[2]}`);
    } else if (filtered.length === 1) {
      router.push(`/quran/${filtered[0].id}`);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      {/* Header */}
      <div className="flex flex-col gap-6 border-b border-[var(--border-warm)] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-800 dark:text-amber-400">
            <BookOpen className="h-3.5 w-3.5" />
            All 114 Surahs · 6,236 Ayahs
          </span>
          <h1 className="font-editorial mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Quran Explorer
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            Select any Surah to read exact Uthmani Arabic, transliteration,
            multiple verified translations, and expandable classical Tafsir.
          </p>
        </div>

        {user && (
          <Link
            href={`/quran/${user.lastReadSurah}?ayah=${user.lastReadAyah}`}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-amber-50 shadow-sm hover:bg-emerald-800"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            Continue {user.lastReadSurah}:{user.lastReadAyah}
          </Link>
        )}
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <form
          onSubmit={handleQuickJump}
          className="flex flex-1 items-center gap-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-card)] px-3.5 py-2 shadow-xs focus-within:border-emerald-700"
        >
          <Search className="h-4 w-4 text-[var(--text-secondary)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by Surah name, number (e.g. 18), or jump to Ayah (e.g. 2:255)..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]/70"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Clear
            </button>
          )}
        </form>

        <div className="flex items-center gap-1.5 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-1">
          {(["ALL", "Meccan", "Medinan"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setRevelationFilter(tab)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                revelationFilter === tab
                  ? "bg-emerald-900 text-amber-50"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab === "ALL" ? "All (114)" : tab === "Meccan" ? "Makki" : "Madani"}
            </button>
          ))}
        </div>
      </div>

      {/* Surah Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-10 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            No Surahs match &ldquo;{query}&rdquo;. Try searching across all verses in{" "}
            <Link
              href={`/search?q=${encodeURIComponent(query)}`}
              className="font-semibold text-emerald-800 underline dark:text-emerald-300"
            >
              Quran Search
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => {
            const isCompleted = completedIds.includes(s.id);
            return (
              <Link
                key={s.id}
                href={`/quran/${s.id}`}
                className="group flex items-center justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-700/40 hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-900/10 text-sm font-bold text-emerald-900 transition group-hover:bg-emerald-900 group-hover:text-amber-300 dark:bg-emerald-500/15 dark:text-emerald-300">
                    {s.id}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {s.nameEnglish}
                      </span>
                      {isCompleted && (
                        <CheckCircle2
                          aria-label="Completed"
                          className="h-4 w-4 text-emerald-600"
                        />
                      )}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">
                      {s.nameTranslation} · {s.ayahCount} Ayahs ·{" "}
                      {s.revelationType === "Meccan" ? "Makki" : "Madani"}
                    </div>
                  </div>
                </div>
                <div className="font-arabic text-xl text-emerald-900 dark:text-emerald-300">
                  {s.nameArabic.replace("سُورَةُ ", "")}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
