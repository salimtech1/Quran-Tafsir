<div align="center">

# Al-Bayan · Quran-Tafsir

### القرآن الكريم — Read, reflect, and learn

A thoughtful Quran reader and Islamic learning platform with clear source attribution, a calm interface, and tools for regular study.

**[Explore the live website](https://salimtech1.github.io/Quran-Tafsir/)** · [Alternate ChatGPT Sites deployment](https://quran-tafsir.sarimu-7620.chatgpt.site)

The public guest edition uses live Quran and Tafsir sources, and stores reading preferences and bookmarks in your browser. It does not require an account. The full-stack PostgreSQL edition remains in this repository. GitHub Pages hosts the guest edition independently of ChatGPT subscriptions. Local bookmarks and preferences are specific to each website address, and do not automatically move between hosts.

[Features](#features) · [Screenshots](#screenshots) · [Quick start](#quick-start) · [Sources](#sources--methodology)

</div>

---

## Features

- **Quran reader:** Browse all 114 Surahs, read Uthmani Arabic, and explore translations and transliteration.
- **Tafsir studio:** Compare commentary from attributed sources.
- **Thematic study:** Explore curated topics, connected verses, lessons, and reflections.
- **Daily lessons:** Build a regular study routine with educational prompts.
- **Search:** Find Surahs, verses and topics by text or verse reference.
- **Reading preferences:** Adjust theme, font size, line spacing and display mode.
- **Full-stack edition:** Personal accounts, saved bookmarks, and reading progress backed by PostgreSQL.

## Screenshots

These are real screenshots from the live public guest edition.

[![Al-Bayan home page](docs/screenshots/home.jpg)](https://salimtech1.github.io/Quran-Tafsir/)

| Quran Explorer | Surah reader |
| :---: | :---: |
| ![Directory of Quran Surahs](docs/screenshots/quran-directory.jpg) | ![Surah Al-Faatiha Arabic and translation](docs/screenshots/reader.jpg) |

**Tafsir Studio**

![Tafsir Studio showing Ayat al-Kursi](docs/screenshots/tafsir.jpg)

## Tech stack

| Layer | Technology |
| :--- | :--- |
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4, Lucide icons |
| Database | PostgreSQL, Drizzle ORM |
| Authentication | JWT sessions, bcrypt password hashing |
| Data sources | AlQuran Cloud API, tafsir_api source compilation |

## Quick start

You can run the full-stack edition locally with **Node.js 22+**, npm and PostgreSQL. The app needs internet access to load Quran editions and tafsir source material.

```bash
git clone https://github.com/salimtech1/Quran-Tafsir.git
cd Quran-Tafsir
npm ci
cp .env.example .env
```

Create a PostgreSQL database named `app_db`, or use an existing database. Edit `.env` with its connection string and a unique random authentication secret (`openssl rand -hex 32`). Never commit your real credentials.

```env
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
AUTH_SECRET=<your-random-secret>
```

Then initialize and run the app:

```bash
npm run db:push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For PostgreSQL connection details and schema migrations, consult the [Drizzle documentation](https://orm.drizzle.team/).

### Public guest edition

To run or build the same guest edition as the public deployment:

```bash
cd demo
npm ci
npm run dev
# or: npm run build
```

Deploy the generated `demo/dist/` directory to a static host. This repository publishes that build from the `gh-pages` branch. This edition uses React/Vite, hash navigation and local browser storage; it does not support cloud accounts or cross-device sync. See [demo/README.md](demo/README.md).

### Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run typecheck` | Check TypeScript |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Initialize or update the database schema |
| `npm run db:seed` | Import Quran passages and curated educational content |

### Project structure

```text
src/
├── app/            # Next.js pages and API routes
├── components/     # Reader, Tafsir Studio and learning UI
├── db/             # PostgreSQL schema, client and seed logic
└── lib/            # Quran metadata, curated content and authentication
scripts/            # Setup and database commands
demo/               # Reproducible public guest edition
docs/screenshots/   # Actual app screenshots
```

## Sources & methodology

Quran text and translated editions are fetched through [AlQuran Cloud](https://alquran.cloud/). Tafsir texts are fetched from the [tafsir_api compilation](https://github.com/spa5k/tafsir_api); the application identifies their respective authors and source editions. External translations and commentary retain their own rights and terms.

The thematic guides and daily reflections are educational summaries, not primary Tafsir texts or religious rulings. Refer to qualified scholars and original sources for questions that require authoritative interpretation.

The full-stack application is intended for local development; review production security, hosting, database backups, abuse protection and content rights before launching public account registration. Do not publish secrets or private user data.

---

Made for accessible, respectful Quran study.
