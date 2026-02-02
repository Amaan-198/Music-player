/**
 * SongList Component
 * Displays songs in a table format with play functionality
 */

import React, { useState, useEffect, useRef } from "react";
import { FaPlay, FaPause, FaHeart, FaRegHeart, FaPlus, FaEllipsisV } from "react-icons/fa";
import { usePlayer } from "../../context/PlayerContext";
import { useFavorites } from "../../context/FavoritesContext";
import { usePlaylists } from "../../context/PlaylistsContext";
import { useAuth } from "../../context/AuthContext";
import "../../css/mainArea/SongList.css";

const SongList = ({ songs }) => {
  const { playSong, currentSong, isPlaying, togglePlay } = usePlayer();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { playlists, addSongToPlaylist } = usePlaylists();
  const { isAuthenticated } = useAuth();
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showPlaylistMenu && !e.target.closest('.song-playlist-menu-wrapper')) {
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

  // Handle favorite toggle
  const handleFavorite = async (e, songId) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      alert("Please login to add favorites");
      return;
    }
    await toggleFavorite(songId);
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

  // Format release date
  const formatDate = (dateString) => {
    if (!dateString) return "Unknown";
    const date = new Date(dateString);
    return date.getFullYear();
  };

  if (!songs || songs.length === 0) {
    return (
      <div className="songlist-root">
        <div className="songlist-empty">
          <p className="songlist-empty-text">🎵 No songs found</p>
          <span className="songlist-empty-subtext">
            Try searching with a different keyword
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="songlist-root">
      <div className="songlist-scroll">
        <table className="songlist-table">
          <colgroup>
            <col className="col-index" />
            <col className="col-name" />
            <col className="col-artist" />
            <col className="col-year" />
            <col className="col-duration" />
            <col className="col-actions" />
          </colgroup>

          <thead>
            <tr>
              <th className="songlist-th th-index">#</th>
              <th className="songlist-th">Name</th>
              <th className="songlist-th">Artist</th>
              <th className="songlist-th">Year</th>
              <th className="songlist-th th-duration">Duration</th>
              <th className="songlist-th th-actions"></th>
            </tr>
          </thead>

          <tbody>
            {songs.map((song, index) => {
              const isCurrentSong = currentSong && currentSong._id === song._id;
              const isThisPlaying = isCurrentSong && isPlaying;

              return (
                <tr 
                  key={song._id || song.id || index} 
                  className={`songlist-row ${isCurrentSong ? 'active' : ''}`}
                  onClick={() => handlePlay(song, index)}
                >
                  <td className="songlist-td td-index">
                    <span className="song-number">{index + 1}</span>
                    <button className="song-play-btn" onClick={(e) => {
                      e.stopPropagation();
                      handlePlay(song, index);
                    }}>
                      {isThisPlaying ? (
                        <FaPause size={12} color="#a855f7" />
                      ) : (
                        <FaPlay size={12} color="#a855f7" />
                      )}
                    </button>
                  </td>
                  <td className="songlist-td td-name">
                    <div className="song-name-wrapper">
                      <img 
                        src={song.cover_image_url || song.cover || 'https://via.placeholder.com/40'} 
                        alt={song.name}
                        className="song-cover-thumb"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/40/6b21a8/ffffff?text=♪';
                        }}
                      />
                      <span className={`song-title ${isCurrentSong ? 'playing' : ''}`}>
                        {song.name}
                      </span>
                    </div>
                  </td>
                  <td className="songlist-td">{song.artist_name}</td>
                  <td className="songlist-td">{formatDate(song.release_date || song.releasedate)}</td>
                  <td className="songlist-td td-duration">
                    {song.duration_formatted || song.duration || '0:00'}
                  </td>
                  <td className="songlist-td td-actions">
                    <button 
                      className={`song-favorite-btn ${isFavorite(song._id) ? 'active' : ''}`}
                      onClick={(e) => handleFavorite(e, song._id)}
                      title={isFavorite(song._id) ? "Remove from favorites" : "Add to favorites"}
                    >
                      {isFavorite(song._id) ? (
                        <FaHeart size={16} color="#a855f7" />
                      ) : (
                        <FaRegHeart size={16} color="#9ca3af" />
                      )}
                    </button>
                    {isAuthenticated && (
                      <div className="song-playlist-menu-wrapper">
                        <button 
                          className="song-playlist-btn"
                          onClick={(e) => togglePlaylistMenu(e, song._id)}
                          title="Add to playlist"
                        >
                          <FaPlus size={14} color="#9ca3af" />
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
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SongList;
