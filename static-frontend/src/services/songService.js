/**
 * Song Service
 * Handles all song-related API calls
 */

import api from "./api";

const songService = {
  /**
   * Get all songs with pagination
   * @param {Object} options - { page, limit, sort }
   */
  getAllSongs: async (options = {}) => {
    const { page = 1, limit = 20, sort = "-createdAt" } = options;
    const response = await api.get("/songs", {
      params: { page, limit, sort },
    });
    return response.data;
  },

  /**
   * Get song by ID
   * @param {string} id - Song ID
   */
  getSongById: async (id) => {
    const response = await api.get(`/songs/${id}`);
    return response.data;
  },

  /**
   * Search songs
   * @param {string} query - Search query
   * @param {Object} options - { page, limit }
   */
  searchSongs: async (query, options = {}) => {
    const { page = 1, limit = 20 } = options;
    const response = await api.get("/songs/search", {
      params: { q: query, page, limit },
    });
    return response.data;
  },

  /**
   * Get songs by genre
   * @param {string} genre - Genre name
   * @param {Object} options - { page, limit }
   */
  getSongsByGenre: async (genre, options = {}) => {
    const { page = 1, limit = 20 } = options;
    const response = await api.get(`/songs/genre/${genre}`, {
      params: { page, limit },
    });
    return response.data;
  },

  /**
   * Get popular songs
   * @param {number} limit - Number of songs to return
   */
  getPopularSongs: async (limit = 10) => {
    const response = await api.get("/songs/popular", {
      params: { limit },
    });
    return response.data;
  },

  /**
   * Get recent songs
   * @param {number} limit - Number of songs to return
   */
  getRecentSongs: async (limit = 10) => {
    const response = await api.get("/songs/recent", {
      params: { limit },
    });
    return response.data;
  },
};

export default songService;
