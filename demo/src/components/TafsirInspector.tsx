"use client";
import {demoFetch as fetch} from "../lib/demo-api";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookMarked,
  BookmarkCheck,
  BookmarkPlus,
  ExternalLink,
  History,
  Lightbulb,
  Loader2,
  Compass,
  ShieldCheck,
} from "lucide-react";
import { TAFSIR_SOURCES } from "@/lib/quran-meta";
import { useApp } from "./AppProvider";

interface TafsirResponse {
  verse: {
    verseKey: string;
    surahId: number;
    numberInSurah: number;
    textArabic: string;
    transliteration: string;
    translation: string;
    translator: string;
    languageLabel: string;
    juz: number;
    page: number;
  };
  surah: {
    id: number;
    nameEnglish: string;
    nameArabic: string;
    nameTranslation: string;
    revelationType: string;
  };
  context: {
    hasHistoricalReport: boolean;
    source: string;
    text: string | null;
    note: string;
  };
  tafsir: {
    source: {
      slug: string;
      name: string;
      author: string;
      era: string;
      language: "en" | "ar";
      category: string;
      description: string;
    };
    text: string | null;
    status: "available" | "missing" | "unavailable";
  };
  educational: {
    label: string;
    keyLessons: string[];
    practicalApplications: string[];
    reflectionQuestion: string | null;
    relatedVerseKeys: string[];
  };
}

