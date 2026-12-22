import fs from "node:fs";
import { db } from "./index";
import {
  ayahs,
  dailyLessons,
  surahs,
  topics,
  topicVerses,
} from "./schema";
import { sql } from "drizzle-orm";
import {
  getSurahIntroduction,
  normalizeArabic,
  stripBismillahPrefix,
} from "@/lib/quran-data";
import {
  CURATED_DAILY_LESSONS,
  CURATED_TOPICS,
} from "@/lib/curated-content";

interface ApiAyah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  page: number;
  hizbQuarter: number;
  sajda: boolean | { id: number };
}

interface ApiSurah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  ayahs: ApiAyah[];
}

async function loadEditionJson(
  tmpPath: string,
  edition: string
): Promise<ApiSurah[]> {
  if (fs.existsSync(tmpPath)) {
    const raw = JSON.parse(fs.readFileSync(tmpPath, "utf8"));
    return raw.data.surahs;
  }
  const res = await fetch(`https://api.alquran.cloud/v1/quran/${edition}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch Quran edition ${edition}: ${res.status}`);
  }
  const json = await res.json();
  return json.data.surahs;
}

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (seedPromise) return seedPromise;
  seedPromise = runSeed().catch((err) => {
    seedPromise = null;
    throw err;
  });
  return seedPromise;
}

async function runSeed(): Promise<void> {
  const [{ count: surahCount }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(surahs);
  const [{ count: ayahCount }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(ayahs);

  if (surahCount < 114 || ayahCount < 6236) {
    const [uthmaniSurahs, sahihSurahs, translitSurahs] = await Promise.all([
      loadEditionJson("/tmp/q_uthmani.json", "quran-uthmani"),
      loadEditionJson("/tmp/q_sahih.json", "en.sahih"),
      loadEditionJson("/tmp/q_translit.json", "en.transliteration"),
    ]);

    const surahRows = uthmaniSurahs.map((s) => ({
      id: s.number,
      nameArabic: s.name,
      nameEnglish: s.englishName,
      nameTranslation: s.englishNameTranslation,
      revelationType: s.revelationType,
      ayahCount: s.ayahs.length,
      revelationOrder: null,
      introduction: getSurahIntroduction(
        s.number,
        s.englishName,
        s.englishNameTranslation,
        s.revelationType,
        s.ayahs.length
      ),
    }));

    await db.insert(surahs).values(surahRows).onConflictDoNothing();

    const ayahRows: Array<typeof ayahs.$inferInsert> = [];
    for (let sIdx = 0; sIdx < uthmaniSurahs.length; sIdx++) {
      const uSurah = uthmaniSurahs[sIdx];
      const sSurah = sahihSurahs[sIdx];
      const tSurah = translitSurahs[sIdx];

      for (let aIdx = 0; aIdx < uSurah.ayahs.length; aIdx++) {
        const ua = uSurah.ayahs[aIdx];
        const sa = sSurah?.ayahs[aIdx];
        const ta = tSurah?.ayahs[aIdx];

        const cleanArabic =
          aIdx === 0
            ? stripBismillahPrefix(uSurah.number, ua.text)
            : ua.text.replace(/^\ufeff/, "");

        ayahRows.push({
          id: ua.number,
          surahId: uSurah.number,
          numberInSurah: ua.numberInSurah,
          verseKey: `${uSurah.number}:${ua.numberInSurah}`,
          textArabic: cleanArabic,
          textSearch: normalizeArabic(cleanArabic),
          transliteration: (ta?.text ?? "").trim(),
          textSaheeh: (sa?.text ?? "").trim(),
          juz: ua.juz,
          page: ua.page,
          hizbQuarter: ua.hizbQuarter,
          sajda: Boolean(ua.sajda),
        });
      }
    }

    const chunkSize = 500;
    for (let i = 0; i < ayahRows.length; i += chunkSize) {
      await db
        .insert(ayahs)
        .values(ayahRows.slice(i, i + chunkSize))
        .onConflictDoNothing();
    }
  }

  const [{ count: topicCount }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(topics);

  if (topicCount < CURATED_TOPICS.length) {
    for (let idx = 0; idx < CURATED_TOPICS.length; idx++) {
      const t = CURATED_TOPICS[idx];
      const inserted = await db
        .insert(topics)
        .values({
          slug: t.slug,
          title: t.title,
          titleArabic: t.titleArabic,
          summary: t.summary,
          educationalOverview: t.educationalOverview,
          displayOrder: idx + 1,
        })
        .onConflictDoNothing()
        .returning({ id: topics.id });

      if (inserted.length > 0) {
        const topicId = inserted[0].id;
        await db.insert(topicVerses).values(
          t.verses.map((v, vIdx) => ({
            topicId,
            verseKey: v.verseKey,
            tafsirSource: v.tafsirSource,
            tafsirSummary: v.tafsirSummary,
            keyLesson: v.keyLesson,
            practicalApplication: v.practicalApplication,
            relatedVerseKeys: JSON.stringify(v.relatedVerseKeys),
            displayOrder: vIdx + 1,
          }))
        );
      }
    }
  }

  const [{ count: lessonCount }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(dailyLessons);

  if (lessonCount < CURATED_DAILY_LESSONS.length) {
    await db
      .insert(dailyLessons)
      .values(CURATED_DAILY_LESSONS)
      .onConflictDoNothing();
  }
}
