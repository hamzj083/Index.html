
import React from 'react';
import { ThumbnailCard } from './ThumbnailCard';
import type { Thumbnail } from '../types';

interface ThumbnailGridProps {
  thumbnails: Thumbnail[];
  isLoading: boolean;
}

const SkeletonCard: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 animate-pulse">
    <div className="bg-gray-300 dark:bg-gray-700 rounded-lg aspect-video w-full mb-4"></div>
    <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded-md w-3/4 mb-2"></div>
    <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded-md w-1/2 mb-4"></div>
    <div className="flex flex-col sm:flex-row gap-2">
      <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded-lg w-full"></div>
      <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded-lg w-full"></div>
    </div>
  </div>
);

export const ThumbnailGrid: React.FC<ThumbnailGridProps> = ({ thumbnails, isLoading }) => {
  if (isLoading) {
    return (
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }
  
  if (thumbnails.length === 0) {
    return null;
  }

  return (
    <section className="mt-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">Available Thumbnails</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {thumbnails.map((thumb, index) => (
            <ThumbnailCard 
              key={thumb.url} 
              thumbnail={thumb} 
              index={index}
            />
        ))}
        </div>
    </section>
  );
};
