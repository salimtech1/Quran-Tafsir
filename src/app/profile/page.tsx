"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Lock,
  LogOut,
  Settings,
  User,
} from "lucide-react";
import {
  DisplayMode,
  LineSpacing,
  useApp,
} from "@/components/AppProvider";
import { TRANSLATION_EDITIONS } from "@/lib/quran-meta";

interface ProgressResponse {
  lastRead: {
    surahId: number;
    ayahNumber: number;
    surah: {
      id: number;
      nameEnglish: string;
      nameArabic: string;
      nameTranslation: string;
    } | null;
  };
  completedSurahs: Array<{
    id: number;
    surahId: number;
    completedAt: string;
    nameEnglish: string;
    nameArabic: string;
    nameTranslation: string;
    ayahCount: number;
  }>;
  history: Array<{
    id: number;
    activityType: string;
    reference: string;
    title: string;
    createdAt: string;
  }>;
}

export default function ProfilePage() {
  const router = useRouter();
  const { user, authLoading, prefs, updatePrefs, logout, notify } = useApp();
  const [progress, setProgress] = useState<ProgressResponse | null>(null);

  useEffect(() => {
    if (!user) return;
    fetch("/api/progress", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setProgress(data);
      });
  }, [user]);

  if (!authLoading && !user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center animate-fade-slide">
        <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-10 shadow-sm">
          <Lock className="mx-auto h-10 w-10 text-emerald-800/50 dark:text-emerald-300/50" />
          <h1 className="font-editorial mt-4 text-3xl font-bold text-[var(--text-primary)]">
            Sign In to View Your Profile &amp; Progress
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            Track completed Surahs, keep your reading preferences synced, and
            revisit your learning history.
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

  if (!user) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-[var(--text-secondary)]">
        Loading profile...
      </div>
    );
  }

  const completedCount = progress?.completedSurahs.length ?? 0;
  const pct = Math.round((completedCount / 114) * 100);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[var(--border-warm)] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-900 text-amber-300 shadow-sm">
            <User className="h-7 w-7" />
          </div>
          <div>
            <h1 className="font-editorial text-3xl font-bold text-[var(--text-primary)]">
              {user.username}
            </h1>
            <p className="text-xs text-[var(--text-secondary)]">
              {user.email ? user.email : "Personal Quran Learning Account"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={async () => {
            await logout();
            router.push("/");
          }}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border-warm)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-red-400 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left Column: Continue Reading + Preferences */}
        <div className="space-y-6 lg:col-span-5">
          {/* Continue Reading */}
          <div className="rounded-2xl bg-emerald-950 p-6 text-amber-50 shadow-md">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-amber-300">
              <span>Last Saved Position</span>
              <BookOpen className="h-4 w-4" />
            </div>
            <div className="font-editorial mt-3 text-2xl font-bold">
              {progress?.lastRead.surah?.nameEnglish ??
                `Surah ${user.lastReadSurah}`}{" "}
              · Ayah {user.lastReadAyah}
            </div>
            <p className="mt-1 text-xs text-emerald-100/75">
              {progress?.lastRead.surah?.nameTranslation}
            </p>
            <Link
              href={`/quran/${user.lastReadSurah}?ayah=${user.lastReadAyah}`}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-semibold text-emerald-950 hover:bg-amber-300"
            >
              Resume Reading
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Reading Preferences */}
          <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <Settings className="h-4 w-4 text-emerald-800 dark:text-emerald-300" />
              Persistent Reading Preferences
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Preferred Translation Language
                </label>
                <select
                  value={prefs.preferredLanguage}
                  onChange={async (e) => {
                    await updatePrefs({ preferredLanguage: e.target.value });
                    notify("Preferred translation saved.");
                  }}
                  className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-3 py-2 text-xs font-medium outline-none"
                >
                  {TRANSLATION_EDITIONS.map((ed) => (
                    <option key={ed.id} value={ed.id}>
                      {ed.languageLabel} — {ed.translator}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Default Display Mode
                </label>
                <select
                  value={prefs.displayMode}
                  onChange={async (e) => {
                    await updatePrefs({
                      displayMode: e.target.value as DisplayMode,
                    });
                    notify("Display mode saved.");
                  }}
                  className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-3 py-2 text-xs font-medium outline-none"
                >
                  <option value="arabic_only">Arabic Only</option>
                  <option value="arabic_transliteration">
                    Arabic + Transliteration
                  </option>
                  <option value="arabic_translation">
                    Arabic + Translation
                  </option>
                  <option value="arabic_translation_tafsir">
                    Arabic + Translation + Tafsir
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Arabic Font Size ({prefs.fontSize}px)
                </label>
                <input
                  type="range"
                  min={22}
                  max={44}
                  step={2}
                  value={prefs.fontSize}
                  onChange={(e) =>
                    updatePrefs({ fontSize: Number(e.target.value) })
                  }
                  className="w-full accent-emerald-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                    Line Spacing
                  </label>
                  <select
                    value={prefs.lineSpacing}
                    onChange={(e) =>
                      updatePrefs({
                        lineSpacing: e.target.value as LineSpacing,
                      })
                    }
                    className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-2.5 py-2 text-xs outline-none"
                  >
                    <option value="compact">Compact</option>
                    <option value="normal">Normal</option>
                    <option value="relaxed">Relaxed</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                    Theme
                  </label>
                  <select
                    value={prefs.theme}
                    onChange={(e) =>
                      updatePrefs({
                        theme: e.target.value === "dark" ? "dark" : "light",
                      })
                    }
                    className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-2.5 py-2 text-xs outline-none"
                  >
                    <option value="light">Warm Ivory (Light)</option>
                    <option value="dark">Midnight (Dark)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Completed Surahs + Learning History */}
        <div className="space-y-6 lg:col-span-7">
          {/* Completed Surahs */}
          <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                Completed Surahs ({completedCount} / 114)
              </div>
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                {pct}%
              </span>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-ivory-muted)]">
              <div
                className="h-full rounded-full bg-emerald-800 transition-all dark:bg-emerald-500"
                style={{ width: `${pct}%` }}
              />
            </div>

            {progress && progress.completedSurahs.length > 0 ? (
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {progress.completedSurahs.map((cs) => (
                  <Link
                    key={cs.id}
                    href={`/quran/${cs.surahId}`}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)]/70 px-3.5 py-2.5 text-xs hover:border-emerald-700"
                  >
                    <div>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {cs.surahId}. {cs.nameEnglish}
                      </span>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {cs.ayahCount} Ayahs
                      </div>
                    </div>
                    <span className="font-arabic text-base text-emerald-900 dark:text-emerald-300">
                      {cs.nameArabic.replace("سُورَةُ ", "")}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-xs text-[var(--text-secondary)]">
                Open any Surah in the Quran Explorer and click &ldquo;Mark Surah
                Completed&rdquo; to track your completion progress.
              </p>
            )}
          </div>

          {/* Learning History */}
          <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <Clock className="h-4 w-4 text-amber-700 dark:text-amber-400" />
              Personal Learning History
            </div>

            {progress && progress.history.length > 0 ? (
              <ul className="mt-4 divide-y divide-[var(--border-warm)]">
                {progress.history.map((h) => (
                  <li
                    key={h.id}
                    className="flex items-center justify-between gap-3 py-3 text-xs"
                  >
                    <div>
                      <div className="font-medium text-[var(--text-primary)]">
                        {h.title}
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {new Date(h.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                    <span className="rounded-full bg-[var(--bg-ivory-muted)] px-2.5 py-0.5 text-[11px] font-medium text-emerald-900 dark:text-emerald-300">
                      {h.reference}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-xs text-[var(--text-secondary)]">
                Your recent Tafsir studies, topic explorations, and completed
                Surahs will appear here automatically.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
