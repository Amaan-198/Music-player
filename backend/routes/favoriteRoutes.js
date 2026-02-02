/**
 * Favorites Routes
 * Handles all favorites-related endpoints
 */

const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  getFavorites,
  addToFavorites,
  removeFromFavorites,
  checkFavorite,
  toggleFavorite,
} = require("../controllers/favoriteController");

// All favorite routes require authentication
router.use(protect);

// Get favorites / Add to favorites
router.route("/").get(getFavorites).post(addToFavorites);

// Check if song is favorite
router.get("/check/:songId", checkFavorite);

// Toggle favorite status
router.put("/toggle/:songId", toggleFavorite);

// Remove from favorites
router.delete("/:songId", removeFromFavorites);

module.exports = router;
