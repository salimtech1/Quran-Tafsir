import { db } from "@/db";
import { tafsirCache, translationCache } from "@/db/schema";
import { and, eq } from "drizzle-orm";

export * from "./quran-meta";

export async function getSurahTranslation(
  surahId: number,
  edition: string
): Promise<Record<number, string>> {
  if (edition === "en.sahih") {
    return {};
  }

  const cached = await db
    .select()
    .from(translationCache)
    .where(
      and(
        eq(translationCache.edition, edition),
        eq(translationCache.surahId, surahId)
      )
    );

  if (cached.length > 0) {
    const map: Record<number, string> = {};
    for (const row of cached) {
      map[row.ayahNumber] = row.text;
    }
    return map;
  }

  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/surah/${surahId}/${encodeURIComponent(edition)}`,
      { next: { revalidate: 86400 } }
    );
    if (!res.ok) return {};
    const json = await res.json();
    const ayahs: Array<{ numberInSurah: number; text: string }> =
      json?.data?.ayahs ?? [];
    if (ayahs.length === 0) return {};

    const rows = ayahs.map((a) => ({
      edition,
      surahId,
      ayahNumber: a.numberInSurah,
      verseKey: `${surahId}:${a.numberInSurah}`,
      text: a.text,
    }));

    await db.insert(translationCache).values(rows).onConflictDoNothing();

    const map: Record<number, string> = {};
    for (const r of rows) {
      map[r.ayahNumber] = r.text;
    }
    return map;
  } catch {
    return {};
  }
}

export async function getVerseTranslation(
  surahId: number,
  ayahNumber: number,
  edition: string
): Promise<string | null> {
  if (edition === "en.sahih") return null;
  const verseKey = `${surahId}:${ayahNumber}`;
  const cached = await db
    .select()
    .from(translationCache)
    .where(
      and(
        eq(translationCache.edition, edition),
        eq(translationCache.verseKey, verseKey)
      )
    )
    .limit(1);

  if (cached.length > 0) {
    return cached[0].text;
  }

  const surahMap = await getSurahTranslation(surahId, edition);
  return surahMap[ayahNumber] ?? null;
}

export async function getTafsirText(
  sourceSlug: string,
  surahId: number,
  ayahNumber: number
): Promise<string | null> {
  const verseKey = `${surahId}:${ayahNumber}`;
  const existing = await db
    .select()
    .from(tafsirCache)
    .where(
      and(
        eq(tafsirCache.sourceSlug, sourceSlug),
        eq(tafsirCache.verseKey, verseKey)
      )
    )
    .limit(1);

  if (existing.length > 0) {
    return existing[0].text === "__UNAVAILABLE__" ? null : existing[0].text;
  }

  const cdnUrl = `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@v1.2.3/tafsir/${encodeURIComponent(
    sourceSlug
  )}/${surahId}/${ayahNumber}.json`;

  try {
    const res = await fetch(cdnUrl, { next: { revalidate: 86400 } });
    if (res.status === 404) {
      await db
        .insert(tafsirCache)
        .values({
          sourceSlug,
          surahId,
          ayahNumber,
          verseKey,
          text: "__UNAVAILABLE__",
        })
        .onConflictDoNothing();
      return null;
    }
    if (!res.ok) return null;
    const data = await res.json();
    const rawText = typeof data?.text === "string" ? data.text.trim() : "";
    if (!rawText) {
      await db
        .insert(tafsirCache)
        .values({
          sourceSlug,
          surahId,
          ayahNumber,
          verseKey,
          text: "__UNAVAILABLE__",
        })
        .onConflictDoNothing();
      return null;
    }

    await db
      .insert(tafsirCache)
      .values({
        sourceSlug,
        surahId,
        ayahNumber,
        verseKey,
        text: rawText,
      })
      .onConflictDoNothing();

    return rawText;
  } catch {
    return null;
  }
}
