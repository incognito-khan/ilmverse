export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan';
}

export interface SurahListResponse {
  code: number;
  status: string;
  data: Surah[];
}

// Types for Surah Detail
export interface Ayah {
  number: number;
  audio: string;
  audioSecondary?: string[];
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean | { id: number; recommended: boolean; obligatory: boolean };
}

export interface Edition {
  identifier: string;
  language: string;
  name: string;
  englishName: string;
  format: string;
  type: string;
  direction: string;
}

export interface SurahDetail {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
  ayahs: Ayah[];
  edition: Edition;
}

export interface SurahDetailResponse {
  code: number;
  status: string;
  data: SurahDetail[];
}

export interface ProcessedAyah {
  number: number;
  numberInSurah: number;
  arabicText: string;
  englishText: string;
  audioUrl: string;
}

export interface ProcessedSurah {
  info: Surah;
  ayahs: ProcessedAyah[];
}

// --- Hadith Types (Internal App Representation) ---

export interface HadithCollection {
  bookName: string; // This will be the slug, e.g., "bukhari"
  writerName: string; // e.g., "Sahih al-Bukhari"
  hadiths_count: number;
  bookSlug?: string;
}

// export interface HadithCollection {
//   name: string; // This will be the slug, e.g., "bukhari"
//   title: string; // e.g., "Sahih al-Bukhari"
//   totalHadiths: number;
//   writer?: string;
// }

export interface Hadith {
  urn: number; // Using 'id' from the new API
  hadithNumber: string;
  arabicText: string;
  englishText: string;
  urduText?: string | null;
  narrator?: string; // Not always present in the new API's main hadith object
  collection: string;
}


// --- Raw API Response Types for hadithapi.com ---

export interface HadithApiCollection {
  id: number;
  bookName: string;
  writerName: string;
  aboutWriter: string;
  writerDeath: string;
  bookSlug: string;
  hadiths_count: number;
}

export interface HadithApiCollectionsResponse {
  books: HadithApiCollection[];
}

export interface HadithApiHadith {
  id: number;
  hadithNumber: string;
  englishNarrator: string;
  hadithEnglish: string;
  hadithUrdu: string | null;
  hadithArabic: string;
  chapterId: number;
  bookId: number;
  bookSlug: string;
  volume: number;
  status: string;
}

export interface HadithApiListResponse {
  hadiths: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    data: HadithApiHadith[];
  };
  message: string;
  status: number;
}


// --- Search Types ---

export interface QuranSearchResult {
  count: number;
  matches: {
    surah: {
      number: number;
      englishName: string;
    };
    numberInSurah: number;
    englishText: string;
    urduText: string;
  }[];
}

// Using the same HadithApiListResponse for search results
export type HadithSearchResult = HadithApiListResponse;
