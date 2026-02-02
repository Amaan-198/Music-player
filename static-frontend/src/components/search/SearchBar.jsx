/**
 * SearchBar Component
 * Handles song search functionality
 */

import React, { useState, useCallback } from "react";
import { AiOutlineSearch, AiOutlineClose } from "react-icons/ai";
import { useSongs } from "../../context/SongsContext";
import "../../css/search/SearchBar.css";

const SearchBar = () => {
  const { searchSongs, clearSearch, searchQuery, loading } = useSongs();
  const [inputValue, setInputValue] = useState(searchQuery || "");

  // Debounced search
  const handleSearch = useCallback((value) => {
    if (value.trim()) {
      searchSongs(value);
    } else {
      clearSearch();
    }
  }, [searchSongs, clearSearch]);

  // Handle input change
  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    // Debounce: search after 300ms
    const timeoutId = setTimeout(() => {
      handleSearch(value);
    }, 300);

    return () => clearTimeout(timeoutId);
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(inputValue);
  };

  // Clear search
  const handleClear = () => {
    setInputValue("");
    clearSearch();
  };

  return (
    <div className="searchbar-container">
      <form className="searchbar-form" onSubmit={handleSubmit}>
        <div className="searchbar-input-wrapper">
          <AiOutlineSearch className="searchbar-icon" size={20} />
          <input
            type="text"
            value={inputValue}
            onChange={handleChange}
            placeholder="Search songs, artists, albums..."
            className="searchbar-input"
            disabled={loading}
          />
          {inputValue && (
            <button 
              type="button" 
              className="searchbar-clear" 
              onClick={handleClear}
            >
              <AiOutlineClose size={16} />
            </button>
          )}
        </div>
      </form>
      {searchQuery && (
        <p className="searchbar-results-text">
          Showing results for "{searchQuery}"
        </p>
      )}
    </div>
  );
};

export default SearchBar;
