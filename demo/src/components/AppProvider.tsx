"use client";
import {demoFetch as fetch} from "../lib/demo-api";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type DisplayMode =
  | "arabic_only"
  | "arabic_transliteration"
  | "arabic_translation"
  | "arabic_translation_tafsir";

export type LineSpacing = "compact" | "normal" | "relaxed";

export interface UserProfile {
  id: number;
  username: string;
  email: string | null;
  preferredLanguage: string;
  displayMode: DisplayMode;
  fontSize: number;
  lineSpacing: LineSpacing;
  theme: "light" | "dark";
  lastReadSurah: number;
  lastReadAyah: number;
  createdAt?: string;
}

export interface ReadingPrefs {
  preferredLanguage: string;
  displayMode: DisplayMode;
  fontSize: number;
  lineSpacing: LineSpacing;
  theme: "light" | "dark";
}

const DEFAULT_PREFS: ReadingPrefs = {
  preferredLanguage: "en.sahih",
  displayMode: "arabic_translation",
  fontSize: 30,
  lineSpacing: "relaxed",
  theme: "light",
};

interface AppContextValue {
  user: UserProfile | null;
  authLoading: boolean;
  prefs: ReadingPrefs;
  updatePrefs: (patch: Partial<ReadingPrefs>) => Promise<void>;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
  notify: (message: string, tone?: "success" | "error" | "info") => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [prefs, setPrefs] = useState<ReadingPrefs>(DEFAULT_PREFS);
  const [toast, setToast] = useState<{
    message: string;
    tone: "success" | "error" | "info";
  } | null>(null);

  const applyThemeClass = useCallback((theme: "light" | "dark") => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  }, []);

  const notify = useCallback(
    (message: string, tone: "success" | "error" | "info" = "success") => {
      setToast({ message, tone });
      setTimeout(() => {
        setToast((prev) => (prev?.message === message ? null : prev));
      }, 3400);
    },
    []
  );

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
          const serverPrefs: ReadingPrefs = {
            preferredLanguage: data.user.preferredLanguage || "en.sahih",
            displayMode: data.user.displayMode || "arabic_translation",
            fontSize: data.user.fontSize || 30,
            lineSpacing: data.user.lineSpacing || "relaxed",
            theme: data.user.theme === "dark" ? "dark" : "light",
          };
          setPrefs(serverPrefs);
          applyThemeClass(serverPrefs.theme);
          if (typeof window !== "undefined") {
            localStorage.setItem("albayan_prefs", JSON.stringify(serverPrefs));
          }
          return;
        }
      }
      setUser(null);
    } catch {
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, [applyThemeClass]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("albayan_prefs");
        if (stored) {
          const parsed = JSON.parse(stored) as Partial<ReadingPrefs>;
          const merged = { ...DEFAULT_PREFS, ...parsed };
          setPrefs(merged);
          applyThemeClass(merged.theme);
        }
      } catch {
        // ignore
      }
    }
    refreshUser();
  }, [applyThemeClass, refreshUser]);

  const updatePrefs = useCallback(
    async (patch: Partial<ReadingPrefs>) => {
      setPrefs((prev) => {
        const next = { ...prev, ...patch };
        if (patch.theme) applyThemeClass(patch.theme);
        if (typeof window !== "undefined") {
          localStorage.setItem("albayan_prefs", JSON.stringify(next));
        }
        return next;
      });

      if (user) {
        try {
          const res = await fetch("/api/auth/me", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(patch),
          });
          if (res.ok) {
            const data = await res.json();
            if (data.user) setUser(data.user);
          }
        } catch {
          // ignore silent sync error
        }
      }
    },
    [applyThemeClass, user]
  );

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    notify("Signed out successfully.", "info");
  }, [notify]);

  return (
    <AppContext.Provider
      value={{
        user,
        authLoading,
        prefs,
        updatePrefs,
        refreshUser,
        logout,
        notify,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium shadow-xl border backdrop-blur-md transition-all animate-fade-slide ${
            toast.tone === "error"
              ? "bg-red-950/95 text-red-100 border-red-700"
              : toast.tone === "info"
              ? "bg-slate-900/95 text-slate-100 border-slate-700"
              : "bg-emerald-950/95 text-emerald-50 border-emerald-700"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              toast.tone === "error"
                ? "bg-red-400"
                : toast.tone === "info"
                ? "bg-amber-300"
                : "bg-emerald-400"
            }`}
          />
          {toast.message}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
