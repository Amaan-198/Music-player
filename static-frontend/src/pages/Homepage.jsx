import React, { useState } from "react";

import Footer from "../components/layout/Footer";
import SideMenu from "../components/layout/SideMenu";
import MainArea from "../components/layout/MainArea";
import { useSongs } from "../context/SongsContext";

import "../css/pages/HomePage.css";

const Homepage = () => {
  const [view, setView] = useState("home");
  const { songs, searchResults, searchQuery, loading } = useSongs();

  // Determine which songs to display based on current view
  const displaySongs = view === "search" && searchQuery ? searchResults : songs;

  return (
    <div className="homepage-root">
      <div className="homepage-main-wrapper">
        {/* Sidebar */}
        <div className="homepage-sidebar">
          <SideMenu setView={setView} view={view} />
        </div>
        {/* Main Content */}
        <div className="homepage-content">
          <MainArea view={view} songs={displaySongs} loading={loading} />
        </div>
      </div>
      {/* Footer Player */}
      <Footer />
    </div>
  );
};

export default Homepage;
