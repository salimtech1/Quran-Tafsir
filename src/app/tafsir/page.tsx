import React, { Suspense } from "react";
import { db } from "@/db";
import { surahs } from "@/db/schema";
import { asc } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";
import { TafsirPageClient } from "@/components/TafsirPageClient";

export const dynamic = "force-dynamic";

export default async function TafsirPage() {
  await ensureSeeded();
  const list = await db
    .select({
      id: surahs.id,
      nameEnglish: surahs.nameEnglish,
      nameTranslation: surahs.nameTranslation,
      ayahCount: surahs.ayahCount,
    })
    .from(surahs)
    .orderBy(asc(surahs.id));

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-[var(--text-secondary)]">
          Loading Tafsir Studio...
        </div>
      }
    >
      <TafsirPageClient surahs={list} />
    </Suspense>
  );
}
