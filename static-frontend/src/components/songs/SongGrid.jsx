/**
 * SongGrid Component
 * Displays songs in a grid layout (used for favorites)
 */

import React, { useState, useEffect } from "react";
import { FaPlay, FaPause, FaHeart, FaTrash, FaPlus } from "react-icons/fa";
import { usePlayer } from "../../context/PlayerContext";
import { useFavorites } from "../../context/FavoritesContext";
import { usePlaylists } from "../../context/PlaylistsContext";
import { useAuth } from "../../context/AuthContext";
import "../../css/songs/SongGrid.css";

const SongGrid = ({ songs, showRemove = false }) => {
  const { playSong, currentSong, isPlaying, togglePlay } = usePlayer();
  const { removeFromFavorites } = useFavorites();
  const { playlists, addSongToPlaylist } = usePlaylists();
  const { isAuthenticated } = useAuth();
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showPlaylistMenu && !e.target.closest('.songgrid-playlist-menu-wrapper')) {
        setShowPlaylistMenu(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showPlaylistMenu]);

  // Handle play button click
  const handlePlay = (song, index) => {
    if (currentSong && currentSong._id === song._id) {
      togglePlay();
    } else {
      playSong(song, songs, index);
    }
  };

  // Handle remove from favorites
  const handleRemove = async (e, songId) => {
    e.stopPropagation();
    await removeFromFavorites(songId);
  };

  // Handle add to playlist
  const handleAddToPlaylist = async (e, playlistId, songId) => {
    e.stopPropagation();
    const result = await addSongToPlaylist(playlistId, songId);
    if (result.success) {
      alert("Song added to playlist!");
    } else {
      alert(result.message || "Failed to add song to playlist");
    }
    setShowPlaylistMenu(null);
  };

  // Toggle playlist menu
  const togglePlaylistMenu = (e, songId) => {
    e.stopPropagation();
    setShowPlaylistMenu(showPlaylistMenu === songId ? null : songId);
  };

  if (!songs || songs.length === 0) {
    return (
      <div className="songgrid-empty">
        <FaHeart size={48} color="#374151" />
        <p>No favorites yet</p>
        <span>Start adding songs to your favorites!</span>
      </div>
    );
  }

  return (
    <div className="songgrid-root">
      <div className="songgrid-container">
        {songs.map((song, index) => {
          const isCurrentSong = currentSong && currentSong._id === song._id;
          const isThisPlaying = isCurrentSong && isPlaying;

          return (
            <div 
              key={song._id || song.id || index} 
              className={`songgrid-card ${isCurrentSong ? 'active' : ''}`}
              onClick={() => handlePlay(song, index)}
            >
              {/* Album Cover */}
              <div className="songgrid-cover-wrapper">
                <img
                  src={song.cover_image_url || song.cover || 'https://via.placeholder.com/200'}
                  alt={song.name}
                  className="songgrid-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/200/6b21a8/ffffff?text=♪';
                  }}
                />
                <div className="songgrid-overlay">
                  <button 
                    className="songgrid-play-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlay(song, index);
                    }}
                  >
                    {isThisPlaying ? (
                      <FaPause size={24} color="#fff" />
                    ) : (
                      <FaPlay size={24} color="#fff" />
                    )}
                  </button>
                </div>
              </div>

              {/* Song Info */}
              <div className="songgrid-info">
                <h4 className={`songgrid-title ${isCurrentSong ? 'playing' : ''}`}>
                  {song.name || song.title}
                </h4>
                <p className="songgrid-artist">{song.artist_name}</p>
              </div>

              {/* Actions */}
              <div className="songgrid-actions">
                {showRemove && (
                  <button 
                    className="songgrid-remove-btn"
                    onClick={(e) => handleRemove(e, song._id)}
                    title="Remove from favorites"
                  >
                    <FaTrash size={14} />
                  </button>
                )}
                {isAuthenticated && (
                  <div className="songgrid-playlist-menu-wrapper">
                    <button 
                      className="songgrid-playlist-btn"
                      onClick={(e) => togglePlaylistMenu(e, song._id)}
                      title="Add to playlist"
                    >
                      <FaPlus size={14} />
                    </button>
                    {showPlaylistMenu === song._id && (
                      <div className="playlist-dropdown">
                        <div className="playlist-dropdown-header">Add to Playlist</div>
                        {playlists.length === 0 ? (
                          <div className="playlist-dropdown-empty">No playlists yet</div>
                        ) : (
                          playlists.map((playlist) => (
                            <button
                              key={playlist._id}
                              className="playlist-dropdown-item"
                              onClick={(e) => handleAddToPlaylist(e, playlist._id, song._id)}
                            >
                              {playlist.name}
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SongGrid;
