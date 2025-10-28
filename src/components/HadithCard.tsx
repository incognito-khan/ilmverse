import React from 'react';
import { Hadith } from '../types';

interface HadithCardProps {
  hadith: Hadith;
}

const HadithCard: React.FC<HadithCardProps> = ({ hadith }) => {
  return (
    <div className="p-4 md:p-6 bg-card border rounded-lg space-y-4">
      <h4 className="font-semibold text-primary">Hadith {hadith.hadithNumber}</h4>
      
      {hadith.urduText && (
        <p className="text-right text-xl md:text-2xl font-serif leading-relaxed text-foreground" dir="rtl">
          {hadith.urduText}
        </p>
      )}
      
      <p className="text-muted-foreground leading-relaxed">
        {hadith.englishText.replace(/"/g, '')}
      </p>
    </div>
  );
};

export default HadithCard;
