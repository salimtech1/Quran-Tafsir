"use client";
import {demoFetch as fetch} from "../lib/demo-api";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BookMarked,
  Compass,
  Lightbulb,
  Loader2,
  ShieldCheck,
  ArrowRight,
  BookmarkPlus,
} from "lucide-react";
import { useApp } from "./AppProvider";
import { TafsirInspector } from "./TafsirInspector";

interface TopicSummary {
  id: number;
  slug: string;
  title: string;
  titleArabic: string;
  summary: string;
  educationalOverview: string;
  verseCount: number;
}

interface TopicVerseDetail {
  id: number;
  verseKey: string;
  tafsirSource: string;
  tafsirSummary: string;
  keyLesson: string;
  practicalApplication: string;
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
  relatedVerses: Array<{
    verseKey: string;
    surahId: number;
    numberInSurah: number;
    textSaheeh: string;
    surahNameEnglish: string;
  }>;
}

export function TopicsClient({ topics }: { topics: TopicSummary[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, notify } = useApp();

  const initialSlug = searchParams.get("slug") || topics[0]?.slug || "patience-sabr";
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [detail, setDetail] = useState<{
    topic: TopicSummary;
    verses: TopicVerseDetail[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedTafsirKey, setExpandedTafsirKey] = useState<string | null>(
    null
  );

  useEffect(() => {
    const fromUrl = searchParams.get("slug");
    if (fromUrl) setSelectedSlug(fromUrl);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setExpandedTafsirKey(null);
    fetch(`/api/topics?slug=${encodeURIComponent(selectedSlug)}`)
      .then((res) => res.json())
      .then((data) => {
        if (active && data.topic) {
          setDetail(data);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedSlug]);

  const handleSelectTopic = (slug: string) => {
    setSelectedSlug(slug);
    router.replace(`/topics?slug=${encodeURIComponent(slug)}`, {
      scroll: false,
    });
    if (user) {
      const t = topics.find((x) => x.slug === slug);
      if (t) {
        fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "log_history",
            activityType: "topic_study",
            reference: slug,
            title: `Studied topic: ${t.title}`,
          }),
        }).catch(() => {});
      }
    }
  };

  const handleBookmark = async (verseKey: string) => {
    if (!user) {
      notify("Sign in to bookmark verses from topic studies.", "info");
      return;
    }
    const res = await fetch("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "ayah", verseKey }),
    });
    if (res.ok) notify(`Bookmarked Ayah ${verseKey}.`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide">
      <div className="border-b border-[var(--border-warm)] pb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-800 dark:text-amber-400">
          <Compass className="h-3.5 w-3.5" />
          Understand the Quran
        </span>
        <h1 className="font-editorial mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Quranic Teachings by Topic
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          Explore 15 essential life themes grounded in verified Quranic verses,
          recognized classical Tafsir explanations, practical applications, and
          connected verses.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left Sidebar: 15 Topics */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-3 shadow-xs">
            <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              15 Core Themes
            </div>
            <div className="mt-1 space-y-1">
              {topics.map((t) => {
                const active = t.slug === selectedSlug;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTopic(t.slug)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                      active
                        ? "bg-emerald-900 text-amber-50 shadow-xs"
                        : "text-[var(--text-primary)] hover:bg-[var(--bg-ivory-muted)]"
                    }`}
                  >
                    <span className="font-medium">{t.title}</span>
                    <span
                      className={`font-arabic text-base ${
                        active
                          ? "text-amber-300"
                          : "text-amber-700 dark:text-amber-400"
                      }`}
                    >
                      {t.titleArabic}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Panel: Selected Topic Detail */}
        <section className="lg:col-span-8">
          {loading || !detail ? (
            <div className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] py-20 text-sm text-[var(--text-secondary)]">
              <Loader2 className="h-4 w-4 animate-spin text-emerald-700" />
              Loading topic teachings...
            </div>
          ) : (
            <div className="space-y-6">
              {/* Topic Banner */}
              <div className="islamic-lattice-bg rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-editorial text-3xl font-bold text-[var(--text-primary)]">
                    {detail.topic.title}
                  </h2>
                  <span className="font-arabic text-3xl text-emerald-900 dark:text-emerald-300">
                    {detail.topic.titleArabic}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-emerald-900 dark:text-emerald-300">
                  {detail.topic.summary}
                </p>
                <div className="mt-4 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)]/80 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Educational Overview (Synthesis of Scholarship)
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {detail.topic.educationalOverview}
                  </p>
                </div>
              </div>

              {/* Verses inside Topic */}
              {detail.verses.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-xs"
                >
                  {item.verse && (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-warm)] pb-3">
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-emerald-900/10 px-2.5 py-1 text-xs font-bold text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300">
                            {item.verse.verseKey}
                          </span>
                          <span className="text-xs font-medium text-[var(--text-secondary)]">
                            Surah {item.verse.surahNameEnglish}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleBookmark(item.verseKey)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-warm)] px-2.5 py-1 text-xs font-medium hover:border-emerald-700"
                          >
                            <BookmarkPlus className="h-3.5 w-3.5" />
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedTafsirKey((prev) =>
                                prev === item.verseKey ? null : item.verseKey
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-900 px-3 py-1 text-xs font-medium text-amber-50 hover:bg-emerald-800"
                          >
                            <BookMarked className="h-3.5 w-3.5" />
                            {expandedTafsirKey === item.verseKey
                              ? "Hide Full Tafsir"
                              : "Read Classical Tafsir"}
                          </button>
                        </div>
                      </div>

                      <p className="font-arabic mt-5 text-right text-2xl leading-[2.1] text-[var(--text-primary)] sm:text-3xl">
                        {item.verse.textArabic}
                      </p>
                      <p className="mt-2.5 text-xs italic text-[var(--text-secondary)]">
                        {item.verse.transliteration}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-[var(--text-primary)]">
                        &ldquo;{item.verse.textSaheeh}&rdquo;
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                        Translation: Saheeh International
                      </p>
                    </>
                  )}

                  {/* Scholarly Tafsir Summary */}
                  <div className="mt-5 rounded-xl border border-emerald-900/15 bg-[var(--bg-ivory-muted)]/60 p-4 dark:border-emerald-500/20">
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Scholarly Tafsir Summary ({item.tafsirSource})
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {item.tafsirSummary}
                    </p>
                  </div>

                  {/* Practical Lesson & Application */}
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-amber-700/20 bg-amber-50/40 p-4 dark:border-amber-500/20 dark:bg-amber-950/20">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                        <Lightbulb className="h-3.5 w-3.5" />
                        Key Lesson
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                        {item.keyLesson}
                      </p>
                    </div>

                    <div className="rounded-xl border border-emerald-700/20 bg-emerald-50/40 p-4 dark:border-emerald-500/20 dark:bg-emerald-950/25">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                        <Compass className="h-3.5 w-3.5" />
                        Practical Application
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                        {item.practicalApplication}
                      </p>
                    </div>
                  </div>

                  {/* Related Verses */}
                  {item.relatedVerses.length > 0 && (
                    <div className="mt-4 border-t border-[var(--border-warm)] pt-3">
                      <span className="text-xs font-semibold text-[var(--text-secondary)]">
                        Related Verses:
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {item.relatedVerses.map((rv) => (
                          <Link
                            key={rv.verseKey}
                            href={`/tafsir?verse=${encodeURIComponent(rv.verseKey)}`}
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-3 py-1 text-xs font-medium text-emerald-900 hover:border-emerald-700 dark:text-emerald-200"
                          >
                            {rv.surahNameEnglish} ({rv.verseKey})
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {expandedTafsirKey === item.verseKey && (
                    <div className="mt-5">
                      <TafsirInspector verseKey={item.verseKey} compact />
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
