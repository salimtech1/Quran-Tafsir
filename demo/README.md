# Al-Bayan public guest edition

A static, client-only version of the original Next.js Quran & Tafsir project. It reuses its React components and Tailwind styling. Quran verses, translations and commentary are requested live from the same public source endpoints as the original project (Al Quran Cloud and the spa5k tafsir_api collection through jsDelivr). The public guest edition pins tafsir_api **v1.3.0**, which includes the upstream corrected verse mappings, validates each returned reference, and distinguishes a missing digital entry from retrieval or validation failure. This focused update does not change the separate full-stack edition or its database cache. No verse is fabricated. The supplied educational reflections remain separate from the retrieved commentary.

Guest-mode preferences, bookmarks, and completed Surahs stay in localStorage, not a database. This build does not register users or synchronize information across devices; the separate original Next.js application retains database-backed accounts. Browser access to external content APIs is required.
```sh
npm ci
npm run dev
npm run build
```
Deploy the generated `dist/` directory on any static host. Navigation uses hash routes so it works on subdirectory hosts.
