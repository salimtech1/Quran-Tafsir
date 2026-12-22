import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { ayahs, dailyLessons, surahs, topicVerses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";
import {
  ASBAB_AL_NUZUL_SLUG,
  getTafsirText,
  getVerseTranslation,
  TAFSIR_SOURCES,
  TRANSLATION_EDITIONS,
} from "@/lib/quran-data";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await ensureSeeded();
    const verseParam = (req.nextUrl.searchParams.get("verse") || "1:1").trim();
    const sourceSlug =
      req.nextUrl.searchParams.get("source") || "en-tafisr-ibn-kathir";
    const edition = req.nextUrl.searchParams.get("edition") || "en.sahih";

    const match = verseParam.match(/^(\d{1,3}):(\d{1,3})$/);
    if (!match) {
      return NextResponse.json(
        { error: "Invalid verse format. Use Surah:Ayah (e.g., 2:255)." },
        { status: 400 }
      );
    }

    const surahId = Number(match[1]);
    const ayahNumber = Number(match[2]);
    const verseKey = `${surahId}:${ayahNumber}`;

    const [ayah] = await db
      .select()
      .from(ayahs)
      .where(eq(ayahs.verseKey, verseKey))
      .limit(1);

    if (!ayah) {
      return NextResponse.json(
        { error: `Verse ${verseKey} was not found.` },
        { status: 404 }
      );
    }

    const [surah] = await db
      .select()
      .from(surahs)
      .where(eq(surahs.id, surahId))
      .limit(1);

    const sourceMeta =
      TAFSIR_SOURCES.find((s) => s.slug === sourceSlug) ?? TAFSIR_SOURCES[0];

    const editionMeta =
      TRANSLATION_EDITIONS.find((e) => e.id === edition) ??
      TRANSLATION_EDITIONS[0];

    const [tafsirText, asbabText, altTranslation, topicEntries, lessonEntries] =
      await Promise.all([
        getTafsirText(sourceMeta.slug, surahId, ayahNumber),
        getTafsirText(ASBAB_AL_NUZUL_SLUG, surahId, ayahNumber),
        getVerseTranslation(surahId, ayahNumber, editionMeta.id),
        db
          .select()
          .from(topicVerses)
          .where(eq(topicVerses.verseKey, verseKey)),
        db
          .select()
          .from(dailyLessons)
          .where(eq(dailyLessons.verseKey, verseKey)),
      ]);

    const keyLessons: string[] = [];
    const practicalApplications: string[] = [];
    const relatedVerseSet = new Set<string>();

    for (const entry of topicEntries) {
      keyLessons.push(entry.keyLesson);
      practicalApplications.push(entry.practicalApplication);
      try {
        const parsed = JSON.parse(entry.relatedVerseKeys) as string[];
        for (const rk of parsed) relatedVerseSet.add(rk);
      } catch {
        // ignore invalid JSON
      }
    }

    for (const lesson of lessonEntries) {
      if (!keyLessons.includes(lesson.keyLesson)) {
        keyLessons.push(lesson.keyLesson);
      }
      if (!practicalApplications.includes(lesson.practicalExample)) {
        practicalApplications.push(lesson.practicalExample);
      }
    }

    return NextResponse.json({
      verse: {
        ...ayah,
        translation: altTranslation || ayah.textSaheeh,
        translator: editionMeta.translator,
        languageLabel: editionMeta.languageLabel,
      },
      surah,
      context: {
        hasHistoricalReport: Boolean(asbabText),
        source: "Asbab al-Nuzul by Imam 'Ali ibn Ahmad al-Wahidi (d. 468 AH)",
        text: asbabText,
        note: asbabText
          ? "Historical revelation report transmitted in Al-Wahidi's classical collection Asbab al-Nuzul."
          : "No specific occasion of revelation (Asbab al-Nuzul) is recorded for this Ayah in Al-Wahidi's classical compilation. Classical scholars emphasize that Quranic guidance applies universally regardless of whether a specific incident accompanied its revelation.",
      },
      tafsir: {
        source: sourceMeta,
        text: tafsirText,
        availableSources: TAFSIR_SOURCES,
      },
      educational: {
        label: "Educational Synthesis & Practical Guidance (Distinct from Classical Tafsir)",
        keyLessons,
        practicalApplications,
        reflectionQuestion: lessonEntries[0]?.reflectionQuestion ?? null,
        relatedVerseKeys: Array.from(relatedVerseSet),
      },
    });
  } catch (error) {
    console.error("Error fetching tafsir:", error);
    return NextResponse.json(
      { error: "Unable to load Tafsir right now." },
      { status: 500 }
    );
  }
}
