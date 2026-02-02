/**
 * Footer Component
 * Contains the music player controls
 */

import React from "react";
import { usePlayer } from "../../context/PlayerContext";

import SongDetail from "../player/SongDetail";
import ControlArea from "../player/ControlArea";
import Features from "../player/Features";

import "../../css/footer/Footer.css";

const Footer = () => {
  const { currentSong } = usePlayer();

  return (
    <footer className="footer-root footer-glow">
      <SongDetail currentSong={currentSong} />
      <ControlArea />
      <Features />
    </footer>
  );
};

export default Footer;
