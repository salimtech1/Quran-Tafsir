import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import {
  completedSurahs,
  learningHistory,
  surahs,
  users,
} from "@/db/schema";
import { and, desc, eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const [completed, history, lastSurah] = await Promise.all([
    db
      .select({
        id: completedSurahs.id,
        surahId: completedSurahs.surahId,
        completedAt: completedSurahs.completedAt,
        nameEnglish: surahs.nameEnglish,
        nameArabic: surahs.nameArabic,
        nameTranslation: surahs.nameTranslation,
        ayahCount: surahs.ayahCount,
      })
      .from(completedSurahs)
      .innerJoin(surahs, eq(completedSurahs.surahId, surahs.id))
      .where(eq(completedSurahs.userId, user.id))
      .orderBy(desc(completedSurahs.completedAt)),
    db
      .select()
      .from(learningHistory)
      .where(eq(learningHistory.userId, user.id))
      .orderBy(desc(learningHistory.createdAt))
      .limit(30),
    db
      .select()
      .from(surahs)
      .where(eq(surahs.id, user.lastReadSurah))
      .limit(1),
  ]);

  return NextResponse.json({
    lastRead: {
      surahId: user.lastReadSurah,
      ayahNumber: user.lastReadAyah,
      surah: lastSurah[0] ?? null,
    },
    completedSurahs: completed,
    history,
  });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const action = String(body.action ?? "");

    if (action === "update_last_read") {
      const surahId = Number(body.surahId);
      const ayahNumber = Number(body.ayahNumber || 1);
      if (surahId >= 1 && surahId <= 114 && ayahNumber >= 1) {
        await db
          .update(users)
          .set({ lastReadSurah: surahId, lastReadAyah: ayahNumber })
          .where(eq(users.id, user.id));
      }
      return NextResponse.json({ ok: true });
    }

    if (action === "toggle_complete_surah") {
      const surahId = Number(body.surahId);
      if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) {
        return NextResponse.json({ error: "Invalid Surah ID." }, { status: 400 });
      }

      const existing = await db
        .select()
        .from(completedSurahs)
        .where(
          and(
            eq(completedSurahs.userId, user.id),
            eq(completedSurahs.surahId, surahId)
          )
        )
        .limit(1);

      if (existing.length > 0) {
        await db
          .delete(completedSurahs)
          .where(eq(completedSurahs.id, existing[0].id));
        return NextResponse.json({ completed: false });
      } else {
        await db
          .insert(completedSurahs)
          .values({ userId: user.id, surahId });
        const [surah] = await db
          .select()
          .from(surahs)
          .where(eq(surahs.id, surahId))
          .limit(1);
        await db.insert(learningHistory).values({
          userId: user.id,
          activityType: "completed_surah",
          reference: String(surahId),
          title: `Completed Surah ${surah?.nameEnglish ?? surahId}`,
        });
        return NextResponse.json({ completed: true });
      }
    }

    if (action === "log_history") {
      const activityType = String(body.activityType ?? "study_tafsir");
      const reference = String(body.reference ?? "");
      const title = String(body.title ?? "");
      if (reference && title) {
        await db.insert(learningHistory).values({
          userId: user.id,
          activityType,
          reference,
          title,
        });
      }
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch {
    return NextResponse.json(
      { error: "Unable to update progress." },
      { status: 500 }
    );
  }
}
