import React from "react";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { ayahs, bookmarks, completedSurahs, surahs } from "@/db/schema";
import { and, asc, eq } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";
import { BISMILLAH_ARABIC } from "@/lib/quran-data";
import { getCurrentUser } from "@/lib/auth";
import { SurahReaderClient } from "@/components/SurahReaderClient";

export const dynamic = "force-dynamic";

export default async function SurahPage({
  params,
  searchParams,
}: {
  params: Promise<{ surahId: string }>;
  searchParams: Promise<{ ayah?: string }>;
}) {
  await ensureSeeded();
  const { surahId: rawId } = await params;
  const { ayah: ayahQuery } = await searchParams;

  const surahId = Number(rawId);
  if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) {
    notFound();
  }

  const [surahRows, verseRows, user] = await Promise.all([
    db.select().from(surahs).where(eq(surahs.id, surahId)).limit(1),
    db
      .select()
      .from(ayahs)
      .where(eq(ayahs.surahId, surahId))
      .orderBy(asc(ayahs.numberInSurah)),
    getCurrentUser(),
  ]);

  const surah = surahRows[0];
  if (!surah) notFound();

  let initialCompleted = false;
  let initialBookmarkedKeys: string[] = [];

  if (user) {
    const [compRows, bmRows] = await Promise.all([
      db
        .select()
        .from(completedSurahs)
        .where(
          and(
            eq(completedSurahs.userId, user.id),
            eq(completedSurahs.surahId, surahId)
          )
        )
        .limit(1),
      db
        .select({ verseKey: bookmarks.verseKey })
        .from(bookmarks)
        .where(
          and(eq(bookmarks.userId, user.id), eq(bookmarks.type, "ayah"))
        ),
    ]);
    initialCompleted = compRows.length > 0;
    initialBookmarkedKeys = bmRows.map((b) => b.verseKey);
  }

  const focusNum = ayahQuery ? Number(ayahQuery) : null;
  const validFocus =
    focusNum && Number.isInteger(focusNum) && focusNum >= 1 && focusNum <= surah.ayahCount
      ? focusNum
      : null;

  return (
    <SurahReaderClient
      initialSurah={surah}
      initialAyahs={verseRows.map((v) => ({
        id: v.id,
        surahId: v.surahId,
        numberInSurah: v.numberInSurah,
        verseKey: v.verseKey,
        textArabic: v.textArabic,
        transliteration: v.transliteration,
        translation: v.textSaheeh,
        juz: v.juz,
        page: v.page,
        hizbQuarter: v.hizbQuarter,
        sajda: v.sajda,
      }))}
      bismillah={surahId !== 1 && surahId !== 9 ? BISMILLAH_ARABIC : null}
      initialAyahFocus={validFocus}
      initialCompleted={initialCompleted}
      initialBookmarkedKeys={initialBookmarkedKeys}
    />
  );
}
