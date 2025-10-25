
import React, { useState } from 'react';
import type { Thumbnail } from '../types';
import { ArrowDownTrayIcon, ClipboardIcon, CheckIcon } from './Icons';

interface ThumbnailCardProps {
  thumbnail: Thumbnail;
  index: number;
}

export const ThumbnailCard: React.FC<ThumbnailCardProps> = ({ thumbnail, index }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleDownload = async () => {
    try {
      const response = await fetch(thumbnail.url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      const fileName = `${thumbnail.quality.replace(' ', '_')}.jpg`;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (error) {
      console.error('Download failed:', error);
      // Fallback to opening in new tab
      window.open(thumbnail.url, '_blank');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(thumbnail.url).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  };

  return (
    <div 
      className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl opacity-0 animate-fade-in"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <img
        src={thumbnail.url}
        alt={`${thumbnail.quality} YouTube Thumbnail`}
        className="rounded-lg aspect-video w-full object-cover mb-4"
        loading="lazy"
      />
      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{thumbnail.quality}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{thumbnail.resolution}</p>
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={handleDownload}
          className="w-full flex justify-center items-center gap-2 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-800 transition-colors"
        >
          <ArrowDownTrayIcon className="h-5 w-5" />
          <span>Download</span>
        </button>
        <button
          onClick={handleCopy}
          className="w-full flex justify-center items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600 transition-colors"
        >
          {isCopied ? <CheckIcon className="h-5 w-5 text-green-500" /> : <ClipboardIcon className="h-5 w-5" />}
          <span>{isCopied ? 'Copied!' : 'Copy Link'}</span>
        </button>
      </div>
    </div>
  );
};

// Add keyframes for animation in a style tag or via index.html (or setup)
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
  }
`;
document.head.appendChild(style);
