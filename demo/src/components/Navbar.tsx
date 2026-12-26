"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Bookmark,
  Compass,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
  BookMarked,
  Info,
} from "lucide-react";
import { useApp } from "./AppProvider";

const PRIMARY_LINKS = [
  { href: "/", label: "Home", icon: Sparkles },
  { href: "/quran", label: "Quran", icon: BookOpen },
  { href: "/tafsir", label: "Tafsir", icon: BookMarked },
  { href: "/topics", label: "Topics", icon: Compass },
  { href: "/daily-lessons", label: "Daily Lesson", icon: Sparkles },
  { href: "/search", label: "Search", icon: Search },
  { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/about", label: "About", icon: Info },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, prefs, updatePrefs } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleTheme = () => {
    updatePrefs({ theme: prefs.theme === "dark" ? "light" : "dark" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-warm)] bg-[var(--bg-ivory)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-amber-300 shadow-sm ring-1 ring-amber-500/30 transition-transform group-hover:scale-105 dark:bg-emerald-800">
            <span className="font-arabic text-xl leading-none">البيان</span>
          </div>
          <div>
            <div className="font-editorial text-xl font-bold tracking-tight text-emerald-950 dark:text-emerald-100">
              Al-Bayan
            </div>
            <div className="text-[11px] font-medium uppercase tracking-widest text-amber-700 dark:text-amber-400">
              Quran &amp; Tafsir
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {PRIMARY_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-emerald-900/10 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300"
                    : "text-[var(--text-secondary)] hover:bg-emerald-900/5 hover:text-[var(--text-primary)] dark:hover:bg-emerald-500/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/search"
            aria-label="Search Quran"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-warm)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-emerald-700/40 hover:text-emerald-800 dark:hover:text-emerald-300"
          >
            <Search className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light or dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-warm)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-emerald-700/40 hover:text-emerald-800 dark:hover:text-amber-300"
          >
            {prefs.theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {user ? (
            <Link
              href="/profile"
              className="hidden items-center gap-2 rounded-lg border border-emerald-800/20 bg-emerald-900/5 px-3 py-1.5 text-sm font-medium text-emerald-900 transition hover:bg-emerald-900/10 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200 sm:flex"
            >
              <User className="h-4 w-4" />
              <span>{user.username}</span>
            </Link>
          ) : (
            <Link
              href="/auth"
              className="hidden rounded-lg bg-emerald-900 px-3.5 py-2 text-sm font-medium text-amber-50 shadow-sm transition hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 sm:inline-flex"
            >
              Sign In
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-warm)] bg-[var(--bg-card)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-warm)] bg-[var(--bg-ivory)] px-4 py-4 lg:hidden animate-fade-slide">
          <div className="grid grid-cols-2 gap-2">
            {PRIMARY_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-emerald-900 text-amber-50"
                      : "bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-warm)]"
                  }`}
                >
                  <Icon className="h-4 w-4 opacity-80" />
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={user ? "/profile" : "/auth"}
              onClick={() => setMobileOpen(false)}
              className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-medium text-amber-50"
            >
              <User className="h-4 w-4" />
              {user ? `Profile (${user.username})` : "Sign In / Create Account"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
