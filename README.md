# Quran-Tafsir — Al-Bayan

**Al-Bayan** is a Quran Tafsir & Islamic Learning Platform built with Next.js and PostgreSQL. Read the entire Noble Quran, study classical Tafsir, explore thematic teachings, and apply Quranic guidance daily.

## Features

- **Quran Reader** — All 114 Surahs / 6,236 Ayahs in Uthmani script, with multiple translations (Saheeh International, Pickthall, Yusuf Ali, Muhammad Asad, Hamidullah, Jalandhry, and more).
- **Tafsir Inspector** — Classical and contemporary Tafsir displayed with clear attribution to author, era, and source compilation.
- **Topics** — Curated thematic guides linking verses, Tafsir summaries, key lessons, and practical applications.
- **Daily Lessons** — Short curated lessons for consistent daily study.
- **Search** — Search across the Quran text, translations, and Tafsir.
- **Bookmarks & Reading Progress** — Save verses and track your last read position.
- **User Accounts** — Register / sign in with JWT sessions (bcrypt-hashed passwords), plus profile preferences (language, theme, font size, line spacing, display mode).
- **About Page** — Methodology, principles, and sources.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router) + React 19
- TypeScript
- Tailwind CSS 4
- PostgreSQL + [Drizzle ORM](https://orm.drizzle.team/)
- `jose` (JWT sessions) and `bcryptjs` (password hashing)
- `lucide-react` icons

## Getting Started

### 1. Prerequisites

- Node.js 20+
- A PostgreSQL database

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and fill in your values:

```env
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
AUTH_SECRET=change-me-to-a-long-random-string
```

### 4. Set up the database schema

```bash
npx drizzle-kit push
```

### 5. Seed the database (Surahs, Ayahs, Topics, Daily Lessons)

The seed script loads the Quran text from Al-Quran Cloud, so an internet connection is required.

```bash
npx tsx src/db/seed.ts
```

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

## Project Structure

```
src/
├── app/                 # App Router pages & API routes
│   ├── about/           # Methodology & sources
│   ├── api/             # REST API (auth, surahs, tafsir, topics, search, bookmarks, progress, daily-lessons, health)
│   ├── auth/            # Sign in / register
│   ├── bookmarks/       # Saved verses
│   ├── daily-lessons/   # Daily lessons
│   ├── profile/         # User profile & preferences
│   ├── quran/           # Surah directory & reader
│   ├── search/          # Search
│   ├── tafsir/          # Tafsir browser
│   └── topics/          # Thematic guides
├── components/          # UI components
├── db/                  # Drizzle schema, client & seed script
└── lib/                 # Auth helpers, Quran metadata & curated content
```

## Attribution

Quranic text is sourced from the verified Uthmani script dataset via [Al-Quran Cloud](https://alquran.cloud/). Classical and contemporary Tafsir are displayed verbatim from established editions with attribution to their authors and sources.
