import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { ayahs, bookmarks, dailyLessons, surahs } from "@/db/schema";
import { and, desc, eq, inArray } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const rows = await db
    .select()
    .from(bookmarks)
    .where(eq(bookmarks.userId, user.id))
    .orderBy(desc(bookmarks.createdAt));

  const verseKeys = Array.from(new Set(rows.map((r) => r.verseKey)));
  const lessonIds = Array.from(
    new Set(rows.map((r) => r.dailyLessonId).filter((id): id is number => id !== null))
  );

  const [verseRows, lessonRows] = await Promise.all([
    verseKeys.length > 0
      ? db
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
          .where(inArray(ayahs.verseKey, verseKeys))
      : Promise.resolve([]),
    lessonIds.length > 0
      ? db
          .select()
          .from(dailyLessons)
          .where(inArray(dailyLessons.id, lessonIds))
      : Promise.resolve([]),
  ]);

  const verseMap = new Map(verseRows.map((v) => [v.verseKey, v]));
  const lessonMap = new Map(lessonRows.map((l) => [l.id, l]));

  return NextResponse.json({
    bookmarks: rows.map((r) => ({
      ...r,
      verse: verseMap.get(r.verseKey) ?? null,
      dailyLesson: r.dailyLessonId ? lessonMap.get(r.dailyLessonId) ?? null : null,
    })),
  });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const type = String(body.type ?? "ayah");
    const verseKey = String(body.verseKey ?? "").trim();
    const tafsirSource = body.tafsirSource ? String(body.tafsirSource) : null;
    const dailyLessonId = body.dailyLessonId ? Number(body.dailyLessonId) : null;
    const note = body.note ? String(body.note).trim() : null;

    if (!["ayah", "tafsir", "daily_lesson"].includes(type) || !verseKey) {
      return NextResponse.json(
        { error: "Valid bookmark type and verse key are required." },
        { status: 400 }
      );
    }

    // Prevent exact duplicates for same type + verseKey (+ tafsirSource/dailyLessonId)
    const existing = await db
      .select()
      .from(bookmarks)
      .where(
        and(
          eq(bookmarks.userId, user.id),
          eq(bookmarks.type, type),
          eq(bookmarks.verseKey, verseKey)
        )
      );

    const dup = existing.find(
      (b) =>
        (type === "ayah" && b.verseKey === verseKey) ||
        (type === "tafsir" && b.tafsirSource === tafsirSource) ||
        (type === "daily_lesson" && b.dailyLessonId === dailyLessonId)
    );

    if (dup) {
      return NextResponse.json({ bookmark: dup, alreadySaved: true });
    }

    const [created] = await db
      .insert(bookmarks)
      .values({
        userId: user.id,
        type,
        verseKey,
        tafsirSource,
        dailyLessonId,
        note,
      })
      .returning();

    return NextResponse.json({ bookmark: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to save bookmark." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const idParam = req.nextUrl.searchParams.get("id");
  const verseKey = req.nextUrl.searchParams.get("verseKey");
  const type = req.nextUrl.searchParams.get("type");

  if (idParam) {
    const id = Number(idParam);
    await db
      .delete(bookmarks)
      .where(and(eq(bookmarks.id, id), eq(bookmarks.userId, user.id)));
    return NextResponse.json({ ok: true });
  }

  if (verseKey && type) {
    await db
      .delete(bookmarks)
      .where(
        and(
          eq(bookmarks.userId, user.id),
          eq(bookmarks.verseKey, verseKey),
          eq(bookmarks.type, type)
        )
      );
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    { error: "Provide bookmark id or verseKey+type." },
    { status: 400 }
  );
}
