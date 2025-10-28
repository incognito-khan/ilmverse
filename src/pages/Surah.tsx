import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { getSurahDetail } from '../lib/api';
import { ProcessedSurah } from '../types';
import AyahCard from '../components/AyahCard';
import AudioPlayer from '../components/AudioPlayer';
import { Skeleton } from '../components/Skeleton';
import { ArrowLeft, BookOpen, Mic } from 'lucide-react';
import { Switch } from '../components/ui/Switch';
import { AnimatePresence } from 'framer-motion';

const Surah = () => {
  const { surahNumber } = useParams<{ surahNumber: string }>();
  const [searchParams] = useSearchParams();
  const highlightAyah = searchParams.get('ayah');

  const [surahData, setSurahData] = useState<ProcessedSurah | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentAyahIndex, setCurrentAyahIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [autoPlayNext, setAutoPlayNext] = useState(true);
  
  const ayahRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!surahNumber) return;
    const fetchSurah = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getSurahDetail(parseInt(surahNumber, 10));
        setSurahData(data);
        ayahRefs.current = Array(data.ayahs.length).fill(null);
      } catch (err) {
        setError('Failed to load Surah details. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchSurah();
  }, [surahNumber]);

  useEffect(() => {
    if (loading || !surahData) return;

    if (highlightAyah) {
      const ayahToScroll = parseInt(highlightAyah, 10);
      const ayahIndex = surahData.ayahs.findIndex(a => a.numberInSurah === ayahToScroll);
      if (ayahIndex !== -1) {
        setTimeout(() => {
          ayahRefs.current[ayahIndex]?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }, 300); // Small delay to ensure rendering
      }
    }
  }, [loading, surahData, highlightAyah]);

  useEffect(() => {
    if (isPlaying && currentAyahIndex !== null) {
      ayahRefs.current[currentAyahIndex]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [currentAyahIndex, isPlaying]);

  const handleSelectAyah = (index: number) => {
    if (currentAyahIndex === index) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentAyahIndex(index);
      setIsPlaying(true);
    }
  };

  const handlePlayPause = () => {
    if (currentAyahIndex !== null) {
      setIsPlaying(!isPlaying);
    } else if (surahData?.ayahs.length) {
      setCurrentAyahIndex(0);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    if (surahData && currentAyahIndex !== null && currentAyahIndex < surahData.ayahs.length - 1) {
      setCurrentAyahIndex(currentAyahIndex + 1);
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    if (currentAyahIndex !== null && currentAyahIndex > 0) {
      setCurrentAyahIndex(currentAyahIndex - 1);
      setIsPlaying(true);
    }
  };

  const handleAudioEnded = () => {
    if (autoPlayNext) {
      handleNext();
    } else {
      setIsPlaying(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 pb-24">
        <Skeleton className="h-20 w-full rounded-lg" />
        <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="p-4 bg-card border rounded-lg">
                <div className="flex items-start space-x-4">
                    <div className="space-y-2">
                        <Skeleton className="h-5 w-5 rounded-full" />
                        <Skeleton className="h-6 w-6 rounded-full" />
                    </div>
                    <div className="flex-1 space-y-4">
                        <Skeleton className="h-8 w-full rounded-md" />
                        <Skeleton className="h-5 w-3/4 rounded-md" />
                    </div>
                </div>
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
        <Link to="/quran" className="mt-4 inline-flex items-center text-sm font-semibold text-destructive">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Qur'an List
        </Link>
      </div>
    );
  }

  if (!surahData) return null;

  return (
    <div className="pb-32 md:pb-24">
      <header className="sticky top-14 z-40 bg-background/90 backdrop-blur-lg border-b -mx-4 px-4">
        <div className="container mx-auto py-4">
          <Link to="/quran" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Qur'an
          </Link>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold">{surahData.info.englishName} - {surahData.info.name}</h1>
              <p className="text-muted-foreground">{surahData.info.englishNameTranslation}</p>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
               <div className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Translation</span>
                <Switch id="translation-toggle" checked={showTranslation} onCheckedChange={setShowTranslation} />
              </div>
              <div className="flex items-center space-x-2">
                <Mic className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Auto-play</span>
                <Switch id="autoplay-toggle" checked={autoPlayNext} onCheckedChange={setAutoPlayNext} />
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <div className="mt-4 -mx-4">
        <AnimatePresence>
          {surahData.ayahs.map((ayah, index) => {
            const isHighlighted = highlightAyah ? ayah.numberInSurah === parseInt(highlightAyah, 10) : false;
            return (
              <div ref={el => { if (el) ayahRefs.current[index] = el; }} key={ayah.number}>
                <AyahCard
                  ayah={ayah}
                  showTranslation={showTranslation}
                  isPlaying={isPlaying && currentAyahIndex === index}
                  onPlay={() => handleSelectAyah(index)}
                  isHighlighted={isHighlighted}
                />
              </div>
            )
          })}
        </AnimatePresence>
      </div>

      {surahData.ayahs.length > 0 && (
        <AudioPlayer
            ayahs={surahData.ayahs}
            currentAyahIndex={currentAyahIndex}
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onNext={handleNext}
            onPrev={handlePrev}
            onEnded={handleAudioEnded}
        />
      )}
    </div>
  );
};

export default Surah;
