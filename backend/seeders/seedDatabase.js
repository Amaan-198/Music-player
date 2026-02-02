/**
 * Database Seeder
 * Seeds the database with sample songs using LOCAL audio files
 * Run with: npm run seed
 */

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

// Load env vars
dotenv.config({ path: path.join(__dirname, "..", ".env") });

const Song = require("../models/Song");
const User = require("../models/User");
const Favorite = require("../models/Favorite");
const Playlist = require("../models/Playlist");

// Backend URL for audio files (local server)
const AUDIO_BASE_URL = "http://localhost:5000/music";

// Sample songs with LOCAL audio files served from backend/public/music/
const sampleSongs = [
  {
    name: "Ambient Wave",
    artist_name: "SoundHelix",
    album: "Electronic Dreams",
    cover_image_url: "https://picsum.photos/seed/ambient/300/300",
    audio_url: `${AUDIO_BASE_URL}/ambient-wave.mp3`,
    duration: 310,
    duration_formatted: "5:10",
    genre: "Ambient",
    release_date: new Date("2024-01-15"),
    plays: 1500,
  },
  {
    name: "Electronic Beat",
    artist_name: "SoundHelix",
    album: "Digital Vibes",
    cover_image_url: "https://picsum.photos/seed/electronic/300/300",
    audio_url: `${AUDIO_BASE_URL}/electronic-beat.mp3`,
    duration: 285,
    duration_formatted: "4:45",
    genre: "Electronic",
    release_date: new Date("2024-02-20"),
    plays: 2300,
  },
  {
    name: "Rock Energy",
    artist_name: "SoundHelix",
    album: "Power Chords",
    cover_image_url: "https://picsum.photos/seed/rock/300/300",
    audio_url: `${AUDIO_BASE_URL}/rock-energy.mp3`,
    duration: 245,
    duration_formatted: "4:05",
    genre: "Rock",
    release_date: new Date("2024-03-10"),
    plays: 3200,
  },
  {
    name: "Jazz Groove",
    artist_name: "SoundHelix",
    album: "Smooth Sessions",
    cover_image_url: "https://picsum.photos/seed/jazz/300/300",
    audio_url: `${AUDIO_BASE_URL}/jazz-groove.mp3`,
    duration: 320,
    duration_formatted: "5:20",
    genre: "Jazz",
    release_date: new Date("2024-04-05"),
    plays: 4100,
  },
  {
    name: "Chill Vibes",
    artist_name: "SoundHelix",
    album: "Relaxation",
    cover_image_url: "https://picsum.photos/seed/chill/300/300",
    audio_url: `${AUDIO_BASE_URL}/chill-vibes.mp3`,
    duration: 275,
    duration_formatted: "4:35",
    genre: "Lofi",
    release_date: new Date("2024-05-12"),
    plays: 2800,
  },
  {
    name: "Dance Party",
    artist_name: "SoundHelix",
    album: "Club Nights",
    cover_image_url: "https://picsum.photos/seed/dance/300/300",
    audio_url: `${AUDIO_BASE_URL}/dance-party.mp3`,
    duration: 270,
    duration_formatted: "4:30",
    genre: "Dance",
    release_date: new Date("2024-06-08"),
    plays: 3500,
  },
  {
    name: "Pop Melody",
    artist_name: "SoundHelix",
    album: "Chart Toppers",
    cover_image_url: "https://picsum.photos/seed/pop/300/300",
    audio_url: `${AUDIO_BASE_URL}/pop-melody.mp3`,
    duration: 187,
    duration_formatted: "3:07",
    genre: "Pop",
    release_date: new Date("2024-07-15"),
    plays: 1900,
  },
  {
    name: "Acoustic Dream",
    artist_name: "SoundHelix",
    album: "Unplugged",
    cover_image_url: "https://picsum.photos/seed/acoustic/300/300",
    audio_url: `${AUDIO_BASE_URL}/acoustic-dream.mp3`,
    duration: 230,
    duration_formatted: "3:50",
    genre: "Acoustic",
    release_date: new Date("2024-08-20"),
    plays: 2700,
  },
  {
    name: "Cinematic Epic",
    artist_name: "SoundHelix",
    album: "Movie Scores",
    cover_image_url: "https://picsum.photos/seed/cinematic/300/300",
    audio_url: `${AUDIO_BASE_URL}/cinematic-epic.mp3`,
    duration: 244,
    duration_formatted: "4:04",
    genre: "Cinematic",
    release_date: new Date("2024-09-10"),
    plays: 3100,
  },
  {
    name: "Indie Folk",
    artist_name: "SoundHelix",
    album: "Campfire Songs",
    cover_image_url: "https://picsum.photos/seed/folk/300/300",
    audio_url: `${AUDIO_BASE_URL}/indie-folk.mp3`,
    duration: 228,
    duration_formatted: "3:48",
    genre: "Folk",
    release_date: new Date("2024-10-05"),
    plays: 4500,
  },
  {
    name: "Future Beats",
    artist_name: "Electronic Artist",
    album: "Digital Age",
    cover_image_url: "https://picsum.photos/seed/future/300/300",
    audio_url: `${AUDIO_BASE_URL}/electronic-future-beats.mp3`,
    duration: 217,
    duration_formatted: "3:37",
    genre: "Electronic",
    release_date: new Date("2024-11-01"),
    plays: 2400,
  },
  {
    name: "Lofi Study",
    artist_name: "Chill Producer",
    album: "Study Session",
    cover_image_url: "https://picsum.photos/seed/lofi/300/300",
    audio_url: `${AUDIO_BASE_URL}/lofi-chill.mp3`,
    duration: 218,
    duration_formatted: "3:38",
    genre: "Lofi",
    release_date: new Date("2024-12-15"),
    plays: 2100,
  },
  {
    name: "Upbeat Vibes",
    artist_name: "Happy Music",
    album: "Good Times",
    cover_image_url: "https://picsum.photos/seed/upbeat/300/300",
    audio_url: `${AUDIO_BASE_URL}/upbeat-pop.mp3`,
    duration: 263,
    duration_formatted: "4:23",
    genre: "Pop",
    release_date: new Date("2025-01-10"),
    plays: 3800,
  },
];

