/**
 * Playlists Context
 * Manages user's playlists across the application
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import playlistService from '../services/playlistService';
import { useAuth } from './AuthContext';

const PlaylistsContext = createContext(null);

export const PlaylistsProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [playlists, setPlaylists] = useState([]);
  const [currentPlaylist, setCurrentPlaylist] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch playlists when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchPlaylists();
    } else {
      setPlaylists([]);
      setCurrentPlaylist(null);
    }
  }, [isAuthenticated]);

  // Fetch all user playlists
  const fetchPlaylists = useCallback(async () => {
    if (!isAuthenticated) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await playlistService.getUserPlaylists();
      if (response.success) {
        setPlaylists(response.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch playlists');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Get playlist by ID
  const getPlaylistById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await playlistService.getPlaylistById(id);
      if (response.success) {
        setCurrentPlaylist(response.data);
        return response.data;
      }
      return null;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch playlist');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create playlist
  const createPlaylist = useCallback(async (playlistData) => {
    if (!isAuthenticated) {
      return { success: false, message: 'Please login to create playlists' };
    }

    setLoading(true);
    setError(null);
    try {
      const response = await playlistService.createPlaylist(playlistData);
      if (response.success) {
        setPlaylists(prev => [response.data, ...prev]);
        return { success: true, data: response.data };
      }
      return { success: false, message: response.message };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create playlist';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Update playlist
  const updatePlaylist = useCallback(async (id, playlistData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await playlistService.updatePlaylist(id, playlistData);
      if (response.success) {
        setPlaylists(prev => 
          prev.map(p => p._id === id ? response.data : p)
        );
        if (currentPlaylist?._id === id) {
          setCurrentPlaylist(response.data);
        }
        return { success: true, data: response.data };
      }
      return { success: false, message: response.message };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update playlist';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  }, [currentPlaylist]);

  // Delete playlist
  const deletePlaylist = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await playlistService.deletePlaylist(id);
      if (response.success) {
        setPlaylists(prev => prev.filter(p => p._id !== id));
        if (currentPlaylist?._id === id) {
          setCurrentPlaylist(null);
        }
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete playlist';
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  }, [currentPlaylist]);

  // Add song to playlist
  const addSongToPlaylist = useCallback(async (playlistId, songId) => {
    try {
      const response = await playlistService.addSongToPlaylist(playlistId, songId);
      if (response.success) {
        setPlaylists(prev => 
          prev.map(p => p._id === playlistId ? response.data : p)
        );
        if (currentPlaylist?._id === playlistId) {
          setCurrentPlaylist(response.data);
        }
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to add song to playlist';
      return { success: false, message };
    }
  }, [currentPlaylist]);

  // Remove song from playlist
  const removeSongFromPlaylist = useCallback(async (playlistId, songId) => {
    try {
      const response = await playlistService.removeSongFromPlaylist(playlistId, songId);
      if (response.success) {
        setPlaylists(prev => 
          prev.map(p => p._id === playlistId ? response.data : p)
        );
        if (currentPlaylist?._id === playlistId) {
          setCurrentPlaylist(response.data);
        }
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to remove song from playlist';
      return { success: false, message };
    }
  }, [currentPlaylist]);

  const value = {
    playlists,
    currentPlaylist,
    loading,
    error,
    fetchPlaylists,
    getPlaylistById,
    createPlaylist,
    updatePlaylist,
    deletePlaylist,
    addSongToPlaylist,
    removeSongFromPlaylist,
    setCurrentPlaylist
  };

  return (
    <PlaylistsContext.Provider value={value}>
      {children}
    </PlaylistsContext.Provider>
  );
};

// Custom hook to use playlists context
export const usePlaylists = () => {
  const context = useContext(PlaylistsContext);
  if (!context) {
    throw new Error('usePlaylists must be used within a PlaylistsProvider');
  }
  return context;
};

export default PlaylistsContext;
