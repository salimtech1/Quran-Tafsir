import {
  pgTable,
  serial,
  integer,
  text,
  boolean,
  timestamp,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";

export const surahs = pgTable("surahs", {
  id: integer("id").primaryKey(), // 1..114
  nameArabic: text("name_arabic").notNull(),
  nameEnglish: text("name_english").notNull(),
  nameTranslation: text("name_translation").notNull(),
  revelationType: text("revelation_type").notNull(), // Meccan | Medinan
  ayahCount: integer("ayah_count").notNull(),
  revelationOrder: integer("revelation_order"),
  introduction: text("introduction").notNull(),
});

export const ayahs = pgTable(
  "ayahs",
  {
    id: integer("id").primaryKey(), // global 1..6236
    surahId: integer("surah_id")
      .notNull()
      .references(() => surahs.id),
    numberInSurah: integer("number_in_surah").notNull(),
    verseKey: text("verse_key").notNull().unique(), // e.g. "2:255"
    textArabic: text("text_arabic").notNull(),
    textSearch: text("text_search").notNull(), // normalized Arabic without diacritics
    transliteration: text("transliteration").notNull(),
    textSaheeh: text("text_saheeh").notNull(),
    juz: integer("juz").notNull(),
    page: integer("page").notNull(),
    hizbQuarter: integer("hizb_quarter").notNull(),
    sajda: boolean("sajda").notNull().default(false),
  },
  (table) => [
    index("ayahs_surah_idx").on(table.surahId, table.numberInSurah),
    index("ayahs_verse_key_idx").on(table.verseKey),
  ]
);

export const translationCache = pgTable(
  "translation_cache",
  {
    id: serial("id").primaryKey(),
    edition: text("edition").notNull(),
    surahId: integer("surah_id").notNull(),
    ayahNumber: integer("ayah_number").notNull(),
    verseKey: text("verse_key").notNull(),
    text: text("text").notNull(),
  },
  (table) => [
    uniqueIndex("translation_edition_verse_idx").on(table.edition, table.verseKey),
    index("translation_edition_surah_idx").on(table.edition, table.surahId),
  ]
);

export const tafsirCache = pgTable(
  "tafsir_cache",
  {
    id: serial("id").primaryKey(),
    sourceSlug: text("source_slug").notNull(),
    surahId: integer("surah_id").notNull(),
    ayahNumber: integer("ayah_number").notNull(),
    verseKey: text("verse_key").notNull(),
    text: text("text").notNull(),
  },
  (table) => [
    uniqueIndex("tafsir_slug_verse_idx").on(table.sourceSlug, table.verseKey),
  ]
);

export const topics = pgTable("topics", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  titleArabic: text("title_arabic").notNull(),
  summary: text("summary").notNull(),
  educationalOverview: text("educational_overview").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
});

export const topicVerses = pgTable("topic_verses", {
  id: serial("id").primaryKey(),
  topicId: integer("topic_id")
    .notNull()
    .references(() => topics.id, { onDelete: "cascade" }),
  verseKey: text("verse_key").notNull(),
  tafsirSource: text("tafsir_source").notNull(),
  tafsirSummary: text("tafsir_summary").notNull(),
  keyLesson: text("key_lesson").notNull(),
  practicalApplication: text("practical_application").notNull(),
  relatedVerseKeys: text("related_verse_keys").notNull().default("[]"),
  displayOrder: integer("display_order").notNull().default(0),
});

export const dailyLessons = pgTable("daily_lessons", {
  id: serial("id").primaryKey(),
  dayIndex: integer("day_index").notNull().unique(),
  verseKey: text("verse_key").notNull(),
  title: text("title").notNull(),
  tafsirReference: text("tafsir_reference").notNull(),
  tafsirHighlight: text("tafsir_highlight").notNull(),
  keyLesson: text("key_lesson").notNull(),
  practicalExample: text("practical_example").notNull(),
  reflectionQuestion: text("reflection_question").notNull(),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email"),
  passwordHash: text("password_hash").notNull(),
  preferredLanguage: text("preferred_language").notNull().default("en.sahih"),
  displayMode: text("display_mode").notNull().default("arabic_translation"),
  fontSize: integer("font_size").notNull().default(30),
  lineSpacing: text("line_spacing").notNull().default("relaxed"),
  theme: text("theme").notNull().default("light"),
  lastReadSurah: integer("last_read_surah").notNull().default(1),
  lastReadAyah: integer("last_read_ayah").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bookmarks = pgTable(
  "bookmarks",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(), // 'ayah' | 'tafsir' | 'daily_lesson'
    verseKey: text("verse_key").notNull(),
    tafsirSource: text("tafsir_source"),
    dailyLessonId: integer("daily_lesson_id"),
    note: text("note"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("bookmarks_user_idx").on(table.userId)]
);

export const completedSurahs = pgTable(
  "completed_surahs",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    surahId: integer("surah_id")
      .notNull()
      .references(() => surahs.id),
    completedAt: timestamp("completed_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("completed_user_surah_idx").on(table.userId, table.surahId),
  ]
);

export const learningHistory = pgTable(
  "learning_history",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    activityType: text("activity_type").notNull(),
    reference: text("reference").notNull(),
    title: text("title").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("history_user_idx").on(table.userId)]
);
