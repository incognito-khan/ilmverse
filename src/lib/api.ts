import axios from 'axios';
import { 
  SurahListResponse, 
  SurahDetailResponse, 
  ProcessedSurah, 
  Surah, 
  HadithCollection,
  Hadith,
  QuranSearchResult,
  HadithApiCollectionsResponse,
  HadithApiListResponse,
  HadithSearchResult,
  HadithApiHadith
} from '../types';

const quranApiClient = axios.create({
  baseURL: 'https://api.alquran.cloud/v1',
});

// --- Hadith API Configuration ---
const HADITH_API_BASE_URL = 'https://hadithapi.com/api';
// const HADITH_API_KEY = import.meta.env.VITE_HADITH_API_KEY;
const HADITH_API_KEY = '$2y$10$VTaXPOFjHLat6k4BRk0tnVVYYRw1osBrJw2ilZGkO8B772s2m';
console.log(HADITH_API_KEY)

const fetchHadithApi = async (endpoint: string, params: Record<string, any> = {}) => {
  console.log(endpoint, params)
  // Add the API key to all requests
  params.apiKey = HADITH_API_KEY;

  const query = new URLSearchParams({
    ...params,
    apiKey: HADITH_API_KEY,
  }).toString();

  console.log(query, 'query')

  const targetUrl = `${HADITH_API_BASE_URL}${endpoint}?${query}`;
  console.log(targetUrl, 'targetUrl')

  try {
    const response = await axios.get(targetUrl);
    // The /raw endpoint of allorigins should return JSON directly, but as a fallback, we parse if it's a string.
    if (typeof response.data === 'string') {
        try {
            return JSON.parse(response.data);
        } catch (e) {
            console.error("Failed to get response:", response.data);
            throw new Error("Proxy returned invalid JSON.");
        }
    }
    return response.data;
  } catch (error) {
    console.error(`Error fetching from Hadith API: ${targetUrl}`, error);
    throw error; // Re-throw the original error to be handled by the calling function
  }
};

const fetchHadithsApi = async (endpoint: string, params: Record<string, any> = {}) => {
  // Add the API key to all requests
  params.apiKey = HADITH_API_KEY;
  
  const queryString = new URLSearchParams(params).toString();
  // const targetUrl = `${HADITH_API_BASE_URL}${endpoint}?apiKey=${HADITH_API_KEY}`;
  const targetUrl = `${HADITH_API_BASE_URL}${endpoint}?apiKey=${encodeURIComponent(HADITH_API_KEY)}`;
  console.log(targetUrl, 'targetUrl')

  try {
    const response = await axios.get(targetUrl);
    // The /raw endpoint of allorigins should return JSON directly, but as a fallback, we parse if it's a string.
    if (typeof response.data === 'string') {
        try {
            return JSON.parse(response.data);
        } catch (e) {
            console.error("Failed to get response:", response.data);
            throw new Error("Proxy returned invalid JSON.");
        }
    }
    return response.data;
  } catch (error) {
    console.error(`Error fetching from Hadith API: ${targetUrl}`, error);
    throw error; // Re-throw the original error to be handled by the calling function
  }
};


// --- Qur'an API Functions ---

export const getSurahList = async (): Promise<Surah[]> => {
  try {
    const response = await quranApiClient.get<SurahListResponse>('/surah');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching Surah list:', error);
    throw new Error('Failed to fetch Surah list. Please try again later.');
  }
};

export const getSurahDetail = async (surahNumber: number): Promise<ProcessedSurah> => {
  try {
    const response = await quranApiClient.get<SurahDetailResponse>(
      `/surah/${surahNumber}/editions/quran-uthmani,en.sahih,ar.alafasy`
    );

    const responseData = response.data.data;
    const arabicEdition = responseData.find(ed => ed.edition.identifier === 'quran-uthmani');
    const englishEdition = responseData.find(ed => ed.edition.identifier === 'en.sahih');
    const audioEdition = responseData.find(ed => ed.edition.identifier === 'ar.alafasy');

    if (!arabicEdition || !englishEdition || !audioEdition) {
      throw new Error('One or more required editions are missing in the API response.');
    }

    const processedAyahs = arabicEdition.ayahs.map((_, index) => {
      const arabicAyah = arabicEdition.ayahs[index];
      const englishAyah = englishEdition.ayahs[index];
      const audioAyah = audioEdition.ayahs[index];

      return {
        number: arabicAyah.number,
        numberInSurah: arabicAyah.numberInSurah,
        arabicText: arabicAyah.text,
        englishText: englishAyah.text,
        audioUrl: audioAyah.audio,
      };
    });

    const surahInfo: Surah = {
      number: arabicEdition.number,
      name: arabicEdition.name,
      englishName: arabicEdition.englishName,
      englishNameTranslation: arabicEdition.englishNameTranslation,
      numberOfAyahs: arabicEdition.numberOfAyahs,
      revelationType: arabicEdition.revelationType,
    };

    return { info: surahInfo, ayahs: processedAyahs };
  } catch (error) {
    console.error(`Error fetching Surah ${surahNumber} details:`, error);
    throw new Error('Failed to fetch Surah details. Please try again later.');
  }
};


