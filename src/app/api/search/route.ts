import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { ayahs, surahs, topics } from "@/db/schema";
import { asc, eq, ilike, or } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";
import { normalizeArabic } from "@/lib/quran-data";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await ensureSeeded();
    const rawQuery = (req.nextUrl.searchParams.get("q") || "").trim();
    const filter = req.nextUrl.searchParams.get("type") || "all";

    if (!rawQuery) {
      return NextResponse.json({
        query: "",
        surahs: [],
        topics: [],
        ayahs: [],
      });
    }

    const isArabic = /[\u0600-\u06FF]/.test(rawQuery);
    const normalizedAr = isArabic ? normalizeArabic(rawQuery) : "";

    let matchedSurahs: Array<typeof surahs.$inferSelect> = [];
    let matchedTopics: Array<typeof topics.$inferSelect> = [];
    let matchedAyahs: Array<{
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
    }> = [];

    // 1. Check exact reference e.g., "2:255" or "2 255"
    const refMatch = rawQuery.match(/^(\d{1,3})\s*[:\-/\s]\s*(\d{1,3})$/);
    if (refMatch && (filter === "all" || filter === "reference")) {
      const exactKey = `${Number(refMatch[1])}:${Number(refMatch[2])}`;
      const rows = await db
        .select({
          id: ayahs.id,
          surahId: ayahs.surahId,
          numberInSurah: ayahs.numberInSurah,
          verseKey: ayahs.verseKey,
          textArabic: ayahs.textArabic,
          transliteration: ayahs.transliteration,
          textSaheeh: ayahs.textSaheeh,
          surahNameEnglish: surahs.nameEnglish,
          surahNameArabic: surahs.nameArabic,
          surahTranslation: surahs.nameTranslation,
        })
        .from(ayahs)
        .innerJoin(surahs, eq(ayahs.surahId, surahs.id))
        .where(eq(ayahs.verseKey, exactKey))
        .limit(5);
      matchedAyahs = rows;
    }

    // 2. Surahs matching name/translation/number
    if (filter === "all" || filter === "surah") {
      const asNum = Number(rawQuery);
      if (Number.isInteger(asNum) && asNum >= 1 && asNum <= 114) {
        matchedSurahs = await db
          .select()
          .from(surahs)
          .where(eq(surahs.id, asNum));
      } else {
        matchedSurahs = await db
          .select()
          .from(surahs)
          .where(
            or(
              ilike(surahs.nameEnglish, `%${rawQuery}%`),
              ilike(surahs.nameTranslation, `%${rawQuery}%`),
              ilike(surahs.nameArabic, `%${rawQuery}%`)
            )
          )
          .orderBy(asc(surahs.id))
          .limit(12);
      }
    }

    // 3. Topics matching title/summary
    if (filter === "all" || filter === "topic") {
      matchedTopics = await db
        .select()
        .from(topics)
        .where(
          or(
            ilike(topics.title, `%${rawQuery}%`),
            ilike(topics.summary, `%${rawQuery}%`),
            ilike(topics.titleArabic, `%${rawQuery}%`)
          )
        )
        .orderBy(asc(topics.displayOrder))
        .limit(8);
    }

    // 4. Ayah text search (Arabic normalized OR English Saheeh translation)
    if (
      matchedAyahs.length === 0 &&
      (filter === "all" || filter === "arabic" || filter === "translation")
    ) {
      if (isArabic && normalizedAr.length >= 2) {
        matchedAyahs = await db
          .select({
            id: ayahs.id,
            surahId: ayahs.surahId,
            numberInSurah: ayahs.numberInSurah,
            verseKey: ayahs.verseKey,
            textArabic: ayahs.textArabic,
            transliteration: ayahs.transliteration,
            textSaheeh: ayahs.textSaheeh,
            surahNameEnglish: surahs.nameEnglish,
            surahNameArabic: surahs.nameArabic,
            surahTranslation: surahs.nameTranslation,
          })
          .from(ayahs)
          .innerJoin(surahs, eq(ayahs.surahId, surahs.id))
          .where(ilike(ayahs.textSearch, `%${normalizedAr}%`))
          .orderBy(asc(ayahs.id))
          .limit(40);
      } else if (!isArabic && rawQuery.length >= 2) {
        matchedAyahs = await db
          .select({
            id: ayahs.id,
            surahId: ayahs.surahId,
            numberInSurah: ayahs.numberInSurah,
            verseKey: ayahs.verseKey,
            textArabic: ayahs.textArabic,
            transliteration: ayahs.transliteration,
            textSaheeh: ayahs.textSaheeh,
            surahNameEnglish: surahs.nameEnglish,
            surahNameArabic: surahs.nameArabic,
            surahTranslation: surahs.nameTranslation,
          })
          .from(ayahs)
          .innerJoin(surahs, eq(ayahs.surahId, surahs.id))
          .where(
            or(
              ilike(ayahs.textSaheeh, `%${rawQuery}%`),
              ilike(ayahs.transliteration, `%${rawQuery}%`)
            )
          )
          .orderBy(asc(ayahs.id))
          .limit(40);
      }
    }

    return NextResponse.json({
      query: rawQuery,
      surahs: matchedSurahs,
      topics: matchedTopics,
      ayahs: matchedAyahs,
    });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Search could not be completed." },
      { status: 500 }
    );
  }
}
