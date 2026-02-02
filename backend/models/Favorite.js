/**
 * Favorite Model
 * Defines the schema for user's favorite songs
 */

const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // Each user has one favorites document
    },
    songs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Song",
      },
    ],
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

// Virtual for favorites count
favoriteSchema.virtual("count").get(function () {
  return this.songs ? this.songs.length : 0;
});

// Ensure virtuals are included in JSON
favoriteSchema.set("toJSON", { virtuals: true });
favoriteSchema.set("toObject", { virtuals: true });

const Favorite = mongoose.model("Favorite", favoriteSchema);

module.exports = Favorite;
