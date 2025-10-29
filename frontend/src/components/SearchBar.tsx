import React, { useState } from 'react';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ placeholder = 'Search experiences', onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    // Instant search while typing
    onSearch(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="relative max-w-md w-full">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full pl-4 pr-20 py-2 bg-gray-800 rounded-lg text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />
      <button
        type="submit"
        className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-yellow-400 text-black px-3 py-1 rounded-md text-sm font-medium hover:bg-yellow-300 transition-colors"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;