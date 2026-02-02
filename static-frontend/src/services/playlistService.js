/**
 * Playlist Service
 * Handles all playlist-related API calls
 */

import api from "./api";

const playlistService = {
  /**
   * Get all playlists for current user
   */
  getUserPlaylists: async () => {
    const response = await api.get("/playlists");
    return response.data;
  },

  /**
   * Get playlist by ID
   * @param {string} id - Playlist ID
   */
  getPlaylistById: async (id) => {
    const response = await api.get(`/playlists/${id}`);
    return response.data;
  },

  /**
   * Create new playlist
   * @param {Object} playlistData - { name, description, cover_image, isPublic }
   */
  createPlaylist: async (playlistData) => {
    const response = await api.post("/playlists", playlistData);
    return response.data;
  },

  /**
   * Update playlist
   * @param {string} id - Playlist ID
   * @param {Object} playlistData - { name, description, cover_image, isPublic }
   */
  updatePlaylist: async (id, playlistData) => {
    const response = await api.put(`/playlists/${id}`, playlistData);
    return response.data;
  },

  /**
   * Delete playlist
   * @param {string} id - Playlist ID
   */
  deletePlaylist: async (id) => {
    const response = await api.delete(`/playlists/${id}`);
    return response.data;
  },

  /**
   * Add song to playlist
   * @param {string} playlistId - Playlist ID
   * @param {string} songId - Song ID
   */
  addSongToPlaylist: async (playlistId, songId) => {
    const response = await api.post(`/playlists/${playlistId}/songs`, {
      songId,
    });
    return response.data;
  },

  /**
   * Remove song from playlist
   * @param {string} playlistId - Playlist ID
   * @param {string} songId - Song ID
   */
  removeSongFromPlaylist: async (playlistId, songId) => {
    const response = await api.delete(
      `/playlists/${playlistId}/songs/${songId}`,
    );
    return response.data;
  },
};

export default playlistService;
