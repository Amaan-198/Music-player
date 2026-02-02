/**
 * Playlist Component
 * Displays user playlists or default categories
 */

import React, { useState } from "react";
import { FaPlus, FaPlay, FaMusic } from "react-icons/fa";
import { usePlaylists } from "../../context/PlaylistsContext";
import { useAuth } from "../../context/AuthContext";
import "../../css/mainArea/Playlist.css";

const Playlist = ({ onSelectPlaylist }) => {
  const { playlists, createPlaylist, loading } = usePlaylists();
  const { isAuthenticated } = useAuth();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState("");

  // Default playlist categories for non-authenticated users
  const defaultItems = [
    {
      id: 1,
      label: "Workout",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop",
    },
    {
      id: 2,
      label: "Chill",
      img: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop",
    },
    {
      id: 3,
      label: "Happy",
      img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop",
    },
    {
      id: 4,
      label: "Focus",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    },
    {
      id: 5,
      label: "Rock",
      img: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=200&h=200&fit=crop",
    },
  ];

  // Handle create playlist
  const handleCreatePlaylist = async (e) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;

    const result = await createPlaylist({ name: newPlaylistName });
    if (result.success) {
      setNewPlaylistName("");
      setShowCreateModal(false);
    }
  };

  // Handle playlist click
  const handlePlaylistClick = (playlist) => {
    if (isAuthenticated && playlist._id && onSelectPlaylist) {
      onSelectPlaylist(playlist._id);
    }
  };

  const items = isAuthenticated && playlists.length > 0 ? playlists : defaultItems;

  return (
    <div className="playlist-root">
      <div className="playlist-header">
        <h1 className="playlist-title">
          {isAuthenticated ? "Your Playlists" : "Discover Playlists"}
        </h1>
        {isAuthenticated && (
          <button 
            className="playlist-create-btn"
            onClick={() => setShowCreateModal(true)}
            title="Create new playlist"
          >
            <FaPlus size={14} />
            <span>New</span>
          </button>
        )}
      </div>

      <div className="playlist-wrapper">
        {loading ? (
          <div className="playlist-loading">Loading playlists...</div>
        ) : (
          <div className="playlist-grid">
            {items.map((item) => (
              <div 
                className="playlist-card" 
                key={item._id || item.id}
                onClick={() => handlePlaylistClick(item)}
              >
                <div className="playlist-card-inner">
                  {item.cover_image || item.img ? (
                    <img 
                      src={item.cover_image || item.img} 
                      alt={item.name || item.label} 
                      className="playlist-image"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className="playlist-image-placeholder" style={item.cover_image || item.img ? {display: 'none'} : {}}>
                    <FaMusic size={32} color="#9ca3af" />
                  </div>
                  <div className="playlist-card-overlay">
                    <FaPlay size={24} color="#fff" />
                  </div>
                </div>
                <h4 className="playlist-label">{item.name || item.label}</h4>
                {item.songs && (
                  <span className="playlist-song-count">
                    {item.songs.length} songs
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Playlist Modal */}
      {showCreateModal && (
        <div className="playlist-modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="playlist-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Create New Playlist</h3>
            <form onSubmit={handleCreatePlaylist}>
              <input
                type="text"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                placeholder="Playlist name"
                className="playlist-modal-input"
                autoFocus
              />
              <div className="playlist-modal-actions">
                <button 
                  type="button" 
                  className="playlist-modal-cancel"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="playlist-modal-create"
                  disabled={!newPlaylistName.trim()}
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Playlist;
