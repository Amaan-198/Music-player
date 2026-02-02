/**
 * Playlist Routes
 * Handles all playlist-related endpoints
 */

const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  getUserPlaylists,
  getPlaylistById,
  createPlaylist,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
} = require("../controllers/playlistController");

// All playlist routes require authentication
router.use(protect);

// Get all user playlists / Create new playlist
router.route("/").get(getUserPlaylists).post(createPlaylist);

// Get, update, delete single playlist
router
  .route("/:id")
  .get(getPlaylistById)
  .put(updatePlaylist)
  .delete(deletePlaylist);

// Add song to playlist
router.post("/:id/songs", addSongToPlaylist);

// Remove song from playlist
router.delete("/:id/songs/:songId", removeSongFromPlaylist);

module.exports = router;
