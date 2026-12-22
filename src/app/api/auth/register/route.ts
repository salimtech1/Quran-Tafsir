import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import {
  createSessionToken,
  hashPassword,
  setSessionCookie,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const username = String(body.username ?? "").trim();
    const emailRaw = body.email ? String(body.email).trim().toLowerCase() : null;
    const email = emailRaw && emailRaw.length > 0 ? emailRaw : null;
    const password = String(body.password ?? "");
    const preferredLanguage = String(body.preferredLanguage ?? "en.sahih");
    const displayMode = String(body.displayMode ?? "arabic_translation");
    const theme = body.theme === "dark" ? "dark" : "light";

    if (username.length < 3 || username.length > 32) {
      return NextResponse.json(
        { error: "Username must be between 3 and 32 characters." },
        { status: 400 }
      );
    }
    if (!/^[a-zA-Z0-9_.-]+$/.test(username)) {
      return NextResponse.json(
        { error: "Username can only contain letters, numbers, underscores, dots, and hyphens." },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const existingUsername = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.username, username))
      .limit(1);

    if (existingUsername.length > 0) {
      return NextResponse.json(
        { error: "That username is already taken." },
        { status: 409 }
      );
    }

    if (email) {
      const existingEmail = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, email))
        .limit(1);
      if (existingEmail.length > 0) {
        return NextResponse.json(
          { error: "An account with this email already exists." },
          { status: 409 }
        );
      }
    }

    const passwordHash = await hashPassword(password);
    const [created] = await db
      .insert(users)
      .values({
        username,
        email,
        passwordHash,
        preferredLanguage,
        displayMode,
        theme,
        fontSize: 30,
        lineSpacing: "relaxed",
        lastReadSurah: 1,
        lastReadAyah: 1,
      })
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

    const token = await createSessionToken(created.id, created.username);
    await setSessionCookie(token);

    return NextResponse.json({ user: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create account right now." },
      { status: 500 }
    );
  }
}
