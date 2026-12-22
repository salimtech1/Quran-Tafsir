import React, { Suspense } from "react";
import { db } from "@/db";
import { topics, topicVerses } from "@/db/schema";
import { asc } from "drizzle-orm";
import { ensureSeeded } from "@/db/seed";
import { TopicsClient } from "@/components/TopicsClient";

export const dynamic = "force-dynamic";

export default async function TopicsPage() {
  await ensureSeeded();
  const [allTopics, allTopicVerses] = await Promise.all([
    db.select().from(topics).orderBy(asc(topics.displayOrder)),
    db.select({ topicId: topicVerses.topicId }).from(topicVerses),
  ]);

  const countMap = new Map<number, number>();
  for (const row of allTopicVerses) {
    countMap.set(row.topicId, (countMap.get(row.topicId) ?? 0) + 1);
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[var(--text-secondary)]">
          Loading Quranic Topics...
        </div>
      }
    >
      <TopicsClient
        topics={allTopics.map((t) => ({
          ...t,
          verseCount: countMap.get(t.id) ?? 0,
        }))}
      />
    </Suspense>
  );
}
