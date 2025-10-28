import React, { useEffect, useState } from 'react';
import { getHadithCollections } from '../lib/api';
import { HadithCollection } from '../types';
import HadithCollectionCard from '../components/HadithCollectionCard';
import { Skeleton } from '../components/Skeleton';

const Hadith = () => {
  const [collections, setCollections] = useState<HadithCollection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getHadithCollections();
        setCollections(data);
      } catch (err) {
        setError('Failed to load Hadith collections. Please check your connection and try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, []);

  return (
    <div className="space-y-8 pb-16 md:pb-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">Hadith Collections</h1>
        <p className="mt-2 text-lg text-muted-foreground">Browse the major compilations of Prophetic traditions.</p>
      </div>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-[120px] w-full" />
          ))}
        </div>
      )}

      {error && (
        <div className="text-center py-10 px-4 rounded-md border border-destructive/50 bg-destructive/10 text-destructive">
          <h3 className="font-semibold">An Error Occurred</h3>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {collections.map((collection) => (
            <HadithCollectionCard key={collection.bookSlug} collection={collection} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Hadith;
