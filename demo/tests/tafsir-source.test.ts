import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchCommentary, TAFSIR_RELEASE } from "../src/lib/tafsir-source.ts";

const slug = "en-tafisr-ibn-kathir";
const surah = 49;
const ayah = 7;
const call = (request: typeof fetch) => fetchCommentary(slug, surah, ayah, request);
const json = (value: unknown, status = 200) => Response.json(value, { status });

test("pins the corrected release, retains source slug and exact text", async () => {
  assert.equal(TAFSIR_RELEASE, "v1.3.0");
  const original = "  source text\n";
  const result = await call(async (url) => {
    assert.equal(url, "https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@v1.3.0/tafsir/en-tafisr-ibn-kathir/49/7.json");
    return json({ surah, ayah, text: original });
  });
  assert.deepEqual(result, { status: "available", text: original });
});

test("only an actual 404 is a missing digital entry", async () => {
  assert.deepEqual(await call(async () => new Response(null, {status:404})), { status:"missing", text:null });
  for (const status of [403, 429, 500, 503]) {
    assert.deepEqual(await call(async () => new Response(null,{status})), {status:"unavailable", text:null});
  }
});

test("rejected, malformed, empty and mismatched responses are unavailable", async () => {
  const cases: Array<typeof fetch> = [
    async () => { throw new TypeError("network failed"); },
    async () => new Response("invalid json"),
    async () => json({ surah: 48, ayah, text: "other reference" }),
    async () => json({ surah, ayah: 6, text: "other reference" }),
    async () => json({ text: "no verse metadata" }),
    async () => json({ surah, ayah, text: "   " }),
    async () => json({ surah, ayah, text: null }),
  ];
  for (const request of cases) assert.deepEqual(await call(request), {status:"unavailable", text:null});
});
