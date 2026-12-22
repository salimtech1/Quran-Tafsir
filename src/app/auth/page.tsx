"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, Sparkles, User } from "lucide-react";
import { TRANSLATION_EDITIONS } from "@/lib/quran-meta";
import { DisplayMode, useApp } from "@/components/AppProvider";

export default function AuthPage() {
  const router = useRouter();
  const { refreshUser, notify } = useApp();
  const [mode, setMode] = useState<"login" | "register">("login");

  // Login fields
  const [identifier, setIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register onboarding fields
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("en.sahih");
  const [displayMode, setDisplayMode] =
    useState<DisplayMode>("arabic_translation");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        return;
      }
      await refreshUser();
      notify(`Assalamu 'alaykum, ${data.user.username}!`);
      router.push("/profile");
    } catch {
      setError("Network error while signing in.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          email: email.trim() || null,
          password,
          preferredLanguage,
          displayMode,
          theme,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed.");
        return;
      }
      await refreshUser();
      notify(`Welcome to Al-Bayan, ${data.user.username}!`);
      router.push("/quran");
    } catch {
      setError("Network error while creating account.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="islamic-lattice-bg mx-auto flex min-h-[75vh] max-w-lg items-center px-4 py-12 animate-fade-slide">
      <div className="w-full rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-md sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-900 text-amber-300 shadow-sm">
            <span className="font-arabic text-2xl">البيان</span>
          </div>
          <h1 className="font-editorial mt-3 text-3xl font-bold text-[var(--text-primary)]">
            {mode === "login" ? "Welcome Back" : "Begin Your Study"}
          </h1>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Save bookmarks, Tafsir notes, completed Surahs, and reading
            preferences.
          </p>
        </div>

        {/* Tab Switch */}
        <div className="mt-6 grid grid-cols-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory-muted)] p-1">
          <button
            type="button"
            onClick={() => {
              setError(null);
              setMode("login");
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === "login"
                ? "bg-emerald-900 text-amber-50 shadow-xs"
                : "text-[var(--text-secondary)]"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setError(null);
              setMode("register");
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === "register"
                ? "bg-emerald-900 text-amber-50 shadow-xs"
                : "text-[var(--text-secondary)]"
            }`}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </div>
        )}

        {mode === "login" ? (
          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Username or Email
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-3 py-2.5">
                <User className="h-4 w-4 text-[var(--text-secondary)]" />
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter your username or email"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Password
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-3 py-2.5">
                <Lock className="h-4 w-4 text-[var(--text-secondary)]" />
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-emerald-900 py-3 text-sm font-semibold text-amber-50 shadow-sm transition hover:bg-emerald-800 disabled:opacity-50"
            >
              {submitting ? "Signing in..." : "Sign In"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Username <span className="text-amber-700">*</span>
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-3 py-2.5">
                <User className="h-4 w-4 text-[var(--text-secondary)]" />
                <input
                  type="text"
                  required
                  minLength={3}
                  maxLength={32}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. aisha_student"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Email (Optional)
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-3 py-2.5">
                <Mail className="h-4 w-4 text-[var(--text-secondary)]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="optional@example.com"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Password <span className="text-amber-700">*</span>
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-3 py-2.5">
                <Lock className="h-4 w-4 text-[var(--text-secondary)]" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            {/* Onboarding Reading Preferences */}
            <div className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-ivory-muted)]/60 p-3.5 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900 dark:text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Initial Reading Preferences
              </div>

              <div>
                <label className="mb-1 block text-[11px] text-[var(--text-secondary)]">
                  Preferred Translation
                </label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border-warm)] bg-[var(--bg-card)] px-2.5 py-2 text-xs outline-none"
                >
                  {TRANSLATION_EDITIONS.map((ed) => (
                    <option key={ed.id} value={ed.id}>
                      {ed.languageLabel} — {ed.translator}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-[11px] text-[var(--text-secondary)]">
                    Reading Mode
                  </label>
                  <select
                    value={displayMode}
                    onChange={(e) =>
                      setDisplayMode(e.target.value as DisplayMode)
                    }
                    className="w-full rounded-lg border border-[var(--border-warm)] bg-[var(--bg-card)] px-2 py-2 text-xs outline-none"
                  >
                    <option value="arabic_only">Arabic Only</option>
                    <option value="arabic_transliteration">
                      Arabic + Translit
                    </option>
                    <option value="arabic_translation">
                      Arabic + Translation
                    </option>
                    <option value="arabic_translation_tafsir">
                      Arabic + Trans + Tafsir
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] text-[var(--text-secondary)]">
                    Theme
                  </label>
                  <select
                    value={theme}
                    onChange={(e) =>
                      setTheme(e.target.value === "dark" ? "dark" : "light")
                    }
                    className="w-full rounded-lg border border-[var(--border-warm)] bg-[var(--bg-card)] px-2 py-2 text-xs outline-none"
                  >
                    <option value="light">Warm Ivory (Light)</option>
                    <option value="dark">Midnight (Dark)</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-emerald-900 py-3 text-sm font-semibold text-amber-50 shadow-sm transition hover:bg-emerald-800 disabled:opacity-50"
            >
              {submitting ? "Creating account..." : "Create Account & Begin"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
