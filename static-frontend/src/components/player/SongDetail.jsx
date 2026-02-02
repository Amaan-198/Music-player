/**
 * SongDetail Component
 * Displays currently playing song info in the footer
 */

import React from "react";
import "../../css/footer/SongDetail.css";

const SongDetail = ({ currentSong }) => {
  const fallback = {
    name: "No song selected",
    artist_name: "Select a song to play",
    cover_image_url:
      "https://via.placeholder.com/60/6b21a8/ffffff?text=♪",
  };

  const data = currentSong || fallback;

  return (
    <div className="songdetail-root">
      <div className="songdetail-image-wrapper">
        <img 
          src={data.cover_image_url || data.image || data.cover || fallback.cover_image_url} 
          alt={data.name} 
          className="songdetail-image"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = fallback.cover_image_url;
          }}
        />
      </div>

      <div className="songdetail-text">
        <h3 className="songdetail-title">{data.name}</h3>
        <p className="songdetail-artist">{data.artist_name}</p>
      </div>
    </div>
  );
};

export default SongDetail;
