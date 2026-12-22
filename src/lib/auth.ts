import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

const SESSION_COOKIE = "albayan_session";

function getSecretKey(): Uint8Array {
  const secret =
    process.env.AUTH_SECRET ||
    process.env.JWT_SECRET ||
    process.env.DATABASE_URL ||
    "al-bayan-tafsir-secret-fallback";
  return new TextEncoder().encode(secret);
}

export interface SafeUser {
  id: number;
  username: string;
  email: string | null;
  preferredLanguage: string;
  displayMode: string;
  fontSize: number;
  lineSpacing: string;
  theme: string;
  lastReadSurah: number;
  lastReadAyah: number;
  createdAt: Date;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSessionToken(userId: number, username: string) {
  return new SignJWT({ userId, username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(getSecretKey());
}

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentUser(): Promise<SafeUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, getSecretKey());
    const userId = Number(payload.userId);
    if (!userId || Number.isNaN(userId)) return null;

    const rows = await db
      .select({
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
      })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    return rows[0] ?? null;
  } catch {
    return null;
  }
}
