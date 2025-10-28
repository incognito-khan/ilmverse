import React from 'react';

export const Skeleton = ({ className }: { className?: string }) => (
  <div className={`animate-pulse rounded-lg bg-card border ${className}`} >
    <div className="p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="h-12 w-12 rounded-full bg-muted" />
          <div>
            <div className="h-5 w-24 rounded-md bg-muted" />
            <div className="h-4 w-32 rounded-md bg-muted mt-2" />
          </div>
        </div>
        <div className="text-right">
          <div className="h-6 w-20 rounded-md bg-muted" />
          <div className="h-4 w-24 rounded-md bg-muted mt-2" />
        </div>
      </div>
    </div>
  </div>
);
