import React from 'react';
import { Link } from 'react-router-dom';
import { QuranSearchResult } from '../types';

interface QuranSearchResultCardProps {
  match: QuranSearchResult['matches'][0];
  query: string;
}

const HighlightedText = ({ text, highlight }: { text: string, highlight: string }) => {
  if (!highlight.trim()) {
    return <span>{text}</span>;
  }
  const regex = new RegExp(`(${highlight})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-primary/20 text-primary/90 font-semibold rounded px-1 py-0.5">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
};

const QuranSearchResultCard: React.FC<QuranSearchResultCardProps> = ({ match, query }) => {
  console.log(match, 'match')
  return (
    <Link 
      to={`/quran/${match.surah.number}?ayah=${match.numberInSurah}`}
      className="block group"
    >
      <div className="p-4 bg-card border rounded-lg transition-all duration-300 hover:border-primary hover:shadow-md">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-semibold text-primary">{match.surah.englishName}</h4>
          <p className="text-sm text-muted-foreground">Ayah {match.numberInSurah}</p>
        </div>
        <h3 className='flex justify-end mb-3'>{match?.urduText}</h3>
        <blockquote className="border-l-4 pl-4 text-muted-foreground italic">
          <HighlightedText text={match.englishText} highlight={query} />
        </blockquote>
      </div>
    </Link>
  );
};

export default QuranSearchResultCard;
