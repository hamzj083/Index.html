
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ThumbnailGrid } from './components/ThumbnailGrid';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import type { Thumbnail } from './types';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnails, setThumbnails] = useState<Thumbnail[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const extractVideoId = (url: string): string | null => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleDownload = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setThumbnails([]);

    const videoId = extractVideoId(videoUrl);

    if (videoId) {
      setTimeout(() => { // Simulate a small delay for better UX
        const generatedThumbnails: Thumbnail[] = [
          { quality: 'High Quality', resolution: '1280x720', url: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg` },
          { quality: 'Medium Quality', resolution: '640x480', url: `https://i.ytimg.com/vi/${videoId}/sddefault.jpg` },
          { quality: 'Low Quality', resolution: '480x360', url: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` },
        ];
        setThumbnails(generatedThumbnails);
        setIsLoading(false);
      }, 500);
    } else {
      setError('Invalid YouTube URL. Please check the link and try again.');
      setIsLoading(false);
    }
  }, [videoUrl]);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="container mx-auto px-4 py-8 md:py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Free YouTube Thumbnail Downloader
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Download HD, SD, and HQ thumbnails from any YouTube video instantly.
          </p>
        </div>
        
        <InputForm 
          videoUrl={videoUrl}
          setVideoUrl={setVideoUrl}
          handleDownload={handleDownload}
          isLoading={isLoading}
        />
        
        {error && (
          <div className="text-center mt-6 p-3 bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 rounded-lg max-w-xl mx-auto">
            {error}
          </div>
        )}

        <ThumbnailGrid thumbnails={thumbnails} isLoading={isLoading} />
        
        <Faq />
      </main>
      <Footer />
    </div>
  );
};

export default App;
