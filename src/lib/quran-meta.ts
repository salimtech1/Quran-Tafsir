export interface TranslationEdition {
  id: string;
  language: string;
  languageLabel: string;
  translator: string;
  description: string;
}

export const TRANSLATION_EDITIONS: TranslationEdition[] = [
  {
    id: "en.sahih",
    language: "en",
    languageLabel: "English",
    translator: "Saheeh International",
    description:
      "Clear, faithful contemporary English translation widely recognized for accuracy.",
  },
  {
    id: "en.pickthall",
    language: "en",
    languageLabel: "English",
    translator: "Mohammed Marmaduke Pickthall",
    description: "Classic English translation known for reverent literary phrasing.",
  },
  {
    id: "en.yusufali",
    language: "en",
    languageLabel: "English",
    translator: "Abdullah Yusuf Ali",
    description: "Renowned English translation with expressive cadence.",
  },
  {
    id: "en.asad",
    language: "en",
    languageLabel: "English",
    translator: "Muhammad Asad",
    description: "Thoughtful English rendering emphasizing linguistic nuance.",
  },
  {
    id: "fr.hamidullah",
    language: "fr",
    languageLabel: "Français",
    translator: "Muhammad Hamidullah",
    description: "Standard French translation by Dr. Muhammad Hamidullah.",
  },
  {
    id: "ur.jalandhry",
    language: "ur",
    languageLabel: "اردو (Urdu)",
    translator: "Fateh Muhammad Jalandhry",
    description: "Widely read classical Urdu translation.",
  },
  {
    id: "id.indonesian",
    language: "id",
    languageLabel: "Bahasa Indonesia",
    translator: "Kementerian Agama RI",
    description: "Official Indonesian Ministry of Religious Affairs translation.",
  },
  {
    id: "tr.diyanet",
    language: "tr",
    languageLabel: "Türkçe",
    translator: "Diyanet İşleri",
    description: "Turkish Directorate of Religious Affairs translation.",
  },
  {
    id: "de.bubenheim",
    language: "de",
    languageLabel: "Deutsch",
    translator: "A. S. F. Bubenheim & N. Elyas",
    description: "Widely referenced German translation.",
  },
  {
    id: "bn.bengali",
    language: "bn",
    languageLabel: "বাংলা (Bengali)",
    translator: "Muhiuddin Khan",
    description: "Classical Bengali translation.",
  },
  {
    id: "ru.kuliev",
    language: "ru",
    languageLabel: "Русский (Russian)",
    translator: "Elmir Kuliev",
    description: "Recognized Russian translation.",
  },
];

export interface TafsirSourceMeta {
  slug: string;
  name: string;
  author: string;
  era: string;
  language: "en" | "ar";
  category: "Classical" | "Contemporary" | "Concise" | "Context";
  description: string;
}

export const TAFSIR_SOURCES: TafsirSourceMeta[] = [
  {
    slug: "en-tafisr-ibn-kathir",
    name: "Tafsir Ibn Kathir",
    author: "Imam Isma'il ibn Umar ibn Kathir (d. 774 AH / 1373 CE)",
    era: "8th Century AH",
    language: "en",
    category: "Classical",
    description:
      "One of the most authoritative classical Sunni exegeses, interpreting the Quran through the Quran, authentic Prophetic traditions, and statements of the Companions.",
  },
  {
    slug: "en-al-jalalayn",
    name: "Tafsir al-Jalalayn",
    author: "Jalal al-Din al-Mahalli & Jalal al-Din al-Suyuti (d. 864 & 911 AH)",
    era: "9th–10th Century AH",
    language: "en",
    category: "Classical",
    description:
      "Concise classical linguistic and thematic commentary renowned across the Muslim world for clarity.",
  },
  {
    slug: "en-tafsir-al-mukhtasar",
    name: "Al-Mukhtasar fi Tafsir al-Qur'an",
    author: "Tafsir Center for Quranic Studies",
    era: "Contemporary",
    language: "en",
    category: "Concise",
    description:
      "Clear, accessible contemporary scholarly summary prepared by specialists in Quranic exegesis.",
  },
  {
    slug: "en-tafsir-maarif-ul-quran",
    name: "Ma'arif al-Qur'an",
    author: "Mufti Muhammad Shafi Usmani (d. 1396 AH / 1976 CE)",
    era: "20th Century CE",
    language: "en",
    category: "Contemporary",
    description:
      "Comprehensive modern commentary integrating classical jurisprudence, theology, and practical guidance.",
  },
  {
    slug: "ar-tafsir-al-tabari",
    name: "Tafsir al-Tabari (Jami' al-Bayan)",
    author: "Imam Muhammad ibn Jarir al-Tabari (d. 310 AH / 923 CE)",
    era: "3rd Century AH",
    language: "ar",
    category: "Classical",
    description:
      "Foundational encyclopedic early exegesis preserving isnad-backed reports from early generations (Arabic original).",
  },
  {
    slug: "ar-tafseer-al-qurtubi",
    name: "Tafsir al-Qurtubi (Al-Jami' li-Ahkam al-Qur'an)",
    author: "Imam Abu 'Abdullah al-Qurtubi (d. 671 AH / 1273 CE)",
    era: "7th Century AH",
    language: "ar",
    category: "Classical",
    description:
      "Classical Andalusian masterpiece emphasizing legal injunctions, ethics, and Arabic rhetoric (Arabic original).",
  },
  {
    slug: "ar-tafsir-as-saadi",
    name: "Tafsir as-Sa'di (Taysir al-Karim ar-Rahman)",
    author: "Shaykh 'Abd ar-Rahman ibn Nasir as-Sa'di (d. 1376 AH / 1956 CE)",
    era: "20th Century CE",
    language: "ar",
    category: "Contemporary",
    description:
      "Beloved modern Arabic commentary celebrated for spiritual depth, clarity, and direct practical lessons.",
  },
];

