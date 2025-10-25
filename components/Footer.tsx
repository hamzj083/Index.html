
import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-800 mt-20 border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 py-6 text-center text-gray-500 dark:text-gray-400">
        <div className="flex justify-center gap-4 mb-4">
          <a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-red-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-red-600 transition-colors">About</a>
        </div>
        <p>&copy; {currentYear} YouTube Thumbnail Downloader. All rights reserved.</p>
      </div>
    </footer>
  );
};
