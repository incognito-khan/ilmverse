import React from 'react';
import { Link } from 'react-router-dom';
import { Surah } from '../types';

interface SurahCardProps {
  surah: Surah;
}

const SurahCard: React.FC<SurahCardProps> = ({ surah }) => {
  return (
    <Link to={`/quran/${surah.number}`} className="block group">
      <div className="p-4 bg-card border rounded-lg transition-all duration-300 hover:border-primary hover:shadow-lg hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative flex items-center justify-center h-12 w-12">
                <svg className="absolute text-muted/50 group-hover:text-primary/20 transition-colors duration-300" width="100%" height="100%" viewBox="0 0 36 36">
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="2"></path>
                </svg>
                <span className="text-base font-bold text-muted-foreground group-hover:text-primary transition-colors duration-300">{surah.number}</span>
            </div>
            <div>
              <h3 className="text-md font-semibold text-card-foreground">{surah.englishName}</h3>
              <p className="text-sm text-muted-foreground">{surah.englishNameTranslation}</p>
            </div>
          </div>
          <div className="text-right flex-shrink-0 pl-2">
            <h3 className="text-xl font-bold font-serif text-primary">{surah.name}</h3>
            <div className="flex items-center justify-end space-x-2 text-xs text-muted-foreground">
                <span>{surah.revelationType}</span>
                <span>•</span>
                <span>{surah.numberOfAyahs} Ayahs</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SurahCard;
