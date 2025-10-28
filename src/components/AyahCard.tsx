import React from 'react';
import { PlayCircle, PauseCircle } from 'lucide-react';
import { ProcessedAyah } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface AyahCardProps {
  ayah: ProcessedAyah;
  showTranslation: boolean;
  isPlaying: boolean;
  onPlay: () => void;
  isHighlighted?: boolean;
}

const AyahCard: React.FC<AyahCardProps> = ({ ayah, showTranslation, isPlaying, onPlay, isHighlighted }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`p-4 border-b transition-colors duration-300 ${isPlaying ? 'bg-primary/10' : 'hover:bg-accent/50'} ${isHighlighted ? 'bg-yellow-400/20' : ''}`}
    >
      <div className="flex items-start space-x-4">
        <div className="flex flex-col items-center space-y-2 pt-1">
          <span className="text-sm font-semibold text-primary">{ayah.numberInSurah}</span>
          <button onClick={onPlay} className="text-muted-foreground hover:text-primary transition-colors">
            {isPlaying ? <PauseCircle className="h-6 w-6 text-primary" /> : <PlayCircle className="h-6 w-6" />}
            <span className="sr-only">Play Ayah</span>
          </button>
        </div>
        <div className="flex-1 space-y-4">
          <p className="text-right text-2xl md:text-3xl font-serif leading-relaxed text-foreground" dir="rtl">
            {ayah.arabicText}
          </p>
          <AnimatePresence>
            {showTranslation && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="text-muted-foreground"
              >
                {ayah.englishText}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default AyahCard;
