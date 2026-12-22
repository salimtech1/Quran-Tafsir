import React from "react";

export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-5xl flex-col items-center justify-center px-4 py-16">
      <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-2xl bg-emerald-900 text-amber-300 shadow-sm">
        <span className="font-arabic text-2xl">البيان</span>
      </div>
      <p className="mt-4 text-xs font-medium uppercase tracking-widest text-[var(--text-secondary)]">
        Loading Sacred Knowledge...
      </p>
    </div>
  );
}
