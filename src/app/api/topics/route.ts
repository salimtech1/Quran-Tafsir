import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { ayahs, surahs, topics, topicVerses } from "@/db/schema";
import { asc, eq, inArray } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await ensureSeeded();
    const slug = req.nextUrl.searchParams.get("slug");

    if (!slug) {
      const allTopics = await db
        .select()
        .from(topics)
        .orderBy(asc(topics.displayOrder));
      const allTopicVerses = await db.select().from(topicVerses);

      const countMap = new Map<number, number>();
      for (const tv of allTopicVerses) {
        countMap.set(tv.topicId, (countMap.get(tv.topicId) ?? 0) + 1);
      }

      return NextResponse.json({
        topics: allTopics.map((t) => ({
          ...t,
          verseCount: countMap.get(t.id) ?? 0,
        })),
      });
    }

    const [topic] = await db
      .select()
      .from(topics)
      .where(eq(topics.slug, slug))
      .limit(1);

    if (!topic) {
      return NextResponse.json({ error: "Topic not found." }, { status: 404 });
    }

    const entries = await db
      .select()
      .from(topicVerses)
      .where(eq(topicVerses.topicId, topic.id))
      .orderBy(asc(topicVerses.displayOrder));

    const verseKeys = entries.map((e) => e.verseKey);
    const allRelated = new Set<string>();
    for (const e of entries) {
      try {
        const arr = JSON.parse(e.relatedVerseKeys) as string[];
        for (const rk of arr) allRelated.add(rk);
      } catch {
        // ignore
      }
    }

    const combinedKeys = Array.from(new Set([...verseKeys, ...allRelated]));
    const verseRows =
      combinedKeys.length > 0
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
            })
            .from(ayahs)
            .innerJoin(surahs, eq(ayahs.surahId, surahs.id))
            .where(inArray(ayahs.verseKey, combinedKeys))
        : [];

    const verseMap = new Map(verseRows.map((v) => [v.verseKey, v]));

    const enrichedVerses = entries.map((e) => {
      let relatedKeys: string[] = [];
      try {
        relatedKeys = JSON.parse(e.relatedVerseKeys) as string[];
      } catch {
        relatedKeys = [];
      }
      return {
        ...e,
        verse: verseMap.get(e.verseKey) ?? null,
        relatedVerses: relatedKeys
          .map((rk) => verseMap.get(rk))
          .filter(Boolean),
      };
    });

    return NextResponse.json({
      topic,
      verses: enrichedVerses,
    });
  } catch (error) {
    console.error("Error fetching topics:", error);
    return NextResponse.json(
      { error: "Unable to load topics." },
      { status: 500 }
    );
  }
}
