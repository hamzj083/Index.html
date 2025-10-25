
import React from 'react';
import { ArrowDownTrayIcon, LoadingSpinnerIcon } from './Icons';

interface InputFormProps {
  videoUrl: string;
  setVideoUrl: (url: string) => void;
  handleDownload: () => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ videoUrl, setVideoUrl, handleDownload, isLoading }) => {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleDownload();
  };

  return (
    <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 p-2 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2">
        <input
          type="text"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="Paste YouTube video link here..."
          className="w-full px-4 py-3 bg-transparent text-gray-800 dark:text-gray-200 focus:outline-none rounded-lg"
          required
        />
        <button
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-auto flex justify-center items-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-800 disabled:bg-red-400 dark:disabled:bg-red-800 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isLoading ? (
            <>
              <LoadingSpinnerIcon className="h-5 w-5 animate-spin" />
              <span>Fetching...</span>
            </>
          ) : (
            <>
              <ArrowDownTrayIcon className="h-5 w-5" />
              <span>Download Thumbnails</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