// --- Hadith API Functions (using hadithapi.com) ---

export const getHadithCollections = async (): Promise<HadithCollection[]> => {
  try {
    const response: HadithApiCollectionsResponse = await fetchHadithApi('/books');
    console.log(response, 'response')
    return response?.books?.map(collection => ({
      bookSlug: collection.bookSlug,
      bookName: collection.bookName,
      hadiths_count: collection.hadiths_count,
      writerName: collection.writerName,
      aboutWriter: collection.aboutWriter,
      writerDeath: collection.writerDeath,
    }));
  } catch (error) {
    console.error('Error fetching Hadith collections:', error);
    throw new Error('Failed to fetch Hadith collections. Please check your API key and connection.');
  }
};

export const getHadiths = async (collectionName: string, page: number, limit: number = 20): Promise<{ data: Hadith[], hasMore: boolean, total: number }> => {
  try {
    const response: HadithApiListResponse = await fetchHadithApi(`/hadiths`, { limit, page, book: collectionName });
    // console.log(response)
    
    const responseData = response.hadiths.data;
    const mappedData: Hadith[] = responseData.map(h => ({
      urn: h.id,
      hadithNumber: h.hadithNumber,
      arabicText: h.hadithArabic,
      englishText: h.hadithEnglish,
      urduText: h.hadithUrdu,
      narrator: h.englishNarrator,
      collection: h.bookSlug,
    }));

    return {
      data: mappedData,
      hasMore: response.hadiths.current_page < response.hadiths.last_page,
      total: response.hadiths.total,
    };
  } catch (error) {
    console.error(`Error fetching Hadiths for ${collectionName}:`, error);
    throw new Error(`Failed to fetch Hadiths for ${collectionName}.`);
  }
};


// --- Search API Functions ---

// export const searchQuran = async (query: string): Promise<QuranSearchResult> => {
//   if (!query) return { count: 0, matches: [] };
//   try {
//     const [englishRes, urduRes] = await Promise.all([
//       quranApiClient.get(`/search/${encodeURIComponent(query)}/all/en.sahih`),
//       quranApiClient.get(`/search/${encodeURIComponent(query)}/all/ur.junagarhi`)
//     ]);
//     const englishMatches = englishRes.data.data.matches || [];
//     const urduMatches = urduRes.data.data.matches || [];

//     const mergedMatches = englishMatches.map((eng: any, idx: number) => ({
//       surah: {
//         number: eng.surah.number,
//         englishName: eng.surah.englishName,
//       },
//       numberInSurah: eng.numberInSurah,
//       englishText: eng.text,
//       urduText: urduMatches[idx]?.text || "",
//     }));

//     return {
//       count: englishRes.data.data.count,
//       matches: mergedMatches,
//     };

//     // const response = await quranApiClient.get(`/search/${encodeURIComponent(query)}/all/en.sahih`);
//     // return response.data.data;
//   } catch (error) {
//     console.error('Error searching Qur\'an:', error);
//     throw new Error('Failed to perform Qur\'an search.');
//   }
// }

// export const searchQuran = async (query: string): Promise<QuranSearchResult> => {
//   if (!query.trim()) return { count: 0, matches: [] };

//   try {
//     // Step 1: Search only in English
//     const { data: engData } = await quranApiClient.get(`/search/${encodeURIComponent(query)}/all/en.sahih`);
//     const englishMatches = engData.data.matches || [];

//     // Step 2: Fetch Urdu translation for each result
//     const urduTexts = await Promise.all(
//       englishMatches.map(async (eng: any) => {
//         try {
//           const { data: urduRes } = await quranApiClient.get(`/ayah/${eng.surah.number}:${eng.numberInSurah}/ur.junagarhi`);
//           return urduRes.data.text;
//         } catch {
//           return ""; // fallback if Urdu translation missing
//         }
//       })
//     );

