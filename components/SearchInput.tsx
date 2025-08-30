"use client";

import React, { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';

const SearchInput = () => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      // TODO
      console.log(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-50">
      <div className="relative text-[0.8rem]">
        <input
          id="search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="border-[var(--light-accent)] dark:border-[var(--dark-accent)] placeholder-[var(--light-accent)] dark:placeholder-[var(--dark-accent)] w-full px-4 pl-7 border-0 focus:outline-none focus:ring-transparent border-b-1"
        />

        <button type="submit" className="absolute left-2 mt-[-3px] cursor-pointer text-[15px]">
          <SearchIcon className="text-[var(--light-accent)] dark:text-[var(--dark-accent)]" fontSize={"inherit"}/>
        </button>
      </div>
    </form>
  );
};

export default SearchInput;
