export interface CuratedTopicVerse {
  verseKey: string;
  tafsirSource: string;
  tafsirSummary: string;
  keyLesson: string;
  practicalApplication: string;
  relatedVerseKeys: string[];
}

export interface CuratedTopic {
  slug: string;
  title: string;
  titleArabic: string;
  summary: string;
  educationalOverview: string;
  verses: CuratedTopicVerse[];
}

export const CURATED_TOPICS: CuratedTopic[] = [
  {
    slug: "patience-sabr",
    title: "Patience (Sabr)",
    titleArabic: "الصبر",
    summary:
      "Steadfastness in obedience to Allah, restraint from disobedience, and composure during trials.",
    educationalOverview:
      "Classical scholars such as Ibn al-Qayyim and Ibn Kathir explain that Sabr in the Quran encompasses three dimensions: patience in fulfilling worship, patience in abstaining from sin, and patience during Allah's decree of hardship. Rather than passive resignation, Quranic Sabr is active moral resilience anchored in faith.",
    verses: [
      {
        verseKey: "2:153",
        tafsirSource: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
        tafsirSummary:
          "Ibn Kathir explains that Allah commands believers to seek His help through patience (sabr) and prayer (salah) when facing worldly responsibilities or adversity, promising His special companionship ('ma'iyyah') of support and guidance to the patient.",
        keyLesson:
          "Patience paired with regular prayer forms the believer's primary spiritual anchor in moments of pressure.",
        practicalApplication:
          "Before reacting impulsively to distressing news or workplace conflict, pause, pray two rak'ahs or make silent dhikr, and respond with composed dignity.",
        relatedVerseKeys: ["2:45", "3:200", "39:10"],
      },
      {
        verseKey: "3:200",
        tafsirSource: "Tafsir at-Tabari & Tafsir Ibn Kathir",
        tafsirSummary:
          "Al-Tabari and Ibn Kathir note the distinction between 'isbiru' (personal patience), 'sabiru' (outlasting challenges or rivals in perseverance), and 'rabitu' (remaining steadfast and vigilant on duty), linking all three to Taqwa and ultimate success.",
        keyLesson:
          "True success requires sustained perseverance over time, not merely brief bursts of motivation.",
        practicalApplication:
          "Commit to consistency in small daily worship and family responsibilities even when enthusiasm fluctuates.",
        relatedVerseKeys: ["2:153", "103:3", "16:127"],
      },
      {
        verseKey: "39:10",
        tafsirSource: "Tafsir as-Sa'di",
        tafsirSummary:
          "As-Sa'di highlights that while most deeds have specified multipliers, the reward for patience is given 'without account' (bi-ghayri hisab)—indicating boundless divine generosity for those who remain steadfast.",
        keyLesson:
          "No hidden act of endurance goes unnoticed; Allah's recompense for patience exceeds human calculation.",
        practicalApplication:
          "When enduring chronic illness, caregiving, or financial strain quietly, remind yourself that your unseen perseverance carries immeasurable weight with Allah.",
        relatedVerseKeys: ["2:155", "11:115", "42:43"],
      },
    ],
  },
  {
    slug: "gratitude-shukr",
    title: "Gratitude (Shukr)",
    titleArabic: "الشكر",
    summary:
      "Recognizing Allah as the Giver of every blessing and expressing thankfulness through heart, tongue, and action.",
    educationalOverview:
      "In classical Islamic scholarship (noted in Tafsir al-Qurtubi and Ibn Kathir), Shukr is realized through three pillars: acknowledging the blessing internally, praising Allah verbally, and utilizing the blessing in obedience to Him.",
    verses: [
      {
        verseKey: "14:7",
        tafsirSource: "Tafsir Ibn Kathir & Tafsir al-Qurtubi",
        tafsirSummary:
          "Ibn Kathir notes Allah's emphatic declaration that gratitude preserves and increases blessings—both spiritual contentment and tangible provision—while ingratitude invites deprivation and accountability.",
        keyLesson:
          "Gratitude is not merely polite etiquette; it is a divine law of spiritual and material increase.",
        practicalApplication:
          "Establish a daily evening habit of naming three specific blessings from your day and saying 'Alhamdulillah' consciously.",
        relatedVerseKeys: ["2:152", "16:18", "31:12"],
      },
      {
        verseKey: "2:152",
        tafsirSource: "Tafsir at-Tabari & Tafsir as-Sa'di",
        tafsirSummary:
          "As-Sa'di remarks on the profound honor in this verse: when the servant remembers Allah, Allah remembers the servant in return, and gratitude stands opposite to ingratitude.",
        keyLesson:
          "Remembrance of Allah and gratitude sustain an active, reciprocal relationship with our Creator.",
        practicalApplication:
          "Use commute or waiting times for remembrance (tasbih and tahmid) rather than mindless scrolling.",
        relatedVerseKeys: ["14:7", "27:40", "55:13"],
      },
    ],
  },
  {
    slug: "repentance-tawbah",
    title: "Repentance (Tawbah)",
    titleArabic: "التوبة",
    summary:
      "Returning sincerely to Allah from sin with remorse, cessation, and resolve for moral renewal.",
    educationalOverview:
      "Scholars including Al-Qurtubi and Ibn Kathir outline the conditions of sincere repentance (tawbah nasuh): feeling genuine remorse, immediately stopping the sin, resolving firmly not to return to it, and restoring any rights owed to fellow human beings.",
    verses: [
      {
        verseKey: "39:53",
        tafsirSource: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
        tafsirSummary:
          "Ibn Kathir cites reports showing this verse is among the most hope-giving in the entire Quran—calling those who transgressed against themselves never to despair of Allah's mercy, for He forgives all sins for the one who turns back in repentance.",
        keyLesson:
          "Despair is a barrier to returning to Allah; no past mistake is larger than His mercy when met with sincere Tawbah.",
        practicalApplication:
          "Whenever you stumble, avoid delaying repentance out of shame—make wudu, pray two rak'ahs, seek forgiveness immediately, and replace the slip with a good deed.",
        relatedVerseKeys: ["25:70", "66:8", "4:110"],
      },
      {
        verseKey: "66:8",
        tafsirSource: "Tafsir al-Qurtubi & Tafsir Ibn Kathir",
        tafsirSummary:
          "Al-Qurtubi discusses the meaning of 'tawbatan nasuha' (sincere, unblemished repentance) as turning back solely for Allah's sake with truthfulness and persistence in reform.",
        keyLesson:
          "Sincere repentance transforms regret into constructive forward change.",
        practicalApplication:
          "Identify one recurring habit that weakens your character and remove one practical trigger for it this week.",
        relatedVerseKeys: ["39:53", "25:70", "11:90"],
      },
    ],
  },
  {
    slug: "tawakkul",
    title: "Tawakkul (Trust in Allah)",
    titleArabic: "التوكل",
    summary:
      "Combining diligent lawful effort with complete inner reliance upon Allah for the outcome.",
    educationalOverview:
      "Tafsir scholars consistently clarify that Tawakkul never means abandoning practical effort. Rather, it is taking the means with one's limbs while entrusting the outcome entirely to Allah's wisdom in one's heart.",
    verses: [
      {
        verseKey: "65:3",
        tafsirSource: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
        tafsirSummary:
          "As-Sa'di explains that whoever genuinely relies upon Allah in worldly and religious affairs, Allah is sufficient ('hasbuhu') for them—protecting them and bringing about what is best in His appointed measure.",
        keyLesson:
          "True peace of mind comes from knowing Allah's sufficiency backs your sincere efforts.",
        practicalApplication:
          "When preparing for an interview, exam, or difficult conversation, prepare thoroughly, then recite 'Hasbunallahu wa ni'mal wakeel' and release anxious over-control.",
        relatedVerseKeys: ["3:159", "8:2", "9:51"],
      },
      {
        verseKey: "3:159",
        tafsirSource: "Tafsir al-Tabari & Tafsir Ibn Kathir",
        tafsirSummary:
          "Commenting on 'Fa-idha 'azamta fa-tawakkal 'ala Allah,' Ibn Kathir explains that after consulting others and forming a sound resolve, the believer places trust in Allah rather than human calculation alone.",
        keyLesson:
          "Sound consultation (shura) and decisive action work hand-in-hand with reliance on Allah.",
        practicalApplication:
          "Seek wise counsel on major life decisions, make a clear plan, and step forward trusting Allah with the results.",
        relatedVerseKeys: ["65:3", "11:123", "33:3"],
      },
    ],
  },
  {
    slug: "discipline",
    title: "Discipline",
    titleArabic: "الانضباط والاستقامة",
    summary:
      "Consistency in purpose, daily worship, and steadfastness upon the straight path (Istiqamah).",
    educationalOverview:
      "Quranic discipline centers on purposeful living—organizing time around prayer, honoring commitments, and maintaining integrity both in public and in solitude.",
    verses: [
      {
        verseKey: "4:103",
        tafsirSource: "Tafsir Ibn Kathir",
        tafsirSummary:
          "Ibn Kathir notes that 'kitaban mawquta' establishes that daily prayers have fixed, prescribed times—instilling structure, mindfulness, and accountability throughout the believer's day.",
        keyLesson:
          "Sacred time-keeping trains spiritual and personal discipline in every other area of life.",
        practicalApplication:
          "Anchor your daily schedule around the five prayer windows rather than squeezing prayers into leftover fragments of time.",
        relatedVerseKeys: ["51:56", "11:112", "41:30"],
      },
      {
        verseKey: "41:30",
        tafsirSource: "Tafsir as-Sa'di & Tafsir Ibn Kathir",
        tafsirSummary:
          "As-Sa'di explains that Istiqamah means affirming 'Our Lord is Allah' and then remaining upright in faith, speech, and righteous deeds without wavering.",
        keyLesson:
          "Steadfastness in principles brings angelic reassurance and tranquility against fear and grief.",
        practicalApplication:
          "Choose one small daily habit—like 10 minutes of Quran study—and protect it at the same hour every day.",
        relatedVerseKeys: ["4:103", "46:13", "103:1"],
      },
    ],
  },
  {
    slug: "humility",
    title: "Humility",
    titleArabic: "التواضع",
    summary:
      "Walking gently upon the earth, free of arrogance, and recognizing every virtue as a gift from Allah.",
    educationalOverview:
      "The Quran contrasts the dignity of 'Ibad ar-Rahman' (Servants of the Most Merciful) with the destructive pride of Pharaoh and Qarun, teaching that true greatness lies in modesty and gentleness.",
    verses: [
      {
        verseKey: "25:63",
        tafsirSource: "Tafsir Ibn Kathir & Tafsir al-Qurtubi",
        tafsirSummary:
          "Ibn Kathir explains 'yamshuna 'ala al-ardi hawna' as walking with calm dignity and humility—not weakness, but absence of swagger—and responding to provocation with words of peace.",
        keyLesson:
          "Emotional composure and unpretentiousness are hallmarks of mature faith.",
        practicalApplication:
          "When someone speaks harshly or dismissively to you online or in person, choose a measured, dignified reply or graceful silence.",
        relatedVerseKeys: ["31:18", "17:37", "28:83"],
      },
      {
        verseKey: "31:18",
        tafsirSource: "Tafsir as-Sa'di",
        tafsirSummary:
          "Part of Luqman's timeless counsel to his son: do not turn your cheek away from people in contempt nor strut insolently, for Allah dislikes every arrogant boaster.",
        keyLesson:
          "How we treat people we consider 'ordinary' reveals the real state of our heart.",
        practicalApplication:
          "Greet service workers, elders, and younger colleagues with warmth, eye contact, and attentive respect.",
        relatedVerseKeys: ["25:63", "17:37", "49:13"],
      },
    ],
  },
  {
    slug: "forgiveness",
    title: "Forgiveness",
    titleArabic: "العفو والصفح",
    summary:
      "Pardoning others for Allah's sake, restraining anger, and choosing reconciliation over bitterness.",
    educationalOverview:
      "While justice permits proportionate redress, the Quran repeatedly elevates pardon ('afw) and gracious overlooking (safh) as qualities of the righteous who desire Allah's own forgiveness.",
    verses: [
      {
        verseKey: "24:22",
        tafsirSource: "Tafsir Ibn Kathir & Asbab al-Nuzul (Al-Wahidi)",
        tafsirSummary:
          "Recorded in classical collections and Tafsir Ibn Kathir regarding Abu Bakr as-Siddiq after the incident of slander: Allah asks, 'Would you not like that Allah should forgive you?' prompting him to resume generosity and forgive.",
        keyLesson:
          "Forgiving others opens the door to seeking Allah's pardon for our own shortcomings.",
        practicalApplication:
          "Release a lingering grudge against a relative or friend today, praying for their guidance and your own peace.",
        relatedVerseKeys: ["42:40", "3:134", "7:199"],
      },
      {
        verseKey: "3:134",
        tafsirSource: "Tafsir as-Sa'di & Tafsir Ibn Kathir",
        tafsirSummary:
          "Ibn Kathir highlights the ascending stages of moral excellence: spending in ease and hardship, suppressing anger when provoked, pardoning people, and returning good for harm (ihsan).",
        keyLesson:
          "Restraining anger is the first step; pardoning and responding with kindness is the pinnacle.",
        practicalApplication:
          "Count to ten, change your posture, or step away during heated moments before speaking words you may regret.",
        relatedVerseKeys: ["24:22", "41:34", "42:40"],
      },
    ],
  },
  {
    slug: "parents-and-family",
    title: "Parents and Family",
    titleArabic: "بر الوالدين والأسرة",
    summary:
      "Honoring parents with tenderness and gratitude, and nurturing merciful, responsible family bonds.",
    educationalOverview:
      "In multiple Surahs, the Quran places kindness to parents immediately after the worship of Allah alone—underscoring family stewardship as a core pillar of faith.",
    verses: [
      {
        verseKey: "17:23",
        tafsirSource: "Tafsir Ibn Kathir & Tafsir al-Qurtubi",
        tafsirSummary:
          "Ibn Kathir points out the extraordinary pairing: worship Allah alone, and show ihsan (excellence and tenderness) to parents—forbidding even the slightest sigh of impatience ('uff') when they grow elderly.",
        keyLesson:
          "Tone, patience, and gentle speech with aging parents are acts of sacred devotion.",
        practicalApplication:
          "Call or visit your parents (or elder family members) without rushing, listening patiently even to repeated stories.",
        relatedVerseKeys: ["17:24", "31:14", "46:15"],
      },
      {
        verseKey: "30:21",
        tafsirSource: "Tafsir as-Sa'di",
        tafsirSummary:
          "As-Sa'di explains that Allah placed tranquility (sakan), affection (mawaddah), and mercy (rahmah) between spouses as a living sign of His wisdom for people who reflect.",
        keyLesson:
          "Healthy marriages and homes are built on mutual tranquility, affection, and forbearance.",
        practicalApplication:
          "Express appreciation to your spouse or family members verbally today and lighten one burden for them.",
        relatedVerseKeys: ["17:23", "25:74", "4:19"],
      },
    ],
  },
  {
    slug: "good-character",
    title: "Good Character",
    titleArabic: "حسن الخلق",
    summary:
      "Truthfulness, justice, guarding the tongue, and treating all people with dignity and fairness.",
    educationalOverview:
      "The Quran links sound creed directly to refined ethics—commanding upright speech, honoring trusts, and avoiding mockery, suspicion, and backbiting.",
    verses: [
      {
        verseKey: "68:4",
        tafsirSource: "Tafsir Ibn Kathir",
        tafsirSummary:
          "Ibn Kathir notes that when 'A'ishah (may Allah be pleased with her) was asked about the character of Prophet Muhammad (peace be upon him), she replied that his character was the Quran—living out its commands and prohibitions.",
        keyLesson:
          "The Quran is meant to shape living character, not remain mere recitation on the tongue.",
        practicalApplication:
          "Audit one social habit this week—such as gossip, sarcasm, or breaking minor promises—and align it consciously with Prophetic courtesy.",
        relatedVerseKeys: ["49:11", "49:12", "16:90"],
      },
      {
        verseKey: "49:11",
        tafsirSource: "Tafsir al-Qurtubi & Tafsir as-Sa'di",
        tafsirSummary:
          "Al-Qurtubi clarifies that the prohibition of mockery, defamation, and demeaning nicknames protects human dignity across the community—noting that those mocked may be far better in Allah's sight.",
        keyLesson:
          "Respecting others' dignity in speech and online interactions is an explicit Quranic obligation.",
        practicalApplication:
          "Refuse to participate in mocking comments or forwarding unkind jokes about others.",
        relatedVerseKeys: ["49:12", "68:4", "33:70"],
      },
    ],
  },
  {
    slug: "wealth-and-rizq",
    title: "Wealth and Rizq",
    titleArabic: "المال والرزق",
    summary:
      "Seeking lawful sustenance, spending generously in charity, and remembering that Allah is the true Provider.",
    educationalOverview:
      "Islamic teachings view wealth neither as inherently evil nor as an ultimate measure of worth, but as a temporary trust (amanah) tested through lawful earning and compassionate sharing.",
    verses: [
      {
        verseKey: "2:261",
        tafsirSource: "Tafsir Ibn Kathir",
        tafsirSummary:
          "Ibn Kathir explains the Quran's vivid parable of a single grain yielding seven spikes of a hundred grains each—illustrating how Allah multiplies sincere charity given purely for His sake.",
        keyLesson:
          "Spending in good causes never diminishes true wealth; it plants seeds of enduring blessing.",
        practicalApplication:
          "Set up a regular automated charity contribution—even a modest weekly amount—and give discreetly.",
        relatedVerseKeys: ["51:58", "34:39", "65:2"],
      },
      {
        verseKey: "51:58",
        tafsirSource: "Tafsir as-Sa'di",
        tafsirSummary:
          "As-Sa'di notes that Allah is Ar-Razzaq (the All-Provider), Possessor of Firm Strength—reminding believers never to compromise ethics out of fear of scarcity.",
        keyLesson:
          "Since sustenance is guaranteed by Ar-Razzaq, integrity in earning never causes loss.",
        practicalApplication:
          "Review your financial dealings for honesty, fair contracts, and freedom from deceptive practices.",
        relatedVerseKeys: ["2:261", "11:6", "65:3"],
      },
    ],
  },
  {
    slug: "death-and-hereafter",
    title: "Death and the Hereafter",
    titleArabic: "الموت والآخرة",
    summary:
      "Remembering life's brevity to live with purpose, accountability, and hope in meeting Allah.",
    educationalOverview:
      "The Quran invokes remembrance of death and Resurrection not to breed gloom, but to awaken moral clarity, humility, and urgency in doing good.",
    verses: [
      {
        verseKey: "67:2",
        tafsirSource: "Tafsir Ibn Kathir & Tafsir al-Qurtubi",
        tafsirSummary:
          "Commenting on 'ayyukum ahsanu 'amala' (which of you is best in deed), scholars highlight that Allah evaluates quality and sincerity of deeds—not merely quantity—and created life and death as that testing arena.",
        keyLesson:
          "Life's brevity gives weight to sincerity and excellence in every small action.",
        practicalApplication:
          "Before starting your daily tasks, renew your intention ('niyyah') so ordinary responsibilities become acts of service.",
        relatedVerseKeys: ["3:185", "29:57", "59:18"],
      },
      {
        verseKey: "3:185",
        tafsirSource: "Tafsir as-Sa'di",
        tafsirSummary:
          "As-Sa'di observes that every soul tasting death underscores the fleeting illusion of worldly status, defining true success as salvation from the Fire and entry into Paradise.",
        keyLesson:
          "Measure daily achievements by eternal standards rather than temporary applause.",
        practicalApplication:
          "Keep a personal legacy check: if today were your final week, what apology, charity, or prayer would you prioritize?",
        relatedVerseKeys: ["67:2", "29:57", "23:115"],
      },
    ],
  },
  {
    slug: "paradise-and-hell",
    title: "Paradise and Hell",
    titleArabic: "الجنة والنار",
    summary:
      "Balancing hope in Allah's boundless reward with reverent caution regarding moral accountability.",
    educationalOverview:
      "Classical scholars explain that the Quran pairs descriptions of Jannah and Jahannam so the believer's heart travels on two wings: loving hope and mindful reverence.",
    verses: [
      {
        verseKey: "32:17",
        tafsirSource: "Tafsir Ibn Kathir",
        tafsirSummary:
          "Ibn Kathir cites the Qudsi narration recorded in Sahih al-Bukhari and Muslim affirming that Allah has prepared for His righteous servants what no eye has seen, no ear has heard, and no human heart has imagined.",
        keyLesson:
          "No sacrifice made for truth and integrity in this life compares to the joy awaiting the sincere.",
        practicalApplication:
          "Perform at least one hidden act of goodness regularly that only Allah knows about.",
        relatedVerseKeys: ["89:27", "50:35", "39:73"],
      },
      {
        verseKey: "66:6",
        tafsirSource: "Tafsir at-Tabari & Tafsir Ibn Kathir",
        tafsirSummary:
          "Al-Tabari and Ibn Kathir explain that protecting oneself and one's family from harm means nurturing faith, moral education, and obedience within the home.",
        keyLesson:
          "Caring for our loved ones includes nurturing their spiritual wellbeing alongside material needs.",
        practicalApplication:
          "Share a brief Quran verse or kind moral reminder at the dinner table without harshness or lecturing.",
        relatedVerseKeys: ["32:17", "18:107", "39:71"],
      },
    ],
  },
  {
    slug: "tests-and-hardships",
    title: "Tests and Hardships",
    titleArabic: "الابتلاء والشدائد",
    summary:
      "Understanding adversity as a means of purification, elevation, and closeness to Allah.",
    educationalOverview:
      "Rather than signaling abandonment, the Quran frames trials as universal experiences that reveal sincerity, deepen humility, and precede ease.",
    verses: [
      {
        verseKey: "2:286",
        tafsirSource: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
        tafsirSummary:
          "Ibn Kathir explains Allah's assurance that He never burdens a soul beyond its capacity, followed by the believers' comprehensive prayer for pardon, mercy, and aid.",
        keyLesson:
          "Every trial placed on your path comes alongside the hidden strength Allah has granted you to bear it.",
        practicalApplication:
          "Recite the concluding dua of Surah Al-Baqarah (2:286) regularly when feeling overwhelmed.",
        relatedVerseKeys: ["94:5", "29:2", "2:155"],
      },
      {
        verseKey: "94:5",
        tafsirSource: "Tafsir al-Qurtubi & Tafsir Ibn Kathir",
        tafsirSummary:
          "Classical commentators point out the Arabic grammatical subtlety in 94:5–6: 'al-'usr' (the hardship) appears with the definite article while 'yusran' (ease) appears indefinitely—famously summarized in early traditions that one hardship will never overcome two eases.",
        keyLesson:
          "Ease does not merely come after hardship—it accompanies it by Allah's mercy.",
        practicalApplication:
          "In difficult weeks, intentionally look for two small mercies already present inside the challenge.",
        relatedVerseKeys: ["94:6", "2:286", "65:7"],
      },
    ],
  },
  {
    slug: "self-control",
    title: "Self-Control",
    titleArabic: "ضبط النفس",
    summary:
      "Governing desires, restraining anger, and cultivating inner freedom through mindfulness of Allah.",
    educationalOverview:
      "The Quran teaches that true strength lies not in indulging every impulse, but in mastering the lower self (nafs) through Taqwa and accountability.",
    verses: [
      {
        verseKey: "79:40",
        tafsirSource: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
        tafsirSummary:
          "Ibn Kathir notes that fearing the standing before one's Lord and restraining the soul from unlawful passion leads directly to Paradise as one's dwelling.",
        keyLesson:
          "Saying 'no' to fleeting harmful impulses protects long-term spiritual freedom.",
        practicalApplication:
          "Practice voluntary restraint—such as fasting Mondays/Thursdays or setting strict screen limits—to strengthen willpower.",
        relatedVerseKeys: ["12:53", "91:9", "2:183"],
      },
      {
        verseKey: "59:18",
        tafsirSource: "Tafsir as-Sa'di",
        tafsirSummary:
          "As-Sa'di explains this verse as the foundational charter of muhasabah (self-accounting): regularly examining what deeds one is sending forward for tomorrow.",
        keyLesson:
          "Daily self-reflection catches small moral drifts before they become habits.",
        practicalApplication:
          "Take three quiet minutes before sleep to review your speech, prayers, and intentions from the day.",
        relatedVerseKeys: ["79:40", "75:2", "91:9"],
      },
    ],
  },
  {
    slug: "guidance",
    title: "Guidance (Hidayah)",
    titleArabic: "الهداية",
    summary:
      "Seeking Allah's light onto the Straight Path through the Quran, humility, and sincere search for truth.",
    educationalOverview:
      "Hidayah is both a gift requested daily in Al-Fatihah and a path deepened through acting upon knowledge with sincerity.",
    verses: [
      {
        verseKey: "2:2",
        tafsirSource: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
        tafsirSummary:
          "Ibn Kathir notes that the Quran is guidance for the Muttaqin—those who guard themselves against wrongdoing and approach revelation with sincerity and reverence.",
        keyLesson:
          "The more sincere and conscientious the heart, the clearer the Quran's guidance becomes.",
        practicalApplication:
          "Read even five Ayahs daily with translation and ask: 'What is Allah guiding me to change or appreciate today?'",
        relatedVerseKeys: ["1:6", "17:9", "29:69"],
      },
      {
        verseKey: "17:9",
        tafsirSource: "Tafsir at-Tabari & Tafsir Ibn Kathir",
        tafsirSummary:
          "Al-Tabari and Ibn Kathir explain 'allati hiya aqwam'—the Quran guides to the most upright, balanced, and sound path in belief, worship, family, and society.",
        keyLesson:
          "Quranic guidance brings harmony across spiritual, personal, and social life.",
        practicalApplication:
          "Consult Quranic principles before adopting cultural habits or social trends.",
        relatedVerseKeys: ["2:2", "1:6", "16:89"],
      },
    ],
  },
];

