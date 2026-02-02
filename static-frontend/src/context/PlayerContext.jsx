/**
 * Player Context
 * Manages music player state across the application
 */

import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';

const PlayerContext = createContext(null);

export const PlayerProvider = ({ children }) => {
  // Player state
  const [currentSong, setCurrentSong] = useState(null);
  const [playlist, setPlaylist] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(50);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  // Audio element ref
  const audioRef = useRef(new Audio());

  // Initialize audio element
  useEffect(() => {
    const audio = audioRef.current;

    // Set initial volume
    audio.volume = volume / 100;

    // Event listeners
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      if (isLooping) {
        audio.currentTime = 0;
        audio.play();
      } else {
        playNext();
      }
    };

    const handleError = (e) => {
      console.error('Audio playback error:', e);
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [isLooping]);

  // Update volume when it changes
  useEffect(() => {
    audioRef.current.volume = isMuted ? 0 : volume / 100;
  }, [volume, isMuted]);

  // Update playback speed
  useEffect(() => {
    audioRef.current.playbackRate = playbackSpeed;
  }, [playbackSpeed]);

  // Play a song
  const playSong = useCallback((song, songs = [], index = 0) => {
    if (!song || !song.audio_url) {
      console.error('Invalid song or missing audio URL');
      return;
    }

    const audio = audioRef.current;
    
    // Update state
    setCurrentSong(song);
    setPlaylist(songs.length > 0 ? songs : [song]);
    setCurrentIndex(songs.length > 0 ? index : 0);

    // Load and play
    audio.src = song.audio_url;
    audio.load();
    audio.play()
      .then(() => setIsPlaying(true))
      .catch(err => {
        console.error('Playback failed:', err);
        setIsPlaying(false);
      });
  }, []);

  // Toggle play/pause
  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    
    if (!currentSong) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.error('Playback failed:', err));
    }
  }, [currentSong, isPlaying]);

  // Pause
  const pause = useCallback(() => {
    audioRef.current.pause();
    setIsPlaying(false);
  }, []);

  // Play next song
  const playNext = useCallback(() => {
    if (playlist.length === 0) return;

    let nextIndex;
    if (isShuffling) {
      // Random next song
      nextIndex = Math.floor(Math.random() * playlist.length);
    } else {
      nextIndex = (currentIndex + 1) % playlist.length;
    }

    const nextSong = playlist[nextIndex];
    if (nextSong) {
      playSong(nextSong, playlist, nextIndex);
    }
  }, [playlist, currentIndex, isShuffling, playSong]);

  // Play previous song
  const playPrevious = useCallback(() => {
    if (playlist.length === 0) return;

    // If current time > 3 seconds, restart current song
    if (currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }

    const prevIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1;
    const prevSong = playlist[prevIndex];
    if (prevSong) {
      playSong(prevSong, playlist, prevIndex);
    }
  }, [playlist, currentIndex, currentTime, playSong]);

  // Seek to position
  const seekTo = useCallback((time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  }, []);

  // Set volume
  const changeVolume = useCallback((newVolume) => {
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  }, []);

  // Toggle mute
  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  // Toggle loop
  const toggleLoop = useCallback(() => {
    setIsLooping(prev => !prev);
  }, []);

  // Toggle shuffle
  const toggleShuffle = useCallback(() => {
    setIsShuffling(prev => !prev);
  }, []);

  // Change playback speed
  const changePlaybackSpeed = useCallback((speed) => {
    setPlaybackSpeed(speed);
  }, []);

  // Format time (seconds to mm:ss)
  const formatTime = useCallback((seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const value = {
    // State
    currentSong,
    playlist,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isLooping,
    isShuffling,
    playbackSpeed,
    // Actions
    playSong,
    togglePlay,
    pause,
    playNext,
    playPrevious,
    seekTo,
    changeVolume,
    toggleMute,
    toggleLoop,
    toggleShuffle,
    changePlaybackSpeed,
    formatTime,
    // Audio ref for advanced usage
    audioRef
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
};

// Custom hook to use player context
export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};

export default PlayerContext;
