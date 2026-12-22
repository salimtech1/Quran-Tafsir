import React, { Suspense } from "react";
import { SearchClient } from "@/components/SearchClient";

export const dynamic = "force-dynamic";

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[var(--text-secondary)]">
          Loading Quran Search...
        </div>
      }
    >
      <SearchClient />
    </Suspense>
  );
}
