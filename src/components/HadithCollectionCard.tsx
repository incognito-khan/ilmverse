import React from 'react';
import { Link } from 'react-router-dom';
import { HadithCollection } from '../types';
import { BookCopy } from 'lucide-react';

interface HadithCollectionCardProps {
  collection: HadithCollection;
}

const HadithCollectionCard: React.FC<HadithCollectionCardProps> = ({ collection }) => {
  return (
    <Link 
      to={`/hadith/${collection.bookSlug}`} 
      state={{ 
        title: collection.bookName, 
        writer: collection.writerName,
        totalHadiths: collection.hadiths_count
      }}
      className="block group"
    >
      <div className="p-6 bg-card border rounded-lg transition-all duration-300 hover:border-primary hover:shadow-lg hover:-translate-y-1 flex flex-col h-full">
        <div className="flex items-start space-x-4">
            <div className="p-3 bg-primary/10 rounded-full">
                <BookCopy className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
                <h3 className="text-lg font-semibold text-card-foreground">{collection.bookName}</h3>
                <p className="text-sm text-muted-foreground">{collection.writerName}</p>
            </div>
        </div>
        <div className="mt-4 flex-grow flex items-end justify-between">
            <span className="text-xs text-muted-foreground">{collection.hadiths_count.toLocaleString()} Hadiths</span>
            <p className="text-xl font-bold font-serif text-primary capitalize">{collection.bookSlug}</p>
        </div>
      </div>
    </Link>
  );
};

export default HadithCollectionCard;
