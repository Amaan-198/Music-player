import React, { useState } from "react";

import Auth from "../auth/Auth";
import Playlist from "../player/Playlist";
import PlaylistDetail from "../player/PlaylistDetail";
import SearchBar from "../search/SearchBar";
import SongList from "../player/SongList";
import SongGrid from "../songs/SongGrid";
import { useFavorites } from "../../context/FavoritesContext";
import { useAuth } from "../../context/AuthContext";

import "../../css/mainArea/MainArea.css";

const MainArea = ({ view, songs, loading }) => {
  const { favorites } = useFavorites();
  const { isAuthenticated } = useAuth();
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);

  const handleSelectPlaylist = (playlistId) => {
    setSelectedPlaylistId(playlistId);
  };

  const handleBackToPlaylists = () => {
    setSelectedPlaylistId(null);
  };

  return (
    <div className="mainarea-root">
      <div className="mainarea-top">
        <Auth />
        {view === "home" && !selectedPlaylistId && <Playlist onSelectPlaylist={handleSelectPlaylist} />}
        {view === "search" && <SearchBar />}
        {view === "favourite" && (
          <h1 className="mainarea-title">❤️ Your Favorites</h1>
        )}
      </div>

      <div className="mainarea-scroll">
        {loading && (
          <div className="mainarea-loading">
            <div className="loading-spinner"></div>
            <p>Loading songs...</p>
          </div>
        )}

        {!loading && view === "home" && selectedPlaylistId && (
          <PlaylistDetail playlistId={selectedPlaylistId} onBack={handleBackToPlaylists} />
        )}

        {!loading && (view === "home" || view === "search") && !selectedPlaylistId && (
          <SongList songs={songs} />
        )}

        {!loading && view === "favourite" && (
          isAuthenticated ? (
            <SongGrid songs={favorites} showRemove={true} />
          ) : (
            <div className="mainarea-login-prompt">
              <p>🔒 Please login to view your favorites</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default MainArea;
