"use client";
import {demoFetch as fetch} from "../lib/demo-api";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Compass,
  Loader2,
  Search,
} from "lucide-react";
import { TafsirInspector } from "./TafsirInspector";

interface SearchResultSurah {
  id: number;
  nameArabic: string;
  nameEnglish: string;
  nameTranslation: string;
  revelationType: string;
  ayahCount: number;
}

interface SearchResultTopic {
  id: number;
  slug: string;
  title: string;
  titleArabic: string;
  summary: string;
}

interface SearchResultAyah {
  id: number;
  surahId: number;
  numberInSurah: number;
  verseKey: string;
  textArabic: string;
  transliteration: string;
  textSaheeh: string;
  surahNameEnglish: string;
  surahNameArabic: string;
  surahTranslation: string;
}

const SUGGESTIONS = [
  "2:255",
  "patience",
  "gratitude",
  "mercy",
  "الله",
  "الصبر",
  "Al-Kahf",
  "forgiveness",
];

export function SearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQ);
  const [filterType, setFilterType] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{
    query: string;
    surahs: SearchResultSurah[];
    topics: SearchResultTopic[];
    ayahs: SearchResultAyah[];
  }>({ query: "", surahs: [], topics: [], ayahs: [] });
  const [openTafsirKey, setOpenTafsirKey] = useState<string | null>(null);

  const runSearch = useCallback(async (q: string, type: string) => {
    const trimmed = q.trim();
    if (!trimmed) {
      setResults({ query: "", surahs: [], topics: [], ayahs: [] });
      return;
    }
    setLoading(true);
    setOpenTafsirKey(null);
    try {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(trimmed)}&type=${encodeURIComponent(
          type
        )}`
      );
      if (res.ok) {
        const data = await res.json();
        setResults(data);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialQ) {
      setQuery(initialQ);
      runSearch(initialQ, filterType);
    }
  }, [initialQ, filterType, runSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.replace(
      trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search",
      { scroll: false }
    );
    runSearch(trimmed, filterType);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      <div className="border-b border-[var(--border-warm)] pb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-800 dark:text-amber-400">
          <Search className="h-3.5 w-3.5" />
          Quran-Wide Search Engine
        </span>
        <h1 className="font-editorial mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Search the Quran &amp; Tafsir
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          Search across all 6,236 Ayahs by Arabic words (with or without
          diacritics), English translations, Surah names, thematic topics, or
          exact verse references like <code className="font-semibold">2:255</code>.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 flex items-center gap-2 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-2 shadow-sm focus-within:border-emerald-700"
        >
          <Search className="ml-2.5 h-5 w-5 text-[var(--text-secondary)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try '2:255', 'patience', 'الصبر', 'Al-Mulk', or 'forgiveness'..."
            className="w-full bg-transparent px-2 py-2 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]/70"
          />
          <button
            type="submit"
            className="rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-amber-50 hover:bg-emerald-800"
          >
            Search
          </button>
        </form>

        {/* Filter Chips */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All Results" },
              { id: "reference", label: "Ayah Reference" },
              { id: "arabic", label: "Arabic Text" },
              { id: "translation", label: "English Translation" },
              { id: "surah", label: "Surah Names" },
              { id: "topic", label: "Topics" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilterType(tab.id);
                  if (query.trim()) runSearch(query, tab.id);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  filterType === tab.id
                    ? "bg-emerald-900 text-amber-50"
                    : "border border-[var(--border-warm)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[var(--text-secondary)]">Try:</span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setQuery(s);
                  router.replace(`/search?q=${encodeURIComponent(s)}`, {
                    scroll: false,
                  });
                  runSearch(s, filterType);
                }}
                className="rounded-full border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-2.5 py-0.5 text-xs font-medium text-emerald-900 hover:border-emerald-700 dark:text-emerald-300"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex items-center justify-center gap-2 py-20 text-sm text-[var(--text-secondary)]">
          <Loader2 className="h-5 w-5 animate-spin text-emerald-700" />
          Searching across 6,236 Ayahs...
        </div>
      ) : !results.query ? (
        <div className="mt-10 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-10 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-emerald-800/40 dark:text-emerald-300/40" />
          <h2 className="font-editorial mt-3 text-2xl font-semibold text-[var(--text-primary)]">
            Enter a word, verse reference, or theme
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            Search in English or Arabic—diacritics are normalized automatically
            so words like &ldquo;الرحمن&rdquo; or &ldquo;صبر&rdquo; match exact
            Uthmani script seamlessly.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {/* Matched Topics */}
          {results.topics.length > 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                <Compass className="h-4 w-4" />
                Matching Topics ({results.topics.length})
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {results.topics.map((t) => (
                  <Link
                    key={t.id}
                    href={`/topics?slug=${encodeURIComponent(t.slug)}`}
                    className="flex items-center justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-4 hover:border-emerald-700"
                  >
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">
                        {t.title}
                      </div>
                      <div className="mt-1 text-xs text-[var(--text-secondary)]">
                        {t.summary}
                      </div>
                    </div>
                    <span className="font-arabic ml-3 text-xl text-amber-700 dark:text-amber-400">
                      {t.titleArabic}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Matched Surahs */}
          {results.surahs.length > 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                <BookOpen className="h-4 w-4" />
                Matching Surahs ({results.surahs.length})
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.surahs.map((s) => (
                  <Link
                    key={s.id}
                    href={`/quran/${s.id}`}
                    className="flex items-center justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-4 hover:border-emerald-700"
                  >
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">
                        {s.id}. {s.nameEnglish}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {s.nameTranslation} · {s.ayahCount} Ayahs
                      </div>
                    </div>
                    <span className="font-arabic text-xl text-emerald-900 dark:text-emerald-300">
                      {s.nameArabic.replace("سُورَةُ ", "")}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Matched Ayahs */}
          <div>
            <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              <BookMarked className="h-4 w-4" />
              Matching Verses ({results.ayahs.length}
              {results.ayahs.length === 40 ? "+" : ""})
            </h2>

            {results.ayahs.length === 0 &&
            results.surahs.length === 0 &&
            results.topics.length === 0 ? (
              <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-8 text-center text-sm text-[var(--text-secondary)]">
                No verses, Surahs, or topics matched &ldquo;{results.query}&rdquo;.
                Try another keyword or a verse reference like 2:255.
              </div>
            ) : (
              <div className="space-y-4">
                {results.ayahs.map((a) => {
                  const isOpen = openTafsirKey === a.verseKey;
                  return (
                    <article
                      key={a.id}
                      className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-5 shadow-xs sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-warm)]/70 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-emerald-900/10 px-2.5 py-1 text-xs font-bold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300">
                            {a.verseKey}
                          </span>
                          <span className="text-xs font-medium text-[var(--text-secondary)]">
                            Surah {a.surahNameEnglish} ({a.surahTranslation})
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/quran/${a.surahId}?ayah=${a.numberInSurah}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-warm)] px-2.5 py-1 text-xs font-medium hover:border-emerald-700"
                          >
                            Read in Surah
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenTafsirKey((prev) =>
                                prev === a.verseKey ? null : a.verseKey
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-900 px-3 py-1 text-xs font-medium text-amber-50 hover:bg-emerald-800"
                          >
                            <BookMarked className="h-3.5 w-3.5" />
                            {isOpen ? "Hide Tafsir" : "View Tafsir"}
                          </button>
                        </div>
                      </div>

                      <p className="font-arabic mt-4 text-right text-2xl leading-[2.1] text-[var(--text-primary)]">
                        {a.textArabic}
                      </p>
                      <p className="mt-2 text-xs italic text-[var(--text-secondary)]">
                        {a.transliteration}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-[var(--text-primary)]">
                        {a.textSaheeh}
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                        Saheeh International
                      </p>

                      {isOpen && (
                        <div className="mt-5">
                          <TafsirInspector verseKey={a.verseKey} compact />
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
