/**
 * Features Component
 * Contains volume, shuffle, loop, and playback speed controls
 */

import React from "react";
import { IoVolumeHighOutline, IoVolumeMuteOutline } from "react-icons/io5";
import { TbArrowsShuffle } from "react-icons/tb";
import { RiLoopRightLine } from "react-icons/ri";
import { usePlayer } from "../../context/PlayerContext";

import "../../css/footer/Feature.css";

const Features = () => {
  const { 
    volume,
    isMuted,
    isShuffling,
    isLooping,
    playbackSpeed,
    changeVolume,
    toggleMute,
    toggleShuffle,
    toggleLoop,
    changePlaybackSpeed
  } = usePlayer();

  // Handle volume change
  const handleVolumeChange = (e) => {
    const newVolume = parseInt(e.target.value);
    changeVolume(newVolume);
  };

  // Handle speed change
  const handleSpeedChange = (e) => {
    const newSpeed = parseFloat(e.target.value);
    changePlaybackSpeed(newSpeed);
  };

  const volumePercent = isMuted ? 0 : volume;

  return (
    <div className="features-root">
      <div className="features-row">
        {/* Mute */}
        <button 
          className={`features-btn ${isMuted ? 'active' : ''}`}
          onClick={toggleMute}
          aria-label={isMuted ? "unmute" : "mute"}
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <IoVolumeMuteOutline color="#ef4444" size={26} />
          ) : (
            <IoVolumeHighOutline color="#a855f7" size={26} />
          )}
        </button>

        {/* Shuffle */}
        <button 
          className={`features-btn ${isShuffling ? 'active' : ''}`}
          onClick={toggleShuffle}
          aria-label="shuffle"
          title={isShuffling ? "Shuffle On" : "Shuffle Off"}
        >
          <TbArrowsShuffle color={isShuffling ? "#a855f7" : "#9ca3af"} size={26} />
        </button>

        {/* Loop */}
        <button 
          className={`features-btn ${isLooping ? 'active' : ''}`}
          onClick={toggleLoop}
          aria-label="loop"
          title={isLooping ? "Loop On" : "Loop Off"}
        >
          <RiLoopRightLine color={isLooping ? "#a855f7" : "#9ca3af"} size={26} />
        </button>

        {/* Playback Speed */}
        <label className="features-speed-label">
          <select
            className="features-speed-select"
            value={playbackSpeed}
            onChange={handleSpeedChange}
            title="Playback Speed"
          >
            <option value={0.5}>0.5x</option>
            <option value={0.75}>0.75x</option>
            <option value={1}>1x</option>
            <option value={1.25}>1.25x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
          </select>
        </label>
      </div>

      {/* Volume */}
      <div className="features-volume-wrapper">
        <input
          type="range"
          min={0}
          max={100}
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          className="features-volume-range"
          title={`Volume: ${volumePercent}%`}
          style={{
            background: `linear-gradient(to right, #a855f7 ${volumePercent}%, #374151 ${volumePercent}%)`
          }}
        />
      </div>
    </div>
  );
};

export default Features;