export interface CuratedDailyLesson {
  dayIndex: number;
  verseKey: string;
  title: string;
  tafsirReference: string;
  tafsirHighlight: string;
  keyLesson: string;
  practicalExample: string;
  reflectionQuestion: string;
}

export const CURATED_DAILY_LESSONS: CuratedDailyLesson[] = [
  {
    dayIndex: 1,
    verseKey: "94:6",
    title: "Ease Accompanies Every Hardship",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir al-Qurtubi",
    tafsirHighlight:
      "Ibn Kathir and Al-Qurtubi note that Allah repeated the promise 'With hardship comes ease' twice, using the definite noun for hardship and indefinite noun for ease—pointing to the principle that one hardship will never overwhelm two forms of ease.",
    keyLesson:
      "Hardship is bounded and temporary, while Allah's pathways to relief are vast and already unfolding alongside the struggle.",
    practicalExample:
      "During a demanding week at work or study, write down one difficulty you face and two quiet blessings still supporting you through it.",
    reflectionQuestion:
      "Where in your current challenge might Allah already be placing hidden ease that worry has kept you from noticing?",
  },
  {
    dayIndex: 2,
    verseKey: "2:152",
    title: "Remember Allah, and He Remembers You",
    tafsirReference: "Tafsir as-Sa'di & Tafsir at-Tabari",
    tafsirHighlight:
      "As-Sa'di explains that when a servant remembers Allah through praise, prayer, and obedience, Allah honors the servant with His special remembrance, help, and mercy.",
    keyLesson:
      "You are never forgotten or unseen when your heart turns intentionally toward Allah.",
    practicalExample:
      "Replace one idle five-minute phone check today with calm dhikr—'SubhanAllah, Alhamdulillah, Allahu Akbar'—with full presence of heart.",
    reflectionQuestion:
      "What moments of your daily routine could become quiet anchors for remembering Allah?",
  },
  {
    dayIndex: 3,
    verseKey: "103:3",
    title: "Encouraging One Another in Truth and Patience",
    tafsirReference: "Tafsir Ibn Kathir",
    tafsirHighlight:
      "Ibn Kathir relates Imam ash-Shafi'i's remark that if people deeply reflected upon Surah al-'Asr alone, it would suffice them—because salvation rests on faith, righteous action, mutual counsel in truth, and mutual counsel in patience.",
    keyLesson:
      "Spiritual growth is not meant to be solitary; healthy companionship sustains truth and endurance.",
    practicalExample:
      "Send a sincere, encouraging message today to a friend or sibling going through a tough season.",
    reflectionQuestion:
      "Who in your circle strengthens your faith and patience, and how can you be that steady encouragement for someone else?",
  },
  {
    dayIndex: 4,
    verseKey: "39:53",
    title: "Never Despair of Allah's Mercy",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
    tafsirHighlight:
      "Ibn Kathir explains that Allah calls out tenderly—'O My servants who have transgressed against themselves'—forbidding despair and welcoming every sincere heart back to forgiveness.",
    keyLesson:
      "Guilt should move us toward Allah in repentance, never away from Him in hopelessness.",
    practicalExample:
      "If a regret has weighed on your conscience, seek Allah's forgiveness sincerely today and follow it immediately with a quiet act of charity or kindness.",
    reflectionQuestion:
      "Is there a past mistake you are still using as an excuse to hold back from drawing closer to Allah?",
  },
  {
    dayIndex: 5,
    verseKey: "25:63",
    title: "Walking Gently Upon the Earth",
    tafsirReference: "Tafsir al-Qurtubi & Tafsir Ibn Kathir",
    tafsirHighlight:
      "Classical exegetes clarify that 'hawna' signifies calm poise, modesty, and dignity—not feebleness—and responding to foolishness with words free of sin or aggression.",
    keyLesson:
      "True spiritual maturity shows in how calmly you carry yourself and respond when provoked.",
    practicalExample:
      "In your next disagreement—at home, in traffic, or online—choose a measured, respectful response instead of matching harshness.",
    reflectionQuestion:
      "How does your tone change when you feel misunderstood, and what would 'words of peace' sound like there?",
  },
  {
    dayIndex: 6,
    verseKey: "14:7",
    title: "The Promise of Gratitude",
    tafsirReference: "Tafsir Ibn Kathir",
    tafsirHighlight:
      "Ibn Kathir notes Allah's explicit covenant: genuine thankfulness safeguards existing blessings and draws further divine increase in contentment and provision.",
    keyLesson:
      "Gratitude transforms ordinary daily blessings from overlooked routines into avenues of barakah.",
    practicalExample:
      "Before sleeping tonight, thank Allah specifically for three ordinary things—clean water, sight, or a peaceful moment—and use one gift to benefit someone else.",
    reflectionQuestion:
      "Which everyday blessing have you treated as automatic lately?",
  },
  {
    dayIndex: 7,
    verseKey: "65:3",
    title: "Allah Is Sufficient for Those Who Rely on Him",
    tafsirReference: "Tafsir as-Sa'di",
    tafsirHighlight:
      "As-Sa'di explains that reliance (Tawakkul) means the heart leans fully upon Allah after taking lawful practical steps, trusting that His wisdom governs every timeline.",
    keyLesson:
      "Anxiety shrinks when responsibility is paired with trust in Allah's sufficiency.",
    practicalExample:
      "Write down one worry outside your control today, take whatever practical step belongs to you, and consciously entrust the outcome to Allah.",
    reflectionQuestion:
      "Where are you carrying anxiety over an outcome that belongs solely to Allah's wisdom?",
  },
  {
    dayIndex: 8,
    verseKey: "17:23",
    title: "Tenderness Toward Parents",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir al-Qurtubi",
    tafsirHighlight:
      "Ibn Kathir observes that Allah forbids even the slightest murmur of annoyance ('uff') toward parents, commanding gentle, noble words especially as they age.",
    keyLesson:
      "Our closest measure of courtesy is often tested most inside our own family home.",
    practicalExample:
      "Speak warmly with your parents today, ask if they need help with a task, or pray for them by name if they have passed.",
    reflectionQuestion:
      "Do my parents experience more patience from me than strangers or colleagues do?",
  },
  {
    dayIndex: 9,
    verseKey: "2:286",
    title: "Strength Within Every Responsibility",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
    tafsirHighlight:
      "Ibn Kathir highlights Allah's mercy in never imposing unbearable obligations, concluding Surah al-Baqarah with a prayer for pardon, mercy, and strength.",
    keyLesson:
      "If Allah placed a duty or test before you, He has placed the capacity to navigate it with His help.",
    practicalExample:
      "Recite the final two verses of Surah Al-Baqarah tonight with reflection on their meaning.",
    reflectionQuestion:
      "What heavy burden feels lighter when you ask Allah directly for help instead of relying solely on yourself?",
  },
  {
    dayIndex: 10,
    verseKey: "49:12",
    title: "Guarding Hearts from Suspicion and Backbiting",
    tafsirReference: "Tafsir al-Qurtubi & Tafsir Ibn Kathir",
    tafsirHighlight:
      "Al-Qurtubi explains the progression protected by this verse: avoiding unfounded suspicion, not prying into others' faults, and refraining from speaking ill behind someone's back.",
    keyLesson:
      "Protecting another Muslim's honor in their absence purifies the community and one's own heart.",
    practicalExample:
      "If a conversation shifts toward gossip today, gently steer it back or mention something positive about the person.",
    reflectionQuestion:
      "How quick am I to assume the best versus the worst when I lack the full story?",
  },
  {
    dayIndex: 11,
    verseKey: "13:28",
    title: "Tranquility of the Heart in Remembering Allah",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
    tafsirHighlight:
      "As-Sa'di explains that hearts are naturally restless until anchored in knowing and remembering Allah, which brings deep inner calm (itmi'nan).",
    keyLesson:
      "True serenity is an inside-out gift rooted in connection with Allah, not merely quieter external circumstances.",
    practicalExample:
      "Begin tomorrow morning with five unhurried minutes of Quran reading before checking news or messages.",
    reflectionQuestion:
      "What usually restores calm to your heart—and does it last?",
  },
  {
    dayIndex: 12,
    verseKey: "3:134",
    title: "Mastering Anger and Choosing Pardon",
    tafsirReference: "Tafsir Ibn Kathir",
    tafsirHighlight:
      "Ibn Kathir notes that the people of Taqwa swallow their rage when provoked and forgive those who wrong them, rising further to active goodness (ihsan).",
    keyLesson:
      "Self-restraint in moments of anger is real strength in Allah's sight.",
    practicalExample:
      "Next time irritation flares, pause for three slow breaths and say 'A'udhu billahi minash-shaytanir-rajim' silently before speaking.",
    reflectionQuestion:
      "What situation tends to trigger your sharpest reactions, and how can you prepare ahead of time?",
  },
  {
    dayIndex: 13,
    verseKey: "31:18",
    title: "Humility in Speech and Bearing",
    tafsirReference: "Tafsir as-Sa'di",
    tafsirHighlight:
      "As-Sa'di comments on Luqman's advice to his son: turning away from people in pride or walking boastfully alienates both creation and the Creator.",
    keyLesson:
      "Dignity shines brightest when clothed in approachability and respect for everyone.",
    practicalExample:
      "Make a point today of greeting someone you normally overlook with genuine warmth.",
    reflectionQuestion:
      "Is there any area of achievement or knowledge where subtle pride creeps into my attitude?",
  },
  {
    dayIndex: 14,
    verseKey: "2:153",
    title: "Patience and Prayer as Twin Supports",
    tafsirReference: "Tafsir Ibn Kathir",
    tafsirHighlight:
      "Ibn Kathir cites how the Prophet (peace be upon him) would turn promptly to prayer whenever a pressing matter arose, pairing inner fortitude with direct communion with Allah.",
    keyLesson:
      "Prayer is not an interruption from solving life's challenges—it is how we gather strength for them.",
    practicalExample:
      "Pray your next Salah slowly, lengthening your sujood to lay your worries directly before Allah.",
    reflectionQuestion:
      "When stress rises, is prayer my first refuge or an afterthought?",
  },
  {
    dayIndex: 15,
    verseKey: "59:18",
    title: "Preparing for Tomorrow with Taqwa",
    tafsirReference: "Tafsir as-Sa'di & Tafsir Ibn Kathir",
    tafsirHighlight:
      "As-Sa'di calls this Ayah a cornerstone of daily self-examination: pausing to examine what deeds we are sending forward for our meeting with Allah.",
    keyLesson:
      "Small daily choices quietly compose the legacy we carry into the Hereafter.",
    practicalExample:
      "Keep a two-line evening reflection journal this week noting one deed you are grateful to send forward.",
    reflectionQuestion:
      "If today's habits repeated for a year, where would they carry your heart?",
  },
  {
    dayIndex: 16,
    verseKey: "16:90",
    title: "Justice, Excellence, and Generosity",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir al-Qurtubi",
    tafsirHighlight:
      "Classic scholars describe 16:90 as one of the most comprehensive ethical verses in the Quran—commanding fairness ('adl), gracious excellence (ihsan), and supporting relatives while forbidding indecency and oppression.",
    keyLesson:
      "Justice gives people their due; excellence gives beyond what is required with warmth.",
    practicalExample:
      "Check in on an extended relative today and offer fairness plus extra kindness in your dealings.",
    reflectionQuestion:
      "Where in your daily dealings could you move from merely fair to genuinely gracious?",
  },
  {
    dayIndex: 17,
    verseKey: "93:3",
    title: "Your Lord Has Not Forsaken You",
    tafsirReference: "Tafsir Ibn Kathir & Asbab al-Nuzul (Al-Wahidi)",
    tafsirHighlight:
      "Revealed after a pause in revelation when detractors mocked the Prophet (peace be upon him), this verse tenderly reassures him that Allah never abandoned or grew displeased with him.",
    keyLesson:
      "Quiet seasons do not mean divine abandonment; Allah's care continues uninterrupted.",
    practicalExample:
      "When spiritual energy feels low, maintain one simple consistent act—like sincere istighfar—and trust Allah's closeness.",
    reflectionQuestion:
      "How has Allah cared for you in past seasons when you did not yet see the bigger picture?",
  },
  {
    dayIndex: 18,
    verseKey: "2:261",
    title: "Multiplying Goodness Through Sincere Giving",
    tafsirReference: "Tafsir Ibn Kathir",
    tafsirHighlight:
      "Ibn Kathir highlights how the Quran illustrates charity through living agriculture—one seed yielding seven hundredfold or more depending on sincerity and benefit.",
    keyLesson:
      "Generosity expands both the recipient's relief and the giver's spiritual richness.",
    practicalExample:
      "Share a meal, a useful resource, or quiet financial help with someone in need today.",
    reflectionQuestion:
      "What resource—time, knowledge, or wealth—can you sow generously this week?",
  },
  {
    dayIndex: 19,
    verseKey: "41:34",
    title: "Repelling Harm with What Is Better",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir at-Tabari",
    tafsirHighlight:
      "Ibn Kathir notes that responding to harshness with goodness can transform enmity into warmth, though such restraint belongs only to the patient and blessed.",
    keyLesson:
      "Refusing to mirror someone's hostility breaks cycles of resentment.",
    practicalExample:
      "Respond to a curt email or tense remark today with unexpected courtesy and clarity.",
    reflectionQuestion:
      "Who in your life might soften over time if met consistently with patience instead of defensiveness?",
  },
  {
    dayIndex: 20,
    verseKey: "67:2",
    title: "Excellence in Action, Not Mere Quantity",
    tafsirReference: "Tafsir al-Qurtubi & Tafsir Ibn Kathir",
    tafsirHighlight:
      "Classical commentators cite Al-Fudayl ibn 'Iyad's explanation of 'ahsanu 'amala': the best deed is the one most sincere for Allah and most aligned with Prophetic guidance.",
    keyLesson:
      "Sincerity turns small routine actions into weighty worship.",
    practicalExample:
      "Choose one ordinary task today—cooking, studying, or serving a client—and perform it with mindful excellence for Allah's pleasure.",
    reflectionQuestion:
      "Are my actions shaped more by seeking people's notice or Allah's pleasure?",
  },
  {
    dayIndex: 21,
    verseKey: "29:69",
    title: "Striving Sincerely Opens Pathways of Guidance",
    tafsirReference: "Tafsir as-Sa'di & Tafsir Ibn Kathir",
    tafsirHighlight:
      "As-Sa'di notes that whoever exerts sincere effort in seeking Allah's pleasure, Allah guides them to His diverse pathways of clarity and steadfastness.",
    keyLesson:
      "Sincere movement toward truth—even in small steps—is met with divine guidance.",
    practicalExample:
      "Take one concrete step toward learning a Surah or improving a habit you have been postponing.",
    reflectionQuestion:
      "What small sincere step toward Allah have you been waiting to take?",
  },
  {
    dayIndex: 22,
    verseKey: "1:6",
    title: "The Daily Prayer for the Straight Path",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
    tafsirHighlight:
      "Ibn Kathir explains why believers ask for guidance at least seventeen times a day: we constantly need clarity in understanding truth and strength in walking upon it.",
    keyLesson:
      "Guidance is not a one-time checkbox; it is a continual daily need.",
    practicalExample:
      "In your next prayer, pause briefly after reciting 'Ihdinas-siratal-mustaqim' to feel the weight of that request.",
    reflectionQuestion:
      "In which decision this week do you most need Allah to show you the straight path?",
  },
  {
    dayIndex: 23,
    verseKey: "49:13",
    title: "True Honor Lies in Taqwa",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir al-Qurtubi",
    tafsirHighlight:
      "Ibn Kathir underscores that human diversity of nations and tribes exists for mutual acquaintance—not superiority—and nobility before Allah is measured strictly by righteousness.",
    keyLesson:
      "Dignity belongs to character and God-consciousness, never lineage, wealth, or background.",
    practicalExample:
      "Take a genuine interest in learning from someone of a different cultural or generational background in your community.",
    reflectionQuestion:
      "Do my judgments of people reflect Quranic standards of character or worldly stereotypes?",
  },
  {
    dayIndex: 24,
    verseKey: "39:10",
    title: "Boundless Reward for Quiet Endurance",
    tafsirReference: "Tafsir as-Sa'di",
    tafsirHighlight:
      "As-Sa'di explains that patience carries an unmeasured reward because clinging to faith and integrity during hardship demands deep devotion.",
    keyLesson:
      "Even when no human sees the sacrifice it took to stay kind or honest, Allah records it completely.",
    practicalExample:
      "Keep doing the right thing in one unnoticed responsibility today solely for Allah.",
    reflectionQuestion:
      "Where is Allah inviting you to practice steady patience without seeking immediate recognition?",
  },
  {
    dayIndex: 25,
    verseKey: "30:21",
    title: "Affection and Mercy in Family Life",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
    tafsirHighlight:
      "As-Sa'di notes that tranquility, love, and mercy within marriage and household life are among Allah's clear signs inviting gratitude and care.",
    keyLesson:
      "Strong homes are nourished through daily tenderness, forgiveness, and shared purpose.",
    practicalExample:
      "Perform one thoughtful act for a family member today before being asked.",
    reflectionQuestion:
      "What small habit would bring greater warmth and peace into your household this week?",
  },
  {
    dayIndex: 26,
    verseKey: "33:70",
    title: "Speaking Straightforward, Truthful Words",
    tafsirReference: "Tafsir Ibn Kathir",
    tafsirHighlight:
      "Ibn Kathir notes that 'qawlan sadida'—honest, accurate, upright speech—prompts Allah to rectify our deeds and forgive our shortcomings.",
    keyLesson:
      "Integrity on the tongue brings harmony and blessing into our actions.",
    practicalExample:
      "Verify facts before forwarding any claim today, and keep every promise—even minor ones.",
    reflectionQuestion:
      "How carefully do I weigh accuracy and kindness before speaking or sharing information?",
  },
  {
    dayIndex: 27,
    verseKey: "55:13",
    title: "Recognizing Continuous Favors",
    tafsirReference: "Tafsir at-Tabari & Tafsir Ibn Kathir",
    tafsirHighlight:
      "Repeated throughout Surah Ar-Rahman, this question invites both humankind and jinn to pause and acknowledge Allah's countless blessings in revelation, nature, and mercy.",
    keyLesson:
      "Wonder and gratitude keep the soul alive and humble.",
    practicalExample:
      "Step outside for two minutes today, look at the sky or trees, and reflect consciously on Allah's craftsmanship.",
    reflectionQuestion:
      "What overlooked wonder in creation or your own body deserves fresh gratitude today?",
  },
  {
    dayIndex: 28,
    verseKey: "28:77",
    title: "Balance Between Eternal Purpose and Worldly Life",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
    tafsirHighlight:
      "Ibn Kathir summarizes this balanced counsel: prioritize the Hereafter with what Allah has given you, do not neglect your lawful portion of this world, do good as Allah has done good to you, and avoid spreading corruption.",
    keyLesson:
      "Islam teaches purposeful balance—engaging responsibly in this world while aiming for the eternal home.",
    practicalExample:
      "Review your week's schedule to ensure work, rest, family, and worship each receive healthy attention.",
    reflectionQuestion:
      "Which area of your life feels out of balance right now—worldly hustle or spiritual nourishment?",
  },
  {
    dayIndex: 29,
    verseKey: "2:255",
    title: "Ayat al-Kursi: Sovereignty and Care of the Living Lord",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
    tafsirHighlight:
      "Ibn Kathir cites authentic traditions identifying Ayat al-Kursi as the greatest Ayah in the Quran, affirming Allah's eternal life, self-subsistence, all-encompassing knowledge, and effortless preservation of the heavens and earth.",
    keyLesson:
      "Knowing the greatness and wakefulness of Al-Hayy Al-Qayyum frees the believer from fear of creation.",
    practicalExample:
      "Recite Ayat al-Kursi after each obligatory prayer and before sleep while reflecting on two of Allah's attributes within it.",
    reflectionQuestion:
      "How does remembering that Allah 'neither slumbers nor sleeps' comfort your heart tonight?",
  },
  {
    dayIndex: 30,
    verseKey: "112:1",
    title: "Sincere Devotion to the One God",
    tafsirReference: "Tafsir Ibn Kathir & Tafsir as-Sa'di",
    tafsirHighlight:
      "Ibn Kathir records Prophetic narrations affirming Surah Al-Ikhlas equals one-third of the Quran in meaning because it establishes pure Tawhid—Allah's absolute Oneness, transcendence, and perfection.",
    keyLesson:
      "Simplifying life begins with anchoring devotion solely to the One Creator.",
    practicalExample:
      "Begin and end your day renewing sincerity: seek Allah's approval above all competing expectations.",
    reflectionQuestion:
      "What competing approval or distraction most needs to take a back seat to pleasing Allah?",
  },
];
