/**
 * Playlist Controller
 * Handles all playlist-related operations
 */

const Playlist = require("../models/Playlist");

/**
 * @desc    Get all playlists for logged-in user
 * @route   GET /api/playlists
 * @access  Private
 */
const getUserPlaylists = async (req, res) => {
  try {
    const playlists = await Playlist.find({ user: req.user._id })
      .populate("songs", "name artist_name cover_image_url duration_formatted")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: playlists.length,
      data: playlists,
    });
  } catch (error) {
    console.error("Get user playlists error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching playlists",
    });
  }
};

/**
 * @desc    Get single playlist by ID
 * @route   GET /api/playlists/:id
 * @access  Private
 */
const getPlaylistById = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id)
      .populate("songs")
      .populate("user", "name email");

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found",
      });
    }

    // Check if user owns the playlist or if it's public
    if (
      playlist.user._id.toString() !== req.user._id.toString() &&
      !playlist.isPublic
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to access this playlist",
      });
    }

    res.json({
      success: true,
      data: playlist,
    });
  } catch (error) {
    console.error("Get playlist by ID error:", error);

    if (error.kind === "ObjectId") {
      return res.status(404).json({
        success: false,
        message: "Playlist not found",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error while fetching playlist",
    });
  }
};

/**
 * @desc    Create new playlist
 * @route   POST /api/playlists
 * @access  Private
 */
const createPlaylist = async (req, res) => {
  try {
    const { name, description, cover_image, isPublic } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Playlist name is required",
      });
    }

    const playlist = await Playlist.create({
      name: name.trim(),
      description: description || "",
      cover_image: cover_image || undefined,
      isPublic: isPublic || false,
      user: req.user._id,
      songs: [],
    });

    res.status(201).json({
      success: true,
      message: "Playlist created successfully",
      data: playlist,
    });
  } catch (error) {
    console.error("Create playlist error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while creating playlist",
    });
  }
};

/**
 * @desc    Update playlist
 * @route   PUT /api/playlists/:id
 * @access  Private
 */
const updatePlaylist = async (req, res) => {
  try {
    let playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found",
      });
    }

    // Check ownership
    if (playlist.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this playlist",
      });
    }

    const { name, description, cover_image, isPublic } = req.body;

    playlist = await Playlist.findByIdAndUpdate(
      req.params.id,
      { name, description, cover_image, isPublic },
      { new: true, runValidators: true },
    ).populate("songs", "name artist_name cover_image_url duration_formatted");

    res.json({
      success: true,
      message: "Playlist updated successfully",
      data: playlist,
    });
  } catch (error) {
    console.error("Update playlist error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while updating playlist",
    });
  }
};

/**
 * @desc    Delete playlist
 * @route   DELETE /api/playlists/:id
 * @access  Private
 */
const deletePlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found",
      });
    }

    // Check ownership
    if (playlist.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this playlist",
      });
    }

    await Playlist.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Playlist deleted successfully",
    });
  } catch (error) {
    console.error("Delete playlist error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while deleting playlist",
    });
  }
};

/**
 * @desc    Add song to playlist
 * @route   POST /api/playlists/:id/songs
 * @access  Private
 */
const addSongToPlaylist = async (req, res) => {
  try {
    const { songId } = req.body;

    if (!songId) {
      return res.status(400).json({
        success: false,
        message: "Song ID is required",
      });
    }

    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found",
      });
    }

    // Check ownership
    if (playlist.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to modify this playlist",
      });
    }

    // Check if song already in playlist
    if (playlist.songs.includes(songId)) {
      return res.status(400).json({
        success: false,
        message: "Song already in playlist",
      });
    }

    playlist.songs.push(songId);
    await playlist.save();

    // Populate and return updated playlist
    const updatedPlaylist = await Playlist.findById(req.params.id).populate(
      "songs",
      "name artist_name cover_image_url duration_formatted",
    );

    res.json({
      success: true,
      message: "Song added to playlist",
      data: updatedPlaylist,
    });
  } catch (error) {
    console.error("Add song to playlist error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while adding song to playlist",
    });
  }
};

/**
 * @desc    Remove song from playlist
 * @route   DELETE /api/playlists/:id/songs/:songId
 * @access  Private
 */
const removeSongFromPlaylist = async (req, res) => {
  try {
    const { songId } = req.params;

    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found",
      });
    }

    // Check ownership
    if (playlist.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to modify this playlist",
      });
    }

    // Remove song
    playlist.songs = playlist.songs.filter(
      (song) => song.toString() !== songId,
    );
    await playlist.save();

    // Populate and return updated playlist
    const updatedPlaylist = await Playlist.findById(req.params.id).populate(
      "songs",
      "name artist_name cover_image_url duration_formatted",
    );

    res.json({
      success: true,
      message: "Song removed from playlist",
      data: updatedPlaylist,
    });
  } catch (error) {
    console.error("Remove song from playlist error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while removing song from playlist",
    });
  }
};

module.exports = {
  getUserPlaylists,
  getPlaylistById,
  createPlaylist,
  updatePlaylist,
  deletePlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
};
