import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { ayahs, surahs } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";
import {
  BISMILLAH_ARABIC,
  getSurahTranslation,
  TRANSLATION_EDITIONS,
} from "@/lib/quran-data";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await ensureSeeded();
    const { id } = await context.params;
    const surahId = Number(id);
    if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) {
      return NextResponse.json(
        { error: "Surah number must be between 1 and 114." },
        { status: 400 }
      );
    }

    const edition = req.nextUrl.searchParams.get("edition") || "en.sahih";

    const [surah] = await db
      .select()
      .from(surahs)
      .where(eq(surahs.id, surahId))
      .limit(1);

    if (!surah) {
      return NextResponse.json({ error: "Surah not found." }, { status: 404 });
    }

    const verseRows = await db
      .select()
      .from(ayahs)
      .where(eq(ayahs.surahId, surahId))
      .orderBy(asc(ayahs.numberInSurah));

    const altTranslations =
      edition === "en.sahih"
        ? {}
        : await getSurahTranslation(surahId, edition);

    const editionMeta =
      TRANSLATION_EDITIONS.find((e) => e.id === edition) ??
      TRANSLATION_EDITIONS[0];

    const verses = verseRows.map((v) => ({
      id: v.id,
      surahId: v.surahId,
      numberInSurah: v.numberInSurah,
      verseKey: v.verseKey,
      textArabic: v.textArabic,
      transliteration: v.transliteration,
      translation: altTranslations[v.numberInSurah] || v.textSaheeh,
      translationFallback:
        edition !== "en.sahih" && !altTranslations[v.numberInSurah],
      juz: v.juz,
      page: v.page,
      hizbQuarter: v.hizbQuarter,
      sajda: v.sajda,
    }));

    return NextResponse.json({
      surah,
      bismillah: surahId !== 1 && surahId !== 9 ? BISMILLAH_ARABIC : null,
      edition: editionMeta,
      ayahs: verses,
    });
  } catch (error) {
    console.error("Error fetching surah:", error);
    return NextResponse.json(
      { error: "Unable to load Surah verses." },
      { status: 500 }
    );
  }
}
