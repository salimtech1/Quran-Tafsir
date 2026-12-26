"use client";
import {demoFetch as fetch} from "../lib/demo-api";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Loader2,
  MapPin,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { TRANSLATION_EDITIONS } from "@/lib/quran-meta";
import { DisplayMode, LineSpacing, useApp } from "./AppProvider";
import { TafsirInspector } from "./TafsirInspector";

interface SurahMeta {
  id: number;
  nameArabic: string;
  nameEnglish: string;
  nameTranslation: string;
  revelationType: string;
  ayahCount: number;
  introduction: string;
}

interface AyahItem {
  id: number;
  surahId: number;
  numberInSurah: number;
  verseKey: string;
  textArabic: string;
  transliteration: string;
  translation: string;
  juz: number;
  page: number;
  hizbQuarter: number;
  sajda: boolean;
}

const DISPLAY_MODES: Array<{ id: DisplayMode; label: string }> = [
  { id: "arabic_only", label: "Arabic Only" },
  { id: "arabic_transliteration", label: "Arabic + Transliteration" },
  { id: "arabic_translation", label: "Arabic + Translation" },
  { id: "arabic_translation_tafsir", label: "Arabic + Translation + Tafsir" },
];

const PAGE_SIZE = 40;

export function SurahReaderClient({
  initialSurah,
  initialAyahs,
  bismillah,
  initialAyahFocus,
  initialCompleted,
  initialBookmarkedKeys,
}: {
  initialSurah: SurahMeta;
  initialAyahs: AyahItem[];
  bismillah: string | null;
  initialAyahFocus: number | null;
  initialCompleted: boolean;
  initialBookmarkedKeys: string[];
}) {
  const { user, prefs, updatePrefs, notify } = useApp();
  const [ayahs, setAyahs] = useState<AyahItem[]>(initialAyahs);
  const [loadingEdition, setLoadingEdition] = useState(false);
  const [expandedTafsir, setExpandedTafsir] = useState<Record<string, boolean>>(
    {}
  );
  const [showIntro, setShowIntro] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const [completed, setCompleted] = useState(initialCompleted);
  const [bookmarked, setBookmarked] = useState<Set<string>>(
    () => new Set(initialBookmarkedKeys)
  );
  const [keywordFilter, setKeywordFilter] = useState("");
  const [jumpAyah, setJumpAyah] = useState(
    initialAyahFocus ? String(initialAyahFocus) : ""
  );

  const [currentPage, setCurrentPage] = useState(() => {
    if (initialAyahFocus && initialAyahFocus > 1) {
      return Math.ceil(initialAyahFocus / PAGE_SIZE);
    }
    return 1;
  });

  // Sync preferred translation edition when user preference differs from default en.sahih
  useEffect(() => {
    const edition = prefs.preferredLanguage || "en.sahih";
    if (edition === "en.sahih") {
      setAyahs(initialAyahs);
      return;
    }
    let active = true;
    setLoadingEdition(true);
    fetch(
      `/api/surahs/${initialSurah.id}?edition=${encodeURIComponent(edition)}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.ayahs)) {
          setAyahs(data.ayahs);
        }
      })
      .finally(() => {
        if (active) setLoadingEdition(false);
      });
    return () => {
      active = false;
    };
  }, [prefs.preferredLanguage, initialSurah.id, initialAyahs]);

  // Scroll to focused ayah if provided
  useEffect(() => {
    if (initialAyahFocus) {
      const target = document.getElementById(
        `ayah-${initialSurah.id}-${initialAyahFocus}`
      );
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 180);
      }
    }
  }, [initialAyahFocus, initialSurah.id, currentPage]);

  const editionMeta = useMemo(
    () =>
      TRANSLATION_EDITIONS.find((e) => e.id === prefs.preferredLanguage) ??
      TRANSLATION_EDITIONS[0],
    [prefs.preferredLanguage]
  );

  const filteredAyahs = useMemo(() => {
    const q = keywordFilter.trim().toLowerCase();
    if (!q) return ayahs;
    return ayahs.filter(
      (a) =>
        a.translation.toLowerCase().includes(q) ||
        a.transliteration.toLowerCase().includes(q) ||
        a.textArabic.includes(keywordFilter.trim()) ||
        String(a.numberInSurah) === q
    );
  }, [ayahs, keywordFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredAyahs.length / PAGE_SIZE));
  const visibleAyahs = useMemo(() => {
    if (keywordFilter.trim()) return filteredAyahs;
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredAyahs.slice(start, start + PAGE_SIZE);
  }, [filteredAyahs, currentPage, keywordFilter]);

  const handleJumpAyah = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(jumpAyah);
    if (!Number.isInteger(num) || num < 1 || num > initialSurah.ayahCount) {
      notify(
        `Enter an Ayah between 1 and ${initialSurah.ayahCount}.`,
        "error"
      );
      return;
    }
    setKeywordFilter("");
    const targetPage = Math.ceil(num / PAGE_SIZE);
    setCurrentPage(targetPage);
    setTimeout(() => {
      document
        .getElementById(`ayah-${initialSurah.id}-${num}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const handleBookmarkAyah = async (verseKey: string) => {
    if (!user) {
      notify("Sign in to bookmark Ayahs to your personal library.", "info");
      return;
    }
    const isSaved = bookmarked.has(verseKey);
    if (isSaved) {
      const res = await fetch(
        `/api/bookmarks?verseKey=${encodeURIComponent(verseKey)}&type=ayah`,
        { method: "DELETE" }
      );
      if (res.ok) {
        setBookmarked((prev) => {
          const next = new Set(prev);
          next.delete(verseKey);
          return next;
        });
        notify(`Removed bookmark for ${verseKey}.`, "info");
      }
    } else {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "ayah", verseKey }),
      });
      if (res.ok) {
        setBookmarked((prev) => new Set(prev).add(verseKey));
        notify(`Bookmarked Ayah ${verseKey}.`);
      }
    }
  };

  const handleSetLastRead = async (ayahNumber: number) => {
    if (!user) {
      notify("Sign in to save your reading position across sessions.", "info");
      return;
    }
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_last_read",
        surahId: initialSurah.id,
        ayahNumber,
      }),
    });
    if (res.ok) {
      notify(`Saved reading position: ${initialSurah.id}:${ayahNumber}`);
    }
  };

  const handleToggleSurahComplete = async () => {
    if (!user) {
      notify("Sign in to track completed Surahs.", "info");
      return;
    }
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "toggle_complete_surah",
        surahId: initialSurah.id,
      }),
    });
    if (res.ok) {
      const j = await res.json();
      setCompleted(Boolean(j.completed));
      notify(
        j.completed
          ? `Marked Surah ${initialSurah.nameEnglish} as completed!`
          : `Unmarked Surah ${initialSurah.nameEnglish}.`,
        j.completed ? "success" : "info"
      );
    }
  };

  const arabicLeadingClass =
    prefs.lineSpacing === "compact"
      ? "leading-[1.8]"
      : prefs.lineSpacing === "normal"
      ? "leading-[2.05]"
      : "leading-[2.35]";

  const englishLeadingClass =
    prefs.lineSpacing === "compact"
      ? "leading-normal"
      : prefs.lineSpacing === "normal"
      ? "leading-relaxed"
      : "leading-loose";

  const showTranslit =
    prefs.displayMode === "arabic_transliteration" ||
    prefs.displayMode === "arabic_translation_tafsir";
  const showTranslation =
    prefs.displayMode === "arabic_translation" ||
    prefs.displayMode === "arabic_translation_tafsir";
  const forceTafsirOpen = prefs.displayMode === "arabic_translation_tafsir";

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-slide">
      {/* Top Breadcrumb + Prev/Next */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-[var(--text-secondary)]">
        <Link
          href="/quran"
          className="inline-flex items-center gap-1.5 hover:text-emerald-800 dark:hover:text-emerald-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All 114 Surahs
        </Link>
        <div className="flex items-center gap-2">
          {initialSurah.id > 1 && (
            <Link
              href={`/quran/${initialSurah.id - 1}`}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-warm)] bg-[var(--bg-card)] px-3 py-1.5 hover:border-emerald-700"
            >
              <ArrowLeft className="h-3 w-3" />
              Surah {initialSurah.id - 1}
            </Link>
          )}
          {initialSurah.id < 114 && (
            <Link
              href={`/quran/${initialSurah.id + 1}`}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-warm)] bg-[var(--bg-card)] px-3 py-1.5 hover:border-emerald-700"
            >
              Surah {initialSurah.id + 1}
              <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      </div>

      {/* Surah Header Banner */}
      <section className="islamic-lattice-bg mt-4 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-900 px-3 py-0.5 text-xs font-semibold text-amber-50">
                Surah {initialSurah.id}
              </span>
              <span className="rounded-full border border-amber-700/25 bg-amber-50/70 px-3 py-0.5 text-xs font-semibold text-amber-900 dark:border-amber-400/25 dark:bg-amber-950/30 dark:text-amber-300">
                {initialSurah.revelationType === "Meccan"
                  ? "Makki Revelation"
                  : "Madani Revelation"}
              </span>
              <span className="text-xs text-[var(--text-secondary)]">
                {initialSurah.ayahCount} Ayahs
              </span>
            </div>

            <h1 className="font-editorial mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              {initialSurah.nameEnglish}{" "}
              <span className="font-normal text-[var(--text-secondary)]">
                ({initialSurah.nameTranslation})
              </span>
            </h1>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <div className="font-arabic text-3xl text-emerald-900 dark:text-emerald-300 sm:text-4xl">
              {initialSurah.nameArabic}
            </div>
            <button
              type="button"
              onClick={handleToggleSurahComplete}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                completed
                  ? "bg-emerald-900 text-amber-50"
                  : "border border-[var(--border-warm)] bg-[var(--bg-ivory)] text-[var(--text-primary)] hover:border-emerald-700"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {completed ? "Surah Completed" : "Mark Surah Completed"}
            </button>
          </div>
        </div>

        {/* Surah Background & Intro */}
        <div className="mt-5 border-t border-[var(--border-warm)] pt-4">
          <button
            type="button"
            onClick={() => setShowIntro((v) => !v)}
            className="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300"
          >
            <span>Surah Introduction &amp; Background</span>
            {showIntro ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {showIntro && (
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {initialSurah.introduction}
            </p>
          )}
        </div>
      </section>

      {/* Sticky Reading Controls Bar */}
      <section className="sticky top-[65px] z-30 mt-5 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)]/95 p-3.5 shadow-sm backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Independent View Mode Toggles */}
          <div className="flex flex-wrap items-center gap-1.5">
            {DISPLAY_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => updatePrefs({ displayMode: m.id })}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  prefs.displayMode === m.id
                    ? "bg-emerald-900 text-amber-50 shadow-xs"
                    : "bg-[var(--bg-ivory-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Translation Selector */}
            <select
              aria-label="Translation edition"
              value={prefs.preferredLanguage}
              onChange={(e) =>
                updatePrefs({ preferredLanguage: e.target.value })
              }
              className="rounded-lg border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] outline-none focus:border-emerald-700"
            >
              {TRANSLATION_EDITIONS.map((ed) => (
                <option key={ed.id} value={ed.id}>
                  {ed.languageLabel} — {ed.translator}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowControls((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-emerald-700"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Reading Settings
            </button>
          </div>
        </div>

        {/* Expandable Typography & Jump Controls */}
        {showControls && (
          <div className="mt-3 grid gap-4 border-t border-[var(--border-warm)] pt-3 sm:grid-cols-3">
            {/* Font size */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Arabic Font Size ({prefs.fontSize}px)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Decrease Arabic font size"
                  onClick={() =>
                    updatePrefs({ fontSize: Math.max(20, prefs.fontSize - 2) })
                  }
                  className="rounded-lg border border-[var(--border-warm)] p-1.5 hover:bg-[var(--bg-ivory-muted)]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Increase Arabic font size"
                  onClick={() =>
                    updatePrefs({ fontSize: Math.min(48, prefs.fontSize + 2) })
                  }
                  className="rounded-lg border border-[var(--border-warm)] p-1.5 hover:bg-[var(--bg-ivory-muted)]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Line spacing */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Line Spacing
              </span>
              <div className="flex items-center gap-1">
                {(["compact", "normal", "relaxed"] as LineSpacing[]).map(
                  (ls) => (
                    <button
                      key={ls}
                      type="button"
                      onClick={() => updatePrefs({ lineSpacing: ls })}
                      className={`rounded-md px-2 py-1 text-xs capitalize ${
                        prefs.lineSpacing === ls
                          ? "bg-emerald-900 text-amber-50"
                          : "border border-[var(--border-warm)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {ls}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Jump / Filter */}
            <form onSubmit={handleJumpAyah} className="flex items-center gap-1.5">
              <input
                type="number"
                min={1}
                max={initialSurah.ayahCount}
                value={jumpAyah}
                onChange={(e) => setJumpAyah(e.target.value)}
                placeholder={`Ayah (1–${initialSurah.ayahCount})`}
                className="w-full rounded-lg border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-2.5 py-1 text-xs outline-none focus:border-emerald-700"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-emerald-900 px-3 py-1 text-xs font-medium text-amber-50"
              >
                Go
              </button>
            </form>
          </div>
        )}

        {/* Filter within Surah */}
        <div className="mt-2.5 flex items-center gap-2 border-t border-[var(--border-warm)]/60 pt-2.5">
          <Search className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
          <input
            type="text"
            value={keywordFilter}
            onChange={(e) => setKeywordFilter(e.target.value)}
            placeholder={`Search within Surah ${initialSurah.nameEnglish} by keyword or Ayah number...`}
            className="w-full bg-transparent text-xs text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]/70"
          />
          {loadingEdition && (
            <span className="inline-flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-300">
              <Loader2 className="h-3 w-3 animate-spin" />
              Loading translation...
            </span>
          )}
        </div>
      </section>

      {/* Bismillah Header */}
      {bismillah && !keywordFilter && currentPage === 1 && (
        <div className="my-8 text-center">
          <p className="font-arabic text-3xl text-emerald-950 dark:text-emerald-100 sm:text-4xl">
            {bismillah}
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            In the name of Allah, the Entirely Merciful, the Especially Merciful
          </p>
        </div>
      )}

      {/* Ayah List */}
      <div className="mt-6 space-y-5">
        {visibleAyahs.map((ayah) => {
          const isBookmarked = bookmarked.has(ayah.verseKey);
          const isTafsirOpen =
            forceTafsirOpen || Boolean(expandedTafsir[ayah.verseKey]);

          return (
            <article
              key={ayah.id}
              id={`ayah-${ayah.surahId}-${ayah.numberInSurah}`}
              className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-5 shadow-xs transition hover:border-emerald-800/30 sm:p-7"
            >
              {/* Verse Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-warm)]/70 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center rounded-lg bg-emerald-900/10 px-2.5 py-1 text-xs font-bold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300">
                    {ayah.verseKey}
                  </span>
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    Juz {ayah.juz} · Page {ayah.page}
                    {ayah.sajda ? " · Sajdah Tilawah" : ""}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedTafsir((prev) => ({
                        ...prev,
                        [ayah.verseKey]: !prev[ayah.verseKey],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                      isTafsirOpen
                        ? "bg-emerald-900 text-amber-50"
                        : "border border-[var(--border-warm)] bg-[var(--bg-ivory)] text-emerald-900 hover:border-emerald-700 dark:text-emerald-200"
                    }`}
                  >
                    <BookMarked className="h-3.5 w-3.5" />
                    {isTafsirOpen ? "Hide Tafsir" : "Tafsir"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleBookmarkAyah(ayah.verseKey)}
                    aria-label={`Bookmark Ayah ${ayah.verseKey}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-emerald-700"
                  >
                    {isBookmarked ? (
                      <>
                        <BookmarkCheck className="h-3.5 w-3.5 text-emerald-600" />
                        Saved
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="h-3.5 w-3.5" />
                        Save
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSetLastRead(ayah.numberInSurah)}
                    title="Save as my current reading position"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-emerald-700 hover:text-[var(--text-primary)]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Mark Read
                  </button>
                </div>
              </div>

              {/* Arabic Text */}
              <p
                className={`font-arabic mt-5 text-right text-[var(--text-primary)] ${arabicLeadingClass}`}
                style={{ fontSize: `${prefs.fontSize}px` }}
              >
                {ayah.textArabic}{" "}
                <span className="inline-block text-amber-700 dark:text-amber-400 text-[0.72em] mx-1">
                  ﴿{ayah.numberInSurah.toLocaleString("ar-EG")}﴾
                </span>
              </p>

              {/* Transliteration */}
              {showTranslit && (
                <p className="mt-4 text-sm italic leading-relaxed text-[var(--text-secondary)]">
                  {ayah.transliteration}
                </p>
              )}

              {/* Verified Translation */}
              {showTranslation && (
                <div className="mt-4 border-t border-[var(--border-warm)]/50 pt-3.5">
                  <p
                    className={`text-base text-[var(--text-primary)] ${englishLeadingClass}`}
                  >
                    {ayah.translation}
                  </p>
                  <p className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                    {editionMeta.languageLabel} · {editionMeta.translator}
                  </p>
                </div>
              )}

              {/* Expandable Tafsir Section */}
              {isTafsirOpen && (
                <div className="mt-5">
                  <TafsirInspector
                    verseKey={ayah.verseKey}
                    edition={prefs.preferredLanguage}
                    compact
                  />
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Pagination for long Surahs */}
      {!keywordFilter && totalPages > 1 && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-4">
          <div className="text-xs text-[var(--text-secondary)]">
            Showing Ayahs {(currentPage - 1) * PAGE_SIZE + 1}–
            {Math.min(currentPage * PAGE_SIZE, filteredAyahs.length)} of{" "}
            {filteredAyahs.length}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="rounded-lg border border-[var(--border-warm)] px-3 py-1.5 text-xs font-medium disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-xs font-semibold">
              Page {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="rounded-lg border border-[var(--border-warm)] px-3 py-1.5 text-xs font-medium disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
