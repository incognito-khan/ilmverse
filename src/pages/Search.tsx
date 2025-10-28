import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { searchQuran, searchHadith } from '../lib/api';
import { QuranSearchResult, HadithSearchResult, Hadith } from '../types';
import { useDebounce } from '../hooks/useDebounce';
import { Loader2, Search as SearchIcon, BookOpen, BookText } from 'lucide-react';
import { Skeleton } from '../components/Skeleton';
import QuranSearchResultCard from '../components/QuranSearchResultCard';
import HadithCard from '../components/HadithCard';

type SearchTab = 'quran' | 'hadith';

const Search = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeTab, setActiveTab] = useState<SearchTab>('quran');

  const [quranResults, setQuranResults] = useState<QuranSearchResult | null>(null);
  const [hadithResults, setHadithResults] = useState<Hadith[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    navigate(`/search?q=${encodeURIComponent(debouncedQuery)}`, { replace: true });

    if (debouncedQuery.trim().length < 3) {
      setQuranResults(null);
      setHadithResults([]);
      setLoading(false);
      return;
    }

    const performSearch = async () => {
      setLoading(true);
      setError(null);
      try {
        const language: "english" | "arabic" | "urdu" = "english";
        const book = undefined;
        const page = 1;
        const limit = 20;

        const [quranData, hadithData] = await Promise.all([
          searchQuran(debouncedQuery),
          searchHadith(debouncedQuery, "english", "sahih-muslim")
        ]);
        setQuranResults(quranData);
        console.log(quranResults, 'quranResults')

        const mappedHadiths = hadithData.hadiths.data.map(h => ({
          urn: h.id,
          hadithNumber: h.hadithNumber,
          arabicText: h.hadithArabic,
          englishText: h.hadithEnglish,
          urduText: h.hadithUrdu,
          narrator: h.englishNarrator,
          collection: h.bookSlug,
        }));
        setHadithResults(mappedHadiths);

      } catch (err: any) {
        setError(err.message || 'An error occurred during the search.');
      } finally {
        setLoading(false);
      }
    };

    performSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  return (
    <div className="pb-16 md:pb-8">
      <div className="relative mb-6">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search Qur'an and Hadith..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-12 w-full rounded-md border border-input bg-transparent pl-10 pr-4 text-lg placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {loading && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 animate-spin text-muted-foreground" />}
      </div>

      <div className="flex border-b mb-4">
        <TabButton
          icon={<BookOpen className="h-4 w-4 mr-2" />}
          label="Qur'an"
          count={quranResults?.count}
          isActive={activeTab === 'quran'}
          onClick={() => setActiveTab('quran')}
        />
        <TabButton
          icon={<BookText className="h-4 w-4 mr-2" />}
          label="Hadith"
          count={hadithResults.length}
          isActive={activeTab === 'hadith'}
          onClick={() => setActiveTab('hadith')}
        />
      </div>

      {error && (
        <div className="text-center py-10 px-4 rounded-md border border-destructive/50 bg-destructive/10 text-destructive">
          <h3 className="font-semibold">Search Failed</h3>
          <p>{error}</p>
        </div>
      )}

      {!loading && debouncedQuery.trim().length < 3 && (
        <div className="text-center py-16 text-muted-foreground">
          <p>Please enter at least 3 characters to search.</p>
        </div>
      )}

      {!loading && debouncedQuery.trim().length >= 3 && !error && (
        <>
          {activeTab === 'quran' && (
            <div className="space-y-4">
              {quranResults && quranResults.count > 0 ? (
                quranResults.matches.map((match, index) => (
                  <QuranSearchResultCard key={`${match.surah.number}-${match.numberInSurah}-${index}`} match={match} query={debouncedQuery} />
                ))
              ) : (
                <p className="text-center py-16 text-muted-foreground">No results found in the Qur'an for "{debouncedQuery}".</p>
              )}
            </div>
          )}
          {activeTab === 'hadith' && (
            <div className="space-y-4">
              {hadithResults.length > 0 ? (
                hadithResults.map((hadith) => (
                  <HadithCard key={hadith.urn} hadith={hadith} />
                ))
              ) : (
                <p className="text-center py-16 text-muted-foreground">No results found in Hadith for "{debouncedQuery}".</p>
              )}
            </div>
          )}
        </>
      )}

      {loading && (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      )}
    </div>
  );
};

const TabButton = ({ icon, label, count, isActive, onClick }: { icon: React.ReactNode, label: string, count?: number, isActive: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`flex items-center px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${isActive
        ? 'border-primary text-primary'
        : 'border-transparent text-muted-foreground hover:text-foreground'
      }`}
  >
    {icon}
    {label}
    {count !== undefined && <span className="ml-2 bg-muted text-muted-foreground text-xs font-mono px-1.5 py-0.5 rounded-full">{count}</span>}
  </button>
);

export default Search;
