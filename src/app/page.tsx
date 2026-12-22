import React from "react";
import { db } from "@/db";
import { ayahs, dailyLessons, surahs, topics } from "@/db/schema";
import { asc, eq, inArray } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

function getTodayDayIndex(totalLessons: number): number {
  const now = new Date();
  const start = new Date(Date.UTC(now.getUTCFullYear(), 0, 0));
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return ((dayOfYear - 1) % totalLessons) + 1;
}

export default async function HomePage() {
  await ensureSeeded();

  const [allLessons, featuredTopics, featuredSurahs] = await Promise.all([
    db.select().from(dailyLessons).orderBy(asc(dailyLessons.dayIndex)),
    db.select().from(topics).orderBy(asc(topics.displayOrder)).limit(6),
    db
      .select()
      .from(surahs)
      .where(inArray(surahs.id, [1, 2, 12, 18, 36, 55, 67, 112]))
      .orderBy(asc(surahs.id)),
  ]);

  let todayLesson = null;
  if (allLessons.length > 0) {
    const idx = getTodayDayIndex(allLessons.length);
    const chosen =
      allLessons.find((l) => l.dayIndex === idx) ?? allLessons[0];
    const [verse] = await db
      .select({
        textArabic: ayahs.textArabic,
        transliteration: ayahs.transliteration,
        textSaheeh: ayahs.textSaheeh,
        surahNameEnglish: surahs.nameEnglish,
        surahId: ayahs.surahId,
        numberInSurah: ayahs.numberInSurah,
      })
      .from(ayahs)
      .innerJoin(surahs, eq(ayahs.surahId, surahs.id))
      .where(eq(ayahs.verseKey, chosen.verseKey))
      .limit(1);

    todayLesson = {
      id: chosen.id,
      dayIndex: chosen.dayIndex,
      verseKey: chosen.verseKey,
      title: chosen.title,
      tafsirReference: chosen.tafsirReference,
      keyLesson: chosen.keyLesson,
      reflectionQuestion: chosen.reflectionQuestion,
      verse: verse ?? null,
    };
  }

  return (
    <HomeClient
      todayLesson={todayLesson}
      featuredTopics={featuredTopics}
      featuredSurahs={featuredSurahs}
    />
  );
}
