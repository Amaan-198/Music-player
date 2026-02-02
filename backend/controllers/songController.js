/**
 * Song Controller
 * Handles all song-related operations
 */

const Song = require("../models/Song");

/**
 * @desc    Get all songs
 * @route   GET /api/songs
 * @access  Public
 */
const getAllSongs = async (req, res) => {
  try {
    const { page = 1, limit = 20, sort = "-createdAt" } = req.query;

    const songs = await Song.find()
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Song.countDocuments();

    res.json({
      success: true,
      data: songs,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalSongs: total,
        hasMore: page * limit < total,
      },
    });
  } catch (error) {
    console.error("Get all songs error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching songs",
    });
  }
};

/**
 * @desc    Get song by ID
 * @route   GET /api/songs/:id
 * @access  Public
 */
const getSongById = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);

    if (!song) {
      return res.status(404).json({
        success: false,
        message: "Song not found",
      });
    }

    // Increment play count
    song.plays += 1;
    await song.save();

    res.json({
      success: true,
      data: song,
    });
  } catch (error) {
    console.error("Get song by ID error:", error);

    // Handle invalid ObjectId
    if (error.kind === "ObjectId") {
      return res.status(404).json({
        success: false,
        message: "Song not found",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error while fetching song",
    });
  }
};

/**
 * @desc    Search songs
 * @route   GET /api/songs/search
 * @access  Public
 */
const searchSongs = async (req, res) => {
  try {
    const { q, page = 1, limit = 20 } = req.query;

    if (!q || q.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    // Create regex for case-insensitive search
    const searchRegex = new RegExp(q, "i");

    const songs = await Song.find({
      $or: [
        { name: searchRegex },
        { artist_name: searchRegex },
        { album: searchRegex },
        { genre: searchRegex },
      ],
    })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Song.countDocuments({
      $or: [
        { name: searchRegex },
        { artist_name: searchRegex },
        { album: searchRegex },
        { genre: searchRegex },
      ],
    });

    res.json({
      success: true,
      query: q,
      data: songs,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalResults: total,
      },
    });
  } catch (error) {
    console.error("Search songs error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while searching songs",
    });
  }
};

/**
 * @desc    Get songs by genre
 * @route   GET /api/songs/genre/:genre
 * @access  Public
 */
const getSongsByGenre = async (req, res) => {
  try {
    const { genre } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const songs = await Song.find({ genre: new RegExp(genre, "i") })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Song.countDocuments({ genre: new RegExp(genre, "i") });

    res.json({
      success: true,
      genre,
      data: songs,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalSongs: total,
      },
    });
  } catch (error) {
    console.error("Get songs by genre error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching songs by genre",
    });
  }
};

/**
 * @desc    Get popular songs (by play count)
 * @route   GET /api/songs/popular
 * @access  Public
 */
const getPopularSongs = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const songs = await Song.find().sort({ plays: -1 }).limit(parseInt(limit));

    res.json({
      success: true,
      data: songs,
    });
  } catch (error) {
    console.error("Get popular songs error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching popular songs",
    });
  }
};

/**
 * @desc    Get recent songs
 * @route   GET /api/songs/recent
 * @access  Public
 */
const getRecentSongs = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const songs = await Song.find()
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: songs,
    });
  } catch (error) {
    console.error("Get recent songs error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching recent songs",
    });
  }
};

module.exports = {
  getAllSongs,
  getSongById,
  searchSongs,
  getSongsByGenre,
  getPopularSongs,
  getRecentSongs,
};
