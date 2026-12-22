import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { ayahs, dailyLessons, surahs } from "@/db/schema";
import { asc, eq, inArray } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";

export const dynamic = "force-dynamic";

function getTodayDayIndex(totalLessons: number): number {
  const now = new Date();
  const start = new Date(Date.UTC(now.getUTCFullYear(), 0, 0));
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return ((dayOfYear - 1) % totalLessons) + 1;
}

export async function GET(req: NextRequest) {
  try {
    await ensureSeeded();
    const allLessons = await db
      .select()
      .from(dailyLessons)
      .orderBy(asc(dailyLessons.dayIndex));

    if (allLessons.length === 0) {
      return NextResponse.json({ todayLesson: null, lessons: [] });
    }

    const todayIndex = getTodayDayIndex(allLessons.length);
    const requestedDay = Number(req.nextUrl.searchParams.get("day"));
    const activeDay =
      Number.isInteger(requestedDay) &&
      requestedDay >= 1 &&
      requestedDay <= allLessons.length
        ? requestedDay
        : todayIndex;

    const verseKeys = allLessons.map((l) => l.verseKey);
    const verseRows = await db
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
      .where(inArray(ayahs.verseKey, verseKeys));

    const verseMap = new Map(verseRows.map((v) => [v.verseKey, v]));

    const enriched = allLessons.map((lesson) => ({
      ...lesson,
      isToday: lesson.dayIndex === todayIndex,
      verse: verseMap.get(lesson.verseKey) ?? null,
    }));

    const selectedLesson =
      enriched.find((l) => l.dayIndex === activeDay) ?? enriched[0];

    return NextResponse.json({
      todayDayIndex: todayIndex,
      selectedLesson,
      lessons: enriched,
    });
  } catch (error) {
    console.error("Error fetching daily lessons:", error);
    return NextResponse.json(
      { error: "Unable to load daily lessons." },
      { status: 500 }
    );
  }
}
