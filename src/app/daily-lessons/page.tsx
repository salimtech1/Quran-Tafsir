import React from "react";
import { db } from "@/db";
import { ayahs, bookmarks, dailyLessons, surahs } from "@/db/schema";
import { and, asc, eq, inArray } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";
import { getCurrentUser } from "@/lib/auth";
import { DailyLessonsClient } from "@/components/DailyLessonsClient";

export const dynamic = "force-dynamic";

function getTodayDayIndex(totalLessons: number): number {
  const now = new Date();
  const start = new Date(Date.UTC(now.getUTCFullYear(), 0, 0));
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return ((dayOfYear - 1) % totalLessons) + 1;
}

export default async function DailyLessonsPage() {
  await ensureSeeded();
  const [allLessons, user] = await Promise.all([
    db.select().from(dailyLessons).orderBy(asc(dailyLessons.dayIndex)),
    getCurrentUser(),
  ]);

  const todayIndex =
    allLessons.length > 0 ? getTodayDayIndex(allLessons.length) : 1;

  const verseKeys = allLessons.map((l) => l.verseKey);
  const verseRows =
    verseKeys.length > 0
      ? await db
          .select({
            verseKey: ayahs.verseKey,
            surahId: ayahs.surahId,
            numberInSurah: ayahs.numberInSurah,
            textArabic: ayahs.textArabic,
            transliteration: ayahs.transliteration,
            textSaheeh: ayahs.textSaheeh,
            surahNameEnglish: surahs.nameEnglish,
            surahNameArabic: surahs.nameArabic,
            surahTranslation: surahs.nameTranslation,
          })
          .from(ayahs)
          .innerJoin(surahs, eq(ayahs.surahId, surahs.id))
          .where(inArray(ayahs.verseKey, verseKeys))
      : [];

  const verseMap = new Map(verseRows.map((v) => [v.verseKey, v]));

  let savedIds: number[] = [];
  if (user) {
    const bm = await db
      .select({ dailyLessonId: bookmarks.dailyLessonId })
      .from(bookmarks)
      .where(
        and(
          eq(bookmarks.userId, user.id),
          eq(bookmarks.type, "daily_lesson")
        )
      );
    savedIds = bm
      .map((b) => b.dailyLessonId)
      .filter((id): id is number => id !== null);
  }

  return (
    <DailyLessonsClient
      todayDayIndex={todayIndex}
      lessons={allLessons.map((l) => ({
        ...l,
        isToday: l.dayIndex === todayIndex,
        verse: verseMap.get(l.verseKey) ?? null,
      }))}
      initialSavedIds={savedIds}
    />
  );
}
