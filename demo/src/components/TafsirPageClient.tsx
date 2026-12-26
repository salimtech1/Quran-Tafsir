"use client";
import {demoFetch as fetch} from "../lib/demo-api";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BookMarked, Compass } from "lucide-react";
import { TafsirInspector } from "./TafsirInspector";
import { useApp } from "./AppProvider";

interface SurahOption {
  id: number;
  nameEnglish: string;
  nameTranslation: string;
  ayahCount: number;
}

const LANDMARK_VERSES = [
  { key: "2:255", label: "Ayat al-Kursi (2:255)" },
  { key: "1:1", label: "Al-Fatihah (1:1)" },
  { key: "39:53", label: "Mercy & Repentance (39:53)" },
  { key: "2:153", label: "Patience & Prayer (2:153)" },
  { key: "94:6", label: "With Hardship Comes Ease (94:6)" },
  { key: "103:3", label: "Truth & Patience (103:3)" },
  { key: "112:1", label: "Pure Monotheism (112:1)" },
];

export function TafsirPageClient({ surahs }: { surahs: SurahOption[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useApp();

  const initialVerse = searchParams.get("verse") || "2:255";
  const parsed = useMemo(() => {
    const m = initialVerse.match(/^(\d{1,3}):(\d{1,3})$/);
    if (m) {
      const s = Math.min(114, Math.max(1, Number(m[1])));
      const surah = surahs.find((item) => item.id === s);
      const maxA = surah?.ayahCount ?? 7;
      const a = Math.min(maxA, Math.max(1, Number(m[2])));
      return { surahId: s, ayahNumber: a };
    }
    return { surahId: 2, ayahNumber: 255 };
  }, [initialVerse, surahs]);

  const [selectedSurah, setSelectedSurah] = useState(parsed.surahId);
  const [selectedAyah, setSelectedAyah] = useState(parsed.ayahNumber);

  useEffect(() => {
    setSelectedSurah(parsed.surahId);
    setSelectedAyah(parsed.ayahNumber);
  }, [parsed.surahId, parsed.ayahNumber]);

  const currentSurah =
    surahs.find((s) => s.id === selectedSurah) ?? surahs[0];
  const activeVerseKey = `${selectedSurah}:${selectedAyah}`;

  useEffect(() => {
    if (!user) return;
    fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "log_history",
        activityType: "study_tafsir",
        reference: activeVerseKey,
        title: `Studied Tafsir for ${currentSurah?.nameEnglish ?? ""} ${activeVerseKey}`,
      }),
    }).catch(() => {});
  }, [activeVerseKey, user, currentSurah?.nameEnglish]);

  const navigateVerse = (s: number, a: number) => {
    setSelectedSurah(s);
    setSelectedAyah(a);
    router.replace(`/tafsir?verse=${s}:${a}`, { scroll: false });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      {/* Header */}
      <div className="border-b border-[var(--border-warm)] pb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-800 dark:text-amber-400">
          <BookMarked className="h-3.5 w-3.5" />
          Authentic Classical &amp; Contemporary Exegesis
        </span>
        <h1 className="font-editorial mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Tafsir Studio
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          Select any Ayah across the 114 Surahs to examine its Arabic text,
          verified translation, established revelation context, and recognized
          commentaries by Ibn Kathir, At-Tabari, Al-Qurtubi, As-Sa&apos;di, and
          Al-Jalalayn.
        </p>

        {/* Surah & Ayah Selector */}
        <div className="mt-6 grid gap-3 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
              Surah
            </label>
            <select
              value={selectedSurah}
              onChange={(e) => navigateVerse(Number(e.target.value), 1)}
              className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-card)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] outline-none focus:border-emerald-700"
            >
              {surahs.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id}. {s.nameEnglish} ({s.nameTranslation})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
              Ayah (1–{currentSurah?.ayahCount ?? 1})
            </label>
            <select
              value={selectedAyah}
              onChange={(e) =>
                navigateVerse(selectedSurah, Number(e.target.value))
              }
              className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-card)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] outline-none focus:border-emerald-700"
            >
              {Array.from(
                { length: currentSurah?.ayahCount ?? 1 },
                (_, i) => i + 1
              ).map((num) => (
                <option key={num} value={num}>
                  Ayah {num}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-2 sm:col-span-3">
            <button
              type="button"
              disabled={selectedAyah <= 1}
              onClick={() => navigateVerse(selectedSurah, selectedAyah - 1)}
              className="flex-1 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-card)] px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-emerald-700 disabled:opacity-40"
            >
              Prev Ayah
            </button>
            <button
              type="button"
              disabled={selectedAyah >= (currentSurah?.ayahCount ?? 1)}
              onClick={() => navigateVerse(selectedSurah, selectedAyah + 1)}
              className="flex-1 rounded-xl bg-emerald-900 px-3 py-2.5 text-xs font-semibold text-amber-50 hover:bg-emerald-800 disabled:opacity-40"
            >
              Next Ayah
            </button>
          </div>
        </div>

        {/* Landmark Verses Quick Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)]">
            <Compass className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
            Landmark Verses:
          </span>
          {LANDMARK_VERSES.map((lv) => (
            <button
              key={lv.key}
              type="button"
              onClick={() => {
                const [s, a] = lv.key.split(":").map(Number);
                navigateVerse(s, a);
              }}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                activeVerseKey === lv.key
                  ? "bg-emerald-900 text-amber-50"
                  : "border border-[var(--border-warm)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-emerald-700 hover:text-[var(--text-primary)]"
              }`}
            >
              {lv.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Tafsir Inspector */}
      <div className="mt-7">
        <TafsirInspector verseKey={activeVerseKey} />
      </div>
    </div>
  );
}
