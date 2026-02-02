/**
 * ControlArea Component
 * Contains play/pause, next/previous, and progress controls
 */

import React from "react";
import { GiPauseButton } from "react-icons/gi";
import { FaCirclePlay } from "react-icons/fa6";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import {
  TbPlayerTrackNextFilled,
  TbPlayerTrackPrevFilled,
} from "react-icons/tb";
import { usePlayer } from "../../context/PlayerContext";
import { useFavorites } from "../../context/FavoritesContext";
import { useAuth } from "../../context/AuthContext";
import "../../css/footer/ControlArea.css";

const ControlArea = () => {
  const { 
    currentSong,
    isPlaying, 
    currentTime, 
    duration,
    togglePlay,
    playNext,
    playPrevious,
    seekTo,
    formatTime
  } = usePlayer();

  const { toggleFavorite, isFavorite } = useFavorites();
  const { isAuthenticated } = useAuth();

  // Handle seek
  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    seekTo(newTime);
  };

  // Handle favorite
  const handleFavorite = async () => {
    if (!currentSong) return;
    if (!isAuthenticated) {
      alert("Please login to add favorites");
      return;
    }
    await toggleFavorite(currentSong._id);
  };

  const isCurrentFavorite = currentSong && isFavorite(currentSong._id);
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="control-root">
      {/* Control Buttons */}
      <div className="control-buttons">
        <button
          type="button"
          aria-label="previous"
          className="control-icon-btn"
          onClick={playPrevious}
          disabled={!currentSong}
        >
          <TbPlayerTrackPrevFilled color="#a855f7" size={24} />
        </button>
        
        <button 
          type="button" 
          aria-label="play" 
          className="control-play-btn"
          onClick={togglePlay}
          disabled={!currentSong}
        >
          {isPlaying ? (
            <GiPauseButton color="#a855f7" size={42} />
          ) : (
            <FaCirclePlay color="#a855f7" size={42} />
          )}
        </button>

        <button 
          type="button" 
          aria-label="next" 
          className="control-icon-btn"
          onClick={playNext}
          disabled={!currentSong}
        >
          <TbPlayerTrackNextFilled color="#a855f7" size={24} />
        </button>
        
        <button 
          type="button" 
          aria-label="like" 
          className={`control-icon-btn ${isCurrentFavorite ? 'active' : ''}`}
          onClick={handleFavorite}
          disabled={!currentSong}
        >
          {isCurrentFavorite ? (
            <FaHeart color="#a855f7" size={22} />
          ) : (
            <FaRegHeart color="#a855f7" size={22} />
          )}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="control-progress-wrapper">
        <input
          type="range"
          min={0}
          max={duration || 100}
          value={currentTime}
          onChange={handleSeek}
          className="control-progress"
          disabled={!currentSong}
          style={{
            background: `linear-gradient(to right, #a855f7 ${progressPercent}%, #374151 ${progressPercent}%)`
          }}
        />
        <div className="control-times">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
};

export default ControlArea;
