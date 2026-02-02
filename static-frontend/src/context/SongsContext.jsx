/**
 * Songs Context
 * Manages songs data and search across the application
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import songService from '../services/songService';

const SongsContext = createContext(null);

export const SongsProvider = ({ children }) => {
  const [songs, setSongs] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [popularSongs, setPopularSongs] = useState([]);
  const [recentSongs, setRecentSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalSongs: 0,
    hasMore: false
  });

  // Fetch all songs on mount
  useEffect(() => {
    fetchAllSongs();
    fetchPopularSongs();
  }, []);

  // Fetch all songs
  const fetchAllSongs = useCallback(async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const response = await songService.getAllSongs({ page, limit: 20 });
      if (response.success) {
        setSongs(response.data);
        setPagination(response.pagination);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch songs');
    } finally {
      setLoading(false);
    }
  }, []);

  // Search songs
  const searchSongs = useCallback(async (query) => {
    if (!query || query.trim() === '') {
      setSearchResults([]);
      setSearchQuery('');
      return;
    }

    setLoading(true);
    setError(null);
    setSearchQuery(query);
    try {
      const response = await songService.searchSongs(query);
      if (response.success) {
        setSearchResults(response.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Search failed');
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch popular songs
  const fetchPopularSongs = useCallback(async () => {
    try {
      const response = await songService.getPopularSongs(10);
      if (response.success) {
        setPopularSongs(response.data);
      }
    } catch (err) {
      console.error('Failed to fetch popular songs:', err);
    }
  }, []);

  // Fetch recent songs
  const fetchRecentSongs = useCallback(async () => {
    try {
      const response = await songService.getRecentSongs(10);
      if (response.success) {
        setRecentSongs(response.data);
      }
    } catch (err) {
      console.error('Failed to fetch recent songs:', err);
    }
  }, []);

  // Clear search
  const clearSearch = useCallback(() => {
    setSearchResults([]);
    setSearchQuery('');
  }, []);

  // Get song by ID
  const getSongById = useCallback(async (id) => {
    try {
      const response = await songService.getSongById(id);
      return response.data;
    } catch (err) {
      console.error('Failed to get song:', err);
      return null;
    }
  }, []);

  const value = {
    songs,
    searchResults,
    popularSongs,
    recentSongs,
    loading,
    error,
    searchQuery,
    pagination,
    fetchAllSongs,
    searchSongs,
    fetchPopularSongs,
    fetchRecentSongs,
    clearSearch,
    getSongById
  };

  return (
    <SongsContext.Provider value={value}>
      {children}
    </SongsContext.Provider>
  );
};

// Custom hook to use songs context
export const useSongs = () => {
  const context = useContext(SongsContext);
  if (!context) {
    throw new Error('useSongs must be used within a SongsProvider');
  }
  return context;
};

export default SongsContext;