//     // Step 3: Merge English + Urdu
//     const mergedMatches = englishMatches.map((eng: any, idx: number) => ({
//       surah: {
//         number: eng.surah.number,
//         englishName: eng.surah.englishName,
//       },
//       numberInSurah: eng.numberInSurah,
//       englishText: eng.text,
//       urduText: urduTexts[idx],
//     }));

//     return {
//       count: engData.data.count,
//       matches: mergedMatches,
//     };
//   } catch (error) {
//     console.error("Error searching Qur'an:", error);
//     throw new Error("Failed to perform Qur'an search.");
//   }
// };

export const searchQuran = async (query: string): Promise<QuranSearchResult> => {
  if (!query.trim()) return { count: 0, matches: [] };

  try {
    // Step 1: Search only in English
    const { data: engData } = await quranApiClient.get(`/search/${encodeURIComponent(query)}/all/en.sahih`);
    const englishMatches = engData.data.matches || [];

    // Step 2: Fetch Urdu translation in batches
    async function fetchUrdu(engMatches: any[], batchSize = 5, delayMs = 200) {
      const urduTexts: string[] = [];

      for (let i = 0; i < engMatches.length; i += batchSize) {
        const batch = engMatches.slice(i, i + batchSize);
        const batchResults = await Promise.all(
          batch.map(async (eng) => {
            try {
              const { data: urduRes } = await quranApiClient.get(
                `/ayah/${eng.surah.number}:${eng.numberInSurah}/ur.junagarhi`
              );
              return urduRes.data.text;
            } catch {
              return "";
            }
          })
        );
        urduTexts.push(...batchResults);
        await new Promise((res) => setTimeout(res, delayMs)); // small pause between batches
      }

      return urduTexts;
    }

    const urduTexts = await fetchUrdu(englishMatches);

    // Step 3: Merge English + Urdu
    const mergedMatches = englishMatches.map((eng: any, idx: number) => ({
      surah: {
        number: eng.surah.number,
        englishName: eng.surah.englishName,
      },
      numberInSurah: eng.numberInSurah,
      englishText: eng.text,
      urduText: urduTexts[idx],
    }));

    return {
      count: engData.data.count,
      matches: mergedMatches,
    };
  } catch (error) {
    console.error("Error searching Qur'an:", error);
    throw new Error("Failed to perform Qur'an search.");
  }
};



// export const searchHadith = async (query: string): Promise<HadithSearchResult> => {
//   if (!query) return { data: { hadiths: { data: [], meta: { total: 0, current_page: 1, last_page: 1, per_page: 20 } } } };
//   try {
//     const response: HadithSearchResult = await fetchSearchHadith('/search', { query });
//     return response;
//   } catch (error) {
//     console.error('Error searching Hadith:', error);
//     throw new Error('Failed to perform Hadith search.');
//   }
// }

export const searchHadith = async (
  query: string,
  language: "english" | "arabic" | "urdu" = "english",
  book?: string,
  page: number = 1,
  limit: number = 20
): Promise<HadithSearchResult> => {
  try {
    if (!query.trim()) throw new Error("Search query cannot be empty.");

    const params: Record<string, any> = { page, limit };

    if (language === "english") params.hadithEnglish = query;
    if (language === "arabic") params.hadithArabic = query;
    if (language === "urdu") params.hadithUrdu = query;
    if (book) params.book = book;

    const response: any = await fetchHadithApi("/hadiths", params);

    const hadiths = response.hadiths.data;

    const mappedHadiths: HadithApiHadith[] = hadiths.map((h: any) => ({
      id: h.id,
      hadithNumber: h.hadithNumber,
      hadithArabic: h.hadithArabic,
      hadithEnglish: h.hadithEnglish,
      hadithUrdu: h.hadithUrdu,
      englishNarrator: h.englishNarrator,
      bookSlug: h.bookSlug,
      bookName: h.book.bookName,
      chapterId: h.chapterId,
      collectionId: h.collectionId,
      reference: h.reference,
    }));

    const result = {
      hadiths: {
        current_page: response.hadiths.current_page,
        last_page: response.hadiths.last_page,
        per_page: response.hadiths.per_page,
        total: response.hadiths.total,
        data: mappedHadiths,
      },
      message: response.message || "Hadiths found",
      status: response.status || 200,
    };

    return result;

    // return {
    //   data: mappedData,
    //   hasMore: response.hadiths.current_page < response.hadiths.last_page,
    //   total: response.hadiths.total,
    // };
  } catch (error) {
    console.error("Error searching hadiths:", error);
    throw new Error("Failed to search hadiths.");
  }
};