export const ASBAB_AL_NUZUL_SLUG = "en-asbab-al-nuzul-by-al-wahidi";
export const BISMILLAH_ARABIC = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";

export function normalizeArabic(input: string): string {
  return input
    .replace(/^\ufeff/, "")
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ة/g, "ه")
    .trim();
}

export function stripBismillahPrefix(
  surahId: number,
  arabicText: string
): string {
  const cleaned = arabicText.replace(/^\ufeff/, "");
  if (surahId === 1 || surahId === 9) {
    return cleaned;
  }
  const prefixes = [
    "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ",
    "بِّسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ",
  ];
  for (const prefix of prefixes) {
    if (cleaned.startsWith(prefix)) {
      return cleaned.slice(prefix.length).trim();
    }
  }
  return cleaned;
}

export const SURAH_INTRODUCTIONS: Record<number, string> = {
  1: "Al-Fatihah (The Opening) was revealed in Makkah and is the foundational prayer recited in every unit of Islamic worship. It encapsulates praise of Allah, devotion to Him alone, and the supplication for guidance onto the straight path.",
  2: "Al-Baqarah (The Cow) is the longest Surah of the Quran, revealed in Madinah. It lays out the spiritual, moral, and communal framework for the believing community—covering faith, prayer, charity, fasting, pilgrimage, family ethics, and social justice.",
  3: "Ali 'Imran (Family of Imran) is a Madinan Surah emphasizing steadfastness in monotheism, lessons from the lives of Maryam and Prophet 'Isa, and reflection upon the Battle of Uhud.",
  4: "An-Nisa (The Women) is a Madinan Surah establishing justice, protection for orphans, women's inheritance and marital rights, and equitable social governance.",
  12: "Yusuf (Joseph) is a Makkan Surah narrating the complete, cohesive story of Prophet Yusuf—teaching patience through betrayal, chastity amid temptation, trust in Allah's plan, and forgiveness.",
  18: "Al-Kahf (The Cave) is a Makkan Surah recommended for weekly reflection on Fridays. Through four parables—the Youth of the Cave, the Owner of Two Gardens, Musa & al-Khidr, and Dhul-Qarnayn—it warns against trials of faith, wealth, knowledge, and power.",
  31: "Luqman is a Makkan Surah highlighting gratitude, the wisdom imparted by Luqman to his son, honoring parents, humility in character, and sincerity in worship.",
  36: "Ya-Sin is a Makkan Surah focusing on the truthfulness of the Quran, the mission of Prophet Muhammad (peace be upon him), signs of Allah in creation, and the certainty of Resurrection.",
  49: "Al-Hujurat (The Rooms) is a Madinan Surah serving as a blueprint for Islamic social etiquette—warning against rumor-mongering, mockery, suspicion, and backbiting while affirming human brotherhood.",
  55: "Ar-Rahman (The Most Merciful) is a Makkan Surah celebrating Allah's boundless mercy in revelation, nature, and the Hereafter, punctuated by the refrain calling humankind and jinn to gratitude.",
  67: "Al-Mulk (The Sovereignty) is a Makkan Surah inviting deep contemplation of the heavens and earth as signs of Allah's absolute dominion and accountability in life.",
  87: "Al-A'la (The Most High) is a Makkan Surah glorifying Allah as Creator and Guide, reminding believers that purification and remembrance lead to lasting success.",
  93: "Ad-Duhaa (The Morning Hours) was revealed in Makkah during a pause in revelation to console the Prophet (peace be upon him), assuring him of Allah's continual care and urging compassion toward orphans and those in need.",
  94: "Ash-Sharh (The Relief) is a Makkan Surah closely paired with Ad-Duhaa, reminding the believer that alongside every hardship comes ease and calling for continuous devotion.",
  103: "Al-'Asr (The Declining Day) is a concise Makkan Surah described by Imam ash-Shafi'i as encompassing the essence of salvation: faith, righteous action, mutual counsel in truth, and mutual counsel in patience.",
  112: "Al-Ikhlas (The Sincerity) is a Makkan Surah defining pure Islamic monotheism (Tawhid)—affirming Allah's absolute oneness, self-sufficiency, and transcendence.",
  113: "Al-Falaq (The Daybreak) is a Makkan Surah teaching believers to seek Allah's refuge from outward harms and envy.",
  114: "An-Nas (Mankind) is a concluding Surah of the Quran, teaching believers to seek refuge in Allah, the Lord, Sovereign, and God of mankind, from hidden spiritual whispers.",
};

export function getSurahIntroduction(
  surahId: number,
  nameEnglish: string,
  nameTranslation: string,
  revelationType: string,
  ayahCount: number
): string {
  if (SURAH_INTRODUCTIONS[surahId]) {
    return SURAH_INTRODUCTIONS[surahId];
  }
  const periodContext =
    revelationType === "Meccan"
      ? "Revealed in Makkah prior to the Hijrah, this Surah centers on the core foundations of Islamic belief: the Oneness of Allah, prophetic guidance, moral integrity, and accountability in the Hereafter."
      : "Revealed in Madinah after the Hijrah, this Surah addresses the spiritual nourishment, ethical conduct, social responsibilities, and steadfastness of the growing believing community.";
  return `Surah ${nameEnglish} ("${nameTranslation}") is Chapter ${surahId} of the Noble Quran, comprising ${ayahCount} Ayahs. ${periodContext}`;
}
