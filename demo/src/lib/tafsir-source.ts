/** Exact upstream release containing source-mapping corrections. */
export const TAFSIR_RELEASE = "v1.3.0";

export type CommentaryResult =
  | { status: "available"; text: string }
  | { status: "missing" | "unavailable"; text: null };

export async function fetchCommentary(
  slug: string,
  surah: number,
  ayah: number,
  request: typeof fetch = fetch
): Promise<CommentaryResult> {
  const unavailable = { status: "unavailable", text: null } as const;
  try {
    const url = `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@${TAFSIR_RELEASE}/tafsir/${encodeURIComponent(slug)}/${surah}/${ayah}.json`;
    const response = await request(url, { signal: AbortSignal.timeout(15000) });
    if (response.status === 404) {
      return { status: "missing", text: null };
    }
    if (!response.ok) return unavailable;
    const record = await response.json();
    // A response for any other reference, or malformed/empty JSON, must
    // never be presented as commentary for this ayah or as a known absence.
    if (
      record?.surah !== surah ||
      record?.ayah !== ayah ||
      typeof record.text !== "string" ||
      !record.text.trim()
    ) {
      return unavailable;
    }
    return { status: "available", text: record.text };
  } catch {
    return unavailable;
  }
}
