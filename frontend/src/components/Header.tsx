import React from 'react';
import SearchBar from './SearchBar';

interface HeaderProps {
  currentPage?: string;
  onBack?: () => void;
  onSearch?: (query: string) => void;   // NEW
}

const Header: React.FC<HeaderProps> = ({ currentPage, onBack, onSearch }) => {
  return (
    <header className="bg-black text-white px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-gray-800">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
          <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
        </div>
        <span className="text-lg sm:text-xl font-bold">Highway Delite</span>
      </div>

      {onSearch && <SearchBar onSearch={onSearch} />}

      {currentPage && onBack && (
        <button
          onClick={onBack}
          className="text-gray-400 hover:text-white text-sm flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {currentPage}
        </button>
      )}
    </header>
  );
};

export default Header;