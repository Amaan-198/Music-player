/**
 * PlaylistDetail Component
 * Displays and plays songs from a specific playlist
 */

import React, { useEffect, useState } from "react";
import { FaPlay, FaPause, FaTrash, FaArrowLeft, FaMusic } from "react-icons/fa";
import { usePlayer } from "../../context/PlayerContext";
import { usePlaylists } from "../../context/PlaylistsContext";
import "../../css/mainArea/PlaylistDetail.css";

const PlaylistDetail = ({ playlistId, onBack }) => {
  const { playSong, currentSong, isPlaying, togglePlay } = usePlayer();
  const { getPlaylistById, removeSongFromPlaylist, currentPlaylist } = usePlaylists();
  const [loading, setLoading] = useState(true);
  const [playlist, setPlaylist] = useState(null);

  useEffect(() => {
    loadPlaylist();
  }, [playlistId]);

  useEffect(() => {
    if (currentPlaylist && currentPlaylist._id === playlistId) {
      setPlaylist(currentPlaylist);
    }
  }, [currentPlaylist, playlistId]);

  const loadPlaylist = async () => {
    setLoading(true);
    const data = await getPlaylistById(playlistId);
    if (data) {
      setPlaylist(data);
    }
    setLoading(false);
  };

  const handlePlaySong = (song, index) => {
    if (currentSong && currentSong._id === song._id) {
      togglePlay();
    } else {
      playSong(song, playlist.songs, index);
    }
  };

  const handlePlayAll = () => {
    if (playlist && playlist.songs && playlist.songs.length > 0) {
      playSong(playlist.songs[0], playlist.songs, 0);
    }
  };

  const handleRemoveSong = async (e, songId) => {
    e.stopPropagation();
    if (confirm("Remove this song from the playlist?")) {
      await removeSongFromPlaylist(playlistId, songId);
    }
  };

  if (loading) {
    return (
      <div className="playlistdetail-root">
        <div className="playlistdetail-loading">Loading playlist...</div>
      </div>
    );
  }

  if (!playlist) {
    return (
      <div className="playlistdetail-root">
        <div className="playlistdetail-error">Playlist not found</div>
      </div>
    );
  }

  return (
    <div className="playlistdetail-root">
      {/* Header */}
      <div className="playlistdetail-header">
        <button className="playlistdetail-back-btn" onClick={onBack}>
          <FaArrowLeft size={16} />
          <span>Back to Playlists</span>
        </button>
        
        <div className="playlistdetail-info">
          <div className="playlistdetail-cover">
            {playlist.cover_image ? (
              <img src={playlist.cover_image} alt={playlist.name} />
            ) : (
              <div className="playlistdetail-cover-placeholder">
                <FaMusic size={48} color="#9ca3af" />
              </div>
            )}
          </div>
          
          <div className="playlistdetail-meta">
            <h1 className="playlistdetail-title">{playlist.name}</h1>
            {playlist.description && (
              <p className="playlistdetail-description">{playlist.description}</p>
            )}
            <div className="playlistdetail-stats">
              <span>{playlist.songs?.length || 0} songs</span>
              {playlist.isPublic && <span className="playlistdetail-public-badge">Public</span>}
            </div>
          </div>
        </div>

        {playlist.songs && playlist.songs.length > 0 && (
          <button className="playlistdetail-play-btn" onClick={handlePlayAll}>
            <FaPlay size={16} />
            <span>Play All</span>
          </button>
        )}
      </div>

      {/* Songs */}
      <div className="playlistdetail-songs">
        {!playlist.songs || playlist.songs.length === 0 ? (
          <div className="playlistdetail-empty">
            <FaMusic size={48} color="#6b7280" />
            <p>No songs in this playlist</p>
            <span>Add songs to get started!</span>
          </div>
        ) : (
          <table className="playlistdetail-table">
            <thead>
              <tr>
                <th className="th-index">#</th>
                <th>Song</th>
                <th>Artist</th>
                <th className="th-duration">Duration</th>
                <th className="th-actions"></th>
              </tr>
            </thead>
            <tbody>
              {playlist.songs.map((song, index) => {
                const isCurrentSong = currentSong && currentSong._id === song._id;
                const isThisPlaying = isCurrentSong && isPlaying;

                return (
                  <tr
                    key={song._id || index}
                    className={`playlistdetail-row ${isCurrentSong ? 'active' : ''}`}
                    onClick={() => handlePlaySong(song, index)}
                  >
                    <td className="td-index">
                      <span className="song-number">{index + 1}</span>
                      <button className="song-play-btn">
                        {isThisPlaying ? (
                          <FaPause size={12} color="#a855f7" />
                        ) : (
                          <FaPlay size={12} color="#a855f7" />
                        )}
                      </button>
                    </td>
                    <td className="td-name">
                      <div className="song-info">
                        <img
                          src={song.cover_image_url || 'https://via.placeholder.com/40'}
                          alt={song.name}
                          className="song-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://via.placeholder.com/40/6b21a8/ffffff?text=♪';
                          }}
                        />
                        <span className={`song-name ${isCurrentSong ? 'playing' : ''}`}>
                          {song.name}
                        </span>
                      </div>
                    </td>
                    <td>{song.artist_name}</td>
                    <td className="td-duration">{song.duration_formatted || '0:00'}</td>
                    <td className="td-actions">
                      <button
                        className="song-remove-btn"
                        onClick={(e) => handleRemoveSong(e, song._id)}
                        title="Remove from playlist"
                      >
                        <FaTrash size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default PlaylistDetail;