// Demo user
const demoUser = {
  name: "Demo User",
  email: "demo@synthesia.com",
  password: "demo123456",
};

// Connect to MongoDB and seed
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/synthesia",
    );
    console.log("✅ MongoDB Connected");

    // Clear existing data
    console.log("🗑️  Clearing existing data...");
    await Song.deleteMany({});
    await User.deleteMany({});
    await Favorite.deleteMany({});
    await Playlist.deleteMany({});

    // Insert songs
    console.log("🎵 Inserting sample songs...");
    const songs = await Song.insertMany(sampleSongs);
    console.log(`✅ Inserted ${songs.length} songs`);

    // Create demo user
    console.log("👤 Creating demo user...");
    const user = await User.create(demoUser);
    console.log(`✅ Created user: ${user.email}`);

    // Add some favorites for demo user
    console.log("❤️  Creating favorites...");
    const favoriteSongs = songs.slice(0, 5);
    await Favorite.create({
      user: user._id,
      songs: favoriteSongs.map((s) => s._id),
    });

    // Create a sample playlist
    console.log("📝 Creating sample playlist...");
    await Playlist.create({
      name: "My Favorites",
      description: "A collection of my favorite tracks",
      user: user._id,
      songs: favoriteSongs.map((s) => s._id),
      cover_image: "https://picsum.photos/seed/playlist1/300/300",
    });

    console.log(`
    ╔═══════════════════════════════════════════════════════╗
    ║                                                       ║
    ║   ✅ Database seeded successfully!                    ║
    ║                                                       ║
    ║   📊 Summary:                                         ║
    ║   • Songs: ${songs.length}                                        ║
    ║   • Users: 1                                          ║
    ║   • Demo Login:                                       ║
    ║     Email: demo@synthesia.com                         ║
    ║     Password: demo123456                              ║
    ║                                                       ║
    ║   🎵 Audio files served from:                         ║
    ║      http://localhost:5000/music/                     ║
    ║                                                       ║
    ╚═══════════════════════════════════════════════════════╝
    `);

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
};

seedDatabase();
