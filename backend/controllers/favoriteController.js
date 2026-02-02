/**
 * Favorites Controller
 * Handles user's favorite songs
 */

const Favorite = require("../models/Favorite");

/**
 * @desc    Get user's favorites
 * @route   GET /api/favorites
 * @access  Private
 */
const getFavorites = async (req, res) => {
  try {
    let favorites = await Favorite.findOne({ user: req.user._id }).populate(
      "songs",
    );

    // Create favorites document if it doesn't exist
    if (!favorites) {
      favorites = await Favorite.create({
        user: req.user._id,
        songs: [],
      });
    }

    res.json({
      success: true,
      count: favorites.songs.length,
      data: favorites.songs,
    });
  } catch (error) {
    console.error("Get favorites error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching favorites",
    });
  }
};

/**
 * @desc    Add song to favorites
 * @route   POST /api/favorites
 * @access  Private
 */
const addToFavorites = async (req, res) => {
  try {
    const { songId } = req.body;

    if (!songId) {
      return res.status(400).json({
        success: false,
        message: "Song ID is required",
      });
    }

    let favorites = await Favorite.findOne({ user: req.user._id });

    // Create favorites document if it doesn't exist
    if (!favorites) {
      favorites = await Favorite.create({
        user: req.user._id,
        songs: [],
      });
    }

    // Check if song already in favorites
    if (favorites.songs.includes(songId)) {
      return res.status(400).json({
        success: false,
        message: "Song already in favorites",
      });
    }

    favorites.songs.push(songId);
    await favorites.save();

    // Populate and return
    const updatedFavorites = await Favorite.findOne({
      user: req.user._id,
    }).populate("songs");

    res.json({
      success: true,
      message: "Song added to favorites",
      data: updatedFavorites.songs,
    });
  } catch (error) {
    console.error("Add to favorites error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while adding to favorites",
    });
  }
};

/**
 * @desc    Remove song from favorites
 * @route   DELETE /api/favorites/:songId
 * @access  Private
 */
const removeFromFavorites = async (req, res) => {
  try {
    const { songId } = req.params;

    const favorites = await Favorite.findOne({ user: req.user._id });

    if (!favorites) {
      return res.status(404).json({
        success: false,
        message: "Favorites not found",
      });
    }

    // Remove song from array
    favorites.songs = favorites.songs.filter(
      (song) => song.toString() !== songId,
    );
    await favorites.save();

    // Populate and return
    const updatedFavorites = await Favorite.findOne({
      user: req.user._id,
    }).populate("songs");

    res.json({
      success: true,
      message: "Song removed from favorites",
      data: updatedFavorites.songs,
    });
  } catch (error) {
    console.error("Remove from favorites error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while removing from favorites",
    });
  }
};

/**
 * @desc    Check if song is in favorites
 * @route   GET /api/favorites/check/:songId
 * @access  Private
 */
const checkFavorite = async (req, res) => {
  try {
    const { songId } = req.params;

    const favorites = await Favorite.findOne({ user: req.user._id });

    const isFavorite = favorites && favorites.songs.includes(songId);

    res.json({
      success: true,
      isFavorite,
    });
  } catch (error) {
    console.error("Check favorite error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while checking favorite",
    });
  }
};

/**
 * @desc    Toggle favorite (add if not exists, remove if exists)
 * @route   PUT /api/favorites/toggle/:songId
 * @access  Private
 */
const toggleFavorite = async (req, res) => {
  try {
    const { songId } = req.params;

    let favorites = await Favorite.findOne({ user: req.user._id });

    // Create favorites document if it doesn't exist
    if (!favorites) {
      favorites = await Favorite.create({
        user: req.user._id,
        songs: [],
      });
    }

    const songIndex = favorites.songs.findIndex(
      (song) => song.toString() === songId,
    );

    let action;
    if (songIndex > -1) {
      // Remove from favorites
      favorites.songs.splice(songIndex, 1);
      action = "removed";
    } else {
      // Add to favorites
      favorites.songs.push(songId);
      action = "added";
    }

    await favorites.save();

    // Populate and return
    const updatedFavorites = await Favorite.findOne({
      user: req.user._id,
    }).populate("songs");

    res.json({
      success: true,
      message: `Song ${action} ${action === "added" ? "to" : "from"} favorites`,
      action,
      isFavorite: action === "added",
      data: updatedFavorites.songs,
    });
  } catch (error) {
    console.error("Toggle favorite error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while toggling favorite",
    });
  }
};

module.exports = {
  getFavorites,
  addToFavorites,
  removeFromFavorites,
  checkFavorite,
  toggleFavorite,
};
