import React from "react";
import { db } from "@/db";
import { completedSurahs, surahs } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";
import { getCurrentUser } from "@/lib/auth";
import { QuranDirectoryClient } from "@/components/QuranDirectoryClient";

export const dynamic = "force-dynamic";

export default async function QuranPage() {
  await ensureSeeded();
  const [list, user] = await Promise.all([
    db.select().from(surahs).orderBy(asc(surahs.id)),
    getCurrentUser(),
  ]);

  let completedIds: number[] = [];
  if (user) {
    const rows = await db
      .select({ surahId: completedSurahs.surahId })
      .from(completedSurahs)
      .where(eq(completedSurahs.userId, user.id));
    completedIds = rows.map((r) => r.surahId);
  }

  return <QuranDirectoryClient surahs={list} completedIds={completedIds} />;
}
