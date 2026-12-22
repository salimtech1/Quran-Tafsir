import { NextResponse } from "next/server";
import { db } from "@/db";
import { surahs } from "@/db/schema";
import { asc } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureSeeded();
    const list = await db.select().from(surahs).orderBy(asc(surahs.id));
    return NextResponse.json({ surahs: list });
  } catch (error) {
    console.error("Error fetching surahs:", error);
    return NextResponse.json(
      { error: "Unable to load Surahs." },
      { status: 500 }
    );
  }
}
