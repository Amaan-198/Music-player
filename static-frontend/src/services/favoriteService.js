/**
 * Favorites Service
 * Handles all favorites-related API calls
 */

import api from "./api";

const favoriteService = {
  /**
   * Get user's favorites
   */
  getFavorites: async () => {
    const response = await api.get("/favorites");
    return response.data;
  },

  /**
   * Add song to favorites
   * @param {string} songId - Song ID
   */
  addToFavorites: async (songId) => {
    const response = await api.post("/favorites", { songId });
    return response.data;
  },

  /**
   * Remove song from favorites
   * @param {string} songId - Song ID
   */
  removeFromFavorites: async (songId) => {
    const response = await api.delete(`/favorites/${songId}`);
    return response.data;
  },

  /**
   * Check if song is in favorites
   * @param {string} songId - Song ID
   */
  checkFavorite: async (songId) => {
    const response = await api.get(`/favorites/check/${songId}`);
    return response.data;
  },

  /**
   * Toggle favorite status (add if not exists, remove if exists)
   * @param {string} songId - Song ID
   */
  toggleFavorite: async (songId) => {
    const response = await api.put(`/favorites/toggle/${songId}`);
    return response.data;
  },
};

export default favoriteService;
