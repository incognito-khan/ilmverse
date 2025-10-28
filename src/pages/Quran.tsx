import React, { useEffect, useState } from 'react';
import { getSurahList } from '../lib/api';
import { Surah as SurahType } from '../types';
import SurahCard from '../components/SurahCard';
import { Skeleton } from '../components/Skeleton';

const Quran = () => {
  const [surahs, setSurahs] = useState<SurahType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getSurahList();
        setSurahs(data);
      } catch (err) {
        setError('Failed to load Surahs. Please check your connection and try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchSurahs();
  }, []);

  return (
    <div className="space-y-8 pb-16 md:pb-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">The Holy Qur'an</h1>
        <p className="mt-2 text-lg text-muted-foreground">Browse and explore all 114 chapters.</p>
      </div>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="h-[92px] w-full" />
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
          {surahs.map((surah) => (
            <SurahCard key={surah.number} surah={surah} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Quran;
