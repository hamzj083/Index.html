
import React, { useState } from 'react';
import { ChevronDownIcon } from './Icons';

const faqData = [
  {
    question: 'How to download a YouTube thumbnail?',
    answer: 'Simply paste the YouTube video link into the input box on our website and click "Download Thumbnails". You will then see options to download the thumbnail in high, medium, and low quality.'
  },
  {
    question: 'Is this tool free to use?',
    answer: 'Yes, our YouTube Thumbnail Downloader is completely free to use. There are no hidden charges or usage limits.'
  },
  {
    question: 'Can I use downloaded thumbnails for my own videos?',
    answer: 'Thumbnails are copyrighted by their respective video creators. You should only use downloaded thumbnails for personal purposes or obtain permission from the copyright owner before using them commercially. Using them for inspiration or reference is generally acceptable.'
  },
  {
    question: 'What is the highest quality thumbnail I can download?',
    answer: 'You can download the thumbnail in its maximum available resolution, which is typically 1280x720 (HD). We provide this as the "High Quality" option.'
  }
];

const FaqItem: React.FC<{ item: typeof faqData[0]; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700">
      <h3>
        <button
          onClick={onClick}
          className="flex justify-between items-center w-full py-5 text-left font-semibold text-lg text-gray-800 dark:text-gray-200"
          aria-expanded={isOpen}
        >
          <span>{item.question}</span>
          <ChevronDownIcon className={`h-6 w-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
          <div className="overflow-hidden">
             <div className="pb-5 pr-4 text-gray-600 dark:text-gray-400">
                {item.answer}
             </div>
          </div>
      </div>
    </div>
  );
};


export const Faq: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    }
  return (
    <section className="mt-20 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqData.map((item, index) => (
          <FaqItem 
            key={index} 
            item={item} 
            isOpen={openIndex === index}
            onClick={() => handleClick(index)}
          />
        ))}
      </div>
    </section>
  );
};
