/**
 * Playlist Model
 * Defines the schema for user playlists
 */

const mongoose = require("mongoose");

const playlistSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Playlist name is required"],
      trim: true,
      maxlength: [50, "Playlist name cannot exceed 50 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [200, "Description cannot exceed 200 characters"],
      default: "",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    songs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Song",
      },
    ],
    cover_image: {
      type: String,
      default: "https://via.placeholder.com/300x300?text=Playlist",
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

// Virtual for song count
playlistSchema.virtual("songCount").get(function () {
  return this.songs ? this.songs.length : 0;
});

// Ensure virtuals are included in JSON
playlistSchema.set("toJSON", { virtuals: true });
playlistSchema.set("toObject", { virtuals: true });

const Playlist = mongoose.model("Playlist", playlistSchema);

module.exports = Playlist;
