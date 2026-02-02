/**
 * Favorites Context
 * Manages user's favorite songs across the application
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import favoriteService from '../services/favoriteService';
import { useAuth } from './AuthContext';

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch favorites when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchFavorites();
    } else {
      setFavorites([]);
      setFavoriteIds(new Set());
    }
  }, [isAuthenticated]);

  // Fetch all favorites
  const fetchFavorites = useCallback(async () => {
    if (!isAuthenticated) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await favoriteService.getFavorites();
      if (response.success) {
        setFavorites(response.data);
        setFavoriteIds(new Set(response.data.map(song => song._id)));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch favorites');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Toggle favorite
  const toggleFavorite = useCallback(async (songId) => {
    if (!isAuthenticated) {
      return { success: false, message: 'Please login to add favorites' };
    }

    try {
      const response = await favoriteService.toggleFavorite(songId);
      if (response.success) {
        setFavorites(response.data);
        setFavoriteIds(new Set(response.data.map(song => song._id)));
        return { success: true, action: response.action };
      }
      return { success: false, message: response.message };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update favorites';
      setError(message);
      return { success: false, message };
    }
  }, [isAuthenticated]);

  // Check if song is favorite
  const isFavorite = useCallback((songId) => {
    return favoriteIds.has(songId);
  }, [favoriteIds]);

  // Add to favorites
  const addToFavorites = useCallback(async (songId) => {
    if (!isAuthenticated) {
      return { success: false, message: 'Please login to add favorites' };
    }

    try {
      const response = await favoriteService.addToFavorites(songId);
      if (response.success) {
        setFavorites(response.data);
        setFavoriteIds(new Set(response.data.map(song => song._id)));
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to add to favorites';
      return { success: false, message };
    }
  }, [isAuthenticated]);

  // Remove from favorites
  const removeFromFavorites = useCallback(async (songId) => {
    if (!isAuthenticated) {
      return { success: false, message: 'Please login first' };
    }

    try {
      const response = await favoriteService.removeFromFavorites(songId);
      if (response.success) {
        setFavorites(response.data);
        setFavoriteIds(new Set(response.data.map(song => song._id)));
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to remove from favorites';
      return { success: false, message };
    }
  }, [isAuthenticated]);

  const value = {
    favorites,
    favoriteIds,
    loading,
    error,
    fetchFavorites,
    toggleFavorite,
    isFavorite,
    addToFavorites,
    removeFromFavorites
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

// Custom hook to use favorites context
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export default FavoritesContext;
