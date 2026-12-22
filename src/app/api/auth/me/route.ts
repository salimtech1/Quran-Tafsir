import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json({ user });
}

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const updates: Partial<typeof users.$inferInsert> = {};

    if (typeof body.preferredLanguage === "string") {
      updates.preferredLanguage = body.preferredLanguage;
    }
    if (
      typeof body.displayMode === "string" &&
      [
        "arabic_only",
        "arabic_transliteration",
        "arabic_translation",
        "arabic_translation_tafsir",
      ].includes(body.displayMode)
    ) {
      updates.displayMode = body.displayMode;
    }
    if (typeof body.fontSize === "number") {
      updates.fontSize = Math.min(48, Math.max(20, Math.round(body.fontSize)));
    }
    if (
      typeof body.lineSpacing === "string" &&
      ["compact", "normal", "relaxed"].includes(body.lineSpacing)
    ) {
      updates.lineSpacing = body.lineSpacing;
    }
    if (body.theme === "light" || body.theme === "dark") {
      updates.theme = body.theme;
    }
    if (
      typeof body.lastReadSurah === "number" &&
      body.lastReadSurah >= 1 &&
      body.lastReadSurah <= 114
    ) {
      updates.lastReadSurah = body.lastReadSurah;
    }
    if (typeof body.lastReadAyah === "number" && body.lastReadAyah >= 1) {
      updates.lastReadAyah = body.lastReadAyah;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ user });
    }

    const [updated] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, user.id))
      .returning({
        id: users.id,
        username: users.username,
        email: users.email,
        preferredLanguage: users.preferredLanguage,
        displayMode: users.displayMode,
        fontSize: users.fontSize,
        lineSpacing: users.lineSpacing,
        theme: users.theme,
        lastReadSurah: users.lastReadSurah,
        lastReadAyah: users.lastReadAyah,
        createdAt: users.createdAt,
      });

    return NextResponse.json({ user: updated });
  } catch {
    return NextResponse.json(
      { error: "Unable to update preferences." },
      { status: 500 }
    );
  }
}
