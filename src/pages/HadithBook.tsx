import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { getHadiths } from '../lib/api';
import { Hadith } from '../types';
import HadithCard from '../components/HadithCard';
import { Skeleton } from '../components/Skeleton';
import { ArrowLeft, Loader2 } from 'lucide-react';

const HadithBook = () => {
  const { bookSlug } = useParams<{ bookSlug: string }>();
  const location = useLocation();
  const { title, writer, totalHadiths } = location.state || {};
  
  const [hadiths, setHadiths] = useState<Hadith[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchHadiths = useCallback(async (pageNum: number) => {
    if (!bookSlug) return;
    
    pageNum === 1 ? setLoading(true) : setLoadingMore(true);
    setError(null);

    try {
      const data = await getHadiths(bookSlug, pageNum);
      setHadiths(prev => pageNum === 1 ? data.data : [...prev, ...data.data]);
      setHasMore(data.hasMore);
    } catch (err: any) {
      setError(err.message || 'Failed to load Hadiths. Please try again.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [bookSlug]);

  useEffect(() => {
    if (bookSlug) {
        setHadiths([]);
        setPage(1);
        setHasMore(true);
        fetchHadiths(1);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookSlug]);

  const loadMore = () => {
    if (hasMore && !loadingMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchHadiths(nextPage);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 pb-24">
        <Skeleton className="h-24 w-full rounded-lg" />
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="p-4 bg-card border rounded-lg space-y-4">
              <Skeleton className="h-5 w-1/4 rounded-md" />
              <Skeleton className="h-8 w-full rounded-md" />
              <Skeleton className="h-5 w-3/4 rounded-md" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 px-4 rounded-md border border-destructive/50 bg-destructive/10 text-destructive">
        <h3 className="font-semibold">An Error Occurred</h3>
        <p>{error}</p>
        <Link to="/hadith" className="mt-4 inline-flex items-center text-sm font-semibold text-destructive">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Hadith Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <header className="sticky top-14 z-40 bg-background/90 backdrop-blur-lg border-b -mx-4 px-4 mb-4">
        <div className="container mx-auto py-4">
          <Link to="/hadith" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-2">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Collections
          </Link>
          <h1 className="text-3xl font-bold">{title || 'Hadith Book'}</h1>
          {writer && <p className="text-muted-foreground">{totalHadiths?.toLocaleString()} Hadiths by {writer}</p>}
        </div>
      </header>
      
      <div className="space-y-4">
        {hadiths.map((hadith) => (
          <HadithCard key={hadith.urn} hadith={hadith} />
        ))}
      </div>

      <div className="mt-8 text-center">
        {loadingMore ? (
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium px-4 py-2 bg-primary text-primary-foreground" disabled>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Loading...
          </button>
        ) : hasMore ? (
          <button onClick={loadMore} className="inline-flex items-center justify-center rounded-md text-sm font-medium px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90">
            Load More
          </button>
        ) : (
          <p className="text-muted-foreground">You've reached the end of the collection.</p>
        )}
      </div>
    </div>
  );
};

export default HadithBook;
