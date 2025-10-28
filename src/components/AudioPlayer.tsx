import React, { useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { ProcessedAyah } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface AudioPlayerProps {
  ayahs: ProcessedAyah[];
  currentAyahIndex: number | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onEnded: () => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({
  ayahs,
  currentAyahIndex,
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  onEnded,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentAyah = currentAyahIndex !== null ? ayahs[currentAyahIndex] : null;

  useEffect(() => {
    const audioElement = audioRef.current;
    if (audioElement && currentAyah) {
      if (audioElement.src !== currentAyah.audioUrl) {
        audioElement.src = currentAyah.audioUrl;
      }
      if (isPlaying) {
        audioElement.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioElement.pause();
      }
    }
  }, [isPlaying, currentAyah]);

  return (
    <AnimatePresence>
      {currentAyah && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-16 md:bottom-0 left-0 right-0 z-50"
        >
          <div className="bg-card/80 backdrop-blur-lg border-t p-4 shadow-lg">
            <div className="container mx-auto flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate text-foreground">
                  Ayah {currentAyah.numberInSurah}
                </p>
                <p className="text-sm text-muted-foreground truncate">
                  Playing from Surah
                </p>
              </div>
              <div className="flex items-center space-x-2 md:space-x-4">
                <button onClick={onPrev} className="p-2 rounded-full hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed" disabled={currentAyahIndex === 0}>
                  <SkipBack className="h-5 w-5" />
                  <span className="sr-only">Previous Ayah</span>
                </button>
                <button onClick={onPlayPause} className="p-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                  <span className="sr-only">{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button onClick={onNext} className="p-2 rounded-full hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed" disabled={currentAyahIndex === ayahs.length - 1}>
                  <SkipForward className="h-5 w-5" />
                  <span className="sr-only">Next Ayah</span>
                </button>
              </div>
            </div>
            <audio ref={audioRef} onEnded={onEnded} className="hidden" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AudioPlayer;
