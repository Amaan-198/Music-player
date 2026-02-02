/**
 * Song Model
 * Defines the schema for music tracks
 */

const mongoose = require("mongoose");

const songSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Song name is required"],
      trim: true,
      maxlength: [100, "Song name cannot exceed 100 characters"],
    },
    artist_name: {
      type: String,
      required: [true, "Artist name is required"],
      trim: true,
      maxlength: [100, "Artist name cannot exceed 100 characters"],
    },
    album: {
      type: String,
      trim: true,
      default: "Unknown Album",
    },
    cover_image_url: {
      type: String,
      default: "https://via.placeholder.com/300x300?text=No+Cover",
    },
    audio_url: {
      type: String,
      required: [true, "Audio URL is required"],
    },
    duration: {
      type: Number, // Duration in seconds
      required: [true, "Duration is required"],
      min: [1, "Duration must be at least 1 second"],
    },
    duration_formatted: {
      type: String, // Formatted duration like "3:45"
      default: "0:00",
    },
    genre: {
      type: String,
      trim: true,
      default: "Unknown",
    },
    release_date: {
      type: Date,
      default: Date.now,
    },
    plays: {
      type: Number,
      default: 0,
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

// Index for search functionality
songSchema.index({ name: "text", artist_name: "text", album: "text" });

// Virtual for formatted release year
songSchema.virtual("releaseYear").get(function () {
  return this.release_date ? this.release_date.getFullYear() : "Unknown";
});

// Ensure virtuals are included in JSON
songSchema.set("toJSON", { virtuals: true });
songSchema.set("toObject", { virtuals: true });

const Song = mongoose.model("Song", songSchema);

module.exports = Song;
