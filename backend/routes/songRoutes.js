/**
 * Song Routes
 * Handles all song-related endpoints
 */

const express = require("express");
const router = express.Router();
const {
  getAllSongs,
  getSongById,
  searchSongs,
  getSongsByGenre,
  getPopularSongs,
  getRecentSongs,
} = require("../controllers/songController");

// Public routes - no authentication required

// Search songs (must be before /:id to avoid conflicts)
router.get("/search", searchSongs);

// Get popular songs
router.get("/popular", getPopularSongs);

// Get recent songs
router.get("/recent", getRecentSongs);

// Get songs by genre
router.get("/genre/:genre", getSongsByGenre);

// Get all songs
router.get("/", getAllSongs);

// Get single song by ID
router.get("/:id", getSongById);

module.exports = router;