export function TafsirInspector({
  verseKey,
  edition,
  compact = false,
}: {
  verseKey: string;
  edition?: string;
  compact?: boolean;
}) {
  const { user, prefs, notify } = useApp();
  const activeEdition = edition || prefs.preferredLanguage || "en.sahih";
  const [sourceSlug, setSourceSlug] = useState("en-tafisr-ibn-kathir");
  const [data, setData] = useState<TafsirResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savedTafsir, setSavedTafsir] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetch(
      `/api/tafsir?verse=${encodeURIComponent(verseKey)}&source=${encodeURIComponent(
        sourceSlug
      )}&edition=${encodeURIComponent(activeEdition)}`
    )
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to load Tafsir");
        return json as TafsirResponse;
      })
      .then((json) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Unable to load Tafsir.");
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [verseKey, sourceSlug, activeEdition]);

  const handleSaveTafsir = async () => {
    if (!user) {
      notify("Please sign in to save Tafsir explanations.", "info");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "tafsir",
          verseKey,
          tafsirSource: sourceSlug,
        }),
      });
      if (res.ok) {
        setSavedTafsir(true);
        notify(`Saved ${data?.tafsir.source.name ?? "Tafsir"} for ${verseKey}.`);
      } else {
        const j = await res.json();
        notify(j.error || "Could not save Tafsir.", "error");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className={`rounded-2xl border border-emerald-900/15 bg-[var(--bg-ivory-muted)]/65 dark:border-emerald-500/20 ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-8"
      }`}
    >
      {/* Header & Source Selector */}
      <div className="flex flex-col gap-3 border-b border-[var(--border-warm)] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-900 text-amber-300">
            <BookMarked className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-emerald-950 dark:text-emerald-200">
              Authentic Tafsir &amp; Meaning ({verseKey})
            </h4>
            <p className="text-xs text-[var(--text-secondary)]">
              Distinguishing revelation, classical scholarship, and educational lessons
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select Tafsir scholar work"
            value={sourceSlug}
            onChange={(e) => {
              setSavedTafsir(false);
              setSourceSlug(e.target.value);
            }}
            className="rounded-lg border border-[var(--border-warm)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] outline-none focus:border-emerald-700"
          >
            {TAFSIR_SOURCES.map((src) => (
              <option key={src.slug} value={src.slug}>
                {src.name} ({src.language.toUpperCase()})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleSaveTafsir}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-800/25 bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-emerald-900 transition hover:bg-emerald-900/5 dark:border-emerald-500/30 dark:text-emerald-200"
          >
            {savedTafsir ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5 text-emerald-600" />
                Saved
              </>
            ) : (
              <>
                <BookmarkPlus className="h-3.5 w-3.5" />
                Save Tafsir
              </>
            )}
          </button>

          {compact && (
            <Link
              href={`/tafsir?verse=${encodeURIComponent(verseKey)}`}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-900 px-3 py-1.5 text-xs font-medium text-amber-50 hover:bg-emerald-800"
            >
              Full Study
              <ExternalLink className="h-3 w-3" />
            </Link>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-10 text-sm text-[var(--text-secondary)]">
          <Loader2 className="h-4 w-4 animate-spin text-emerald-700" />
          Loading verified Tafsir scholarship...
        </div>
      ) : error || !data ? (
        <div className="py-6 text-sm text-red-600 dark:text-red-400">
          {error || "Unable to load Tafsir for this verse."}
        </div>
      ) : (
        <div className="mt-5 space-y-5">
          {/* 1 & 2. Verse + Translation (when not compact, show full banner) */}
          {!compact && (
            <div className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                  Surah {data.surah.nameEnglish} ({data.surah.nameTranslation}) · Ayah{" "}
                  {data.verse.numberInSurah}
                </span>
                <span>
                  {data.surah.revelationType} · Juz {data.verse.juz} · Page{" "}
                  {data.verse.page}
                </span>
              </div>
              <p
                className="font-arabic mt-4 text-right text-[var(--text-primary)] leading-[2.1]"
                style={{ fontSize: `${prefs.fontSize + 4}px` }}
              >
                {data.verse.textArabic}
              </p>
              <p className="mt-3 text-sm italic text-[var(--text-secondary)]">
                {data.verse.transliteration}
              </p>
              <div className="mt-4 border-t border-[var(--border-warm)] pt-3">
                <p className="text-base leading-relaxed text-[var(--text-primary)]">
                  {data.verse.translation}
                </p>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                  Translation ({data.verse.languageLabel}):{" "}
                  <span className="font-medium">{data.verse.translator}</span>
                </p>
              </div>
            </div>
          )}

          {/* 3. Context (Asbab al-Nuzul) */}
          <div className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
              <History className="h-3.5 w-3.5" />
              Revelation &amp; Historical Context
            </div>
            <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
              Source: {data.context.source}
            </p>
            {data.context.hasHistoricalReport && data.context.text ? (
              <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-[var(--text-primary)]">
                {data.context.text}
              </p>
            ) : (
              <p className="mt-2.5 text-sm italic leading-relaxed text-[var(--text-secondary)]">
                {data.context.note}
              </p>
            )}
          </div>

          {/* 4. Classical / Recognized Tafsir */}
          <div className="rounded-xl border border-emerald-900/15 bg-[var(--bg-card)] p-5 shadow-xs dark:border-emerald-500/20">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                Scholarly Tafsir — {data.tafsir.source.name}
              </div>
              <span className="rounded-full bg-emerald-900/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300">
                {data.tafsir.source.category} · {data.tafsir.source.era}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Attributed to: <span className="font-medium">{data.tafsir.source.author}</span>
            </p>

            {data.tafsir.status === "available" && data.tafsir.text ? (
              <div
                dir={data.tafsir.source.language === "ar" ? "rtl" : "ltr"}
                className={`mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--text-primary)] ${
                  data.tafsir.source.language === "ar"
                    ? "font-arabic text-lg leading-[2]"
                    : ""
                }`}
              >
                {data.tafsir.text}
              </div>
            ) : data.tafsir.status === "missing" ? (
              <p className="mt-3 text-sm italic text-[var(--text-secondary)]">
                The selected digital edition of {data.tafsir.source.name} has no
                separate entry for {verseKey}. This does not establish that the work
                contains no commentary on this verse. Try switching to{" "}
                <button
                  type="button"
                  onClick={() => setSourceSlug("en-al-jalalayn")}
                  className="underline font-medium text-emerald-800 dark:text-emerald-300"
                >
                  Tafsir al-Jalalayn
                </button>{" "}
                or{" "}
                <button
                  type="button"
                  onClick={() => setSourceSlug("en-tafsir-al-mukhtasar")}
                  className="underline font-medium text-emerald-800 dark:text-emerald-300"
                >
                  Al-Mukhtasar
                </button>
                .
              </p>
            ) : (
              <p role="status" className="mt-3 text-sm italic text-[var(--text-secondary)]">
                Commentary for {verseKey} could not be retrieved or verified from{" "}
                {data.tafsir.source.name}. Please try again later or select
                another edition. This is not evidence that the commentary is absent.
              </p>
            )}
          </div>

          {/* 5 & 6. Key Lessons & Practical Application (explicitly separated educational section) */}
          {(data.educational.keyLessons.length > 0 ||
            data.educational.practicalApplications.length > 0) && (
            <div className="grid gap-4 md:grid-cols-2">
              {data.educational.keyLessons.length > 0 && (
                <div className="rounded-xl border border-amber-700/20 bg-amber-50/50 p-4 dark:border-amber-500/20 dark:bg-amber-950/20">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    <Lightbulb className="h-3.5 w-3.5" />
                    Key Lessons (Educational Commentary)
                  </div>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text-primary)]">
                    {data.educational.keyLessons.map((lesson, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {data.educational.practicalApplications.length > 0 && (
                <div className="rounded-xl border border-emerald-700/20 bg-emerald-50/50 p-4 dark:border-emerald-500/20 dark:bg-emerald-950/25">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    <Compass className="h-3.5 w-3.5" />
                    Practical Everyday Application
                  </div>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text-primary)]">
                    {data.educational.practicalApplications.map((app, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {data.educational.relatedVerseKeys.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="font-medium text-[var(--text-secondary)]">
                Related Verses:
              </span>
              {data.educational.relatedVerseKeys.map((rk) => (
                <Link
                  key={rk}
                  href={`/tafsir?verse=${encodeURIComponent(rk)}`}
                  className="rounded-full border border-[var(--border-warm)] bg-[var(--bg-card)] px-2.5 py-1 font-medium text-emerald-800 transition hover:border-emerald-700 dark:text-emerald-300"
                >
                  {rk}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
