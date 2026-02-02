# 🎵 Synthesia - Music Streaming Application

A full-stack MERN (MongoDB, Express.js, React, Node.js) music streaming application with **real audio playback** built for WSA Internship demonstration.

![Synthesia](https://img.shields.io/badge/Version-1.0.0-purple)
![Node](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-18-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-6+-brightgreen)

## ✨ Features

### 🎧 **Real Music Playback**

- **HTML5 Audio Player** - Actual MP3 playback with working audio
- **13 Royalty-Free Songs** - Pre-loaded music from SoundHelix
- **Play/Pause Controls** - Toggle playback with keyboard shortcuts
- **Track Navigation** - Skip to next/previous songs
- **Progress Bar** - Visual timeline with seek functionality (click/drag to jump)
- **Volume Control** - Adjustable volume slider (0-100%)
- **Mute Toggle** - Instantly mute/unmute audio
- **Playback Speed** - Adjust speed (0.5x, 0.75x, 1x, 1.25x, 1.5x, 2x)
- **Shuffle Mode** - Random song selection
- **Repeat Mode** - Loop current song or entire playlist
- **Queue Management** - Dynamic playlist handling
- **Time Display** - Current time and total duration (mm:ss format)
- **Persistent Audio** - Continues playing while navigating the app

### 🔐 **Authentication & Security**

- User registration with email validation
- Secure login with JWT tokens (7-day expiry)
- Password hashing with bcryptjs (10 salt rounds)
- Protected API routes with authentication middleware
- Token-based authorization
- Automatic logout on token expiration
- CORS protection with allowed origins

### 💜 **User Features**

- **Favorites System** - Heart/unheart songs with visual feedback
- **Custom Playlists** - Create unlimited playlists
- **Playlist Management** - Add/remove songs, edit details
- **Search Functionality** - Find songs by name, artist, or album
- **Genre Filtering** - Browse by music genres
- **User Profile** - Personalized user dashboard
- **Recent Activity** - Track listening history

### 🎨 **Modern UI/UX**

- **Dark Theme** - Eye-friendly dark mode with purple/pink gradients
- **Glassmorphism Effects** - Frosted glass aesthetic with backdrop blur
- **Smooth Animations** - Fade-in, slide-in, and pulse effects
- **Interactive Elements** - Hover states, active indicators, transitions
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Custom Scrollbars** - Styled scroll elements matching the theme
- **Loading States** - Visual feedback for async operations
- **Error Handling** - User-friendly error messages with retry options
- **Image Fallbacks** - Graceful degradation for broken images
- **Accessible Controls** - ARIA labels and keyboard navigation

## 🛠️ Tech Stack

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing

### Frontend

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Icon components
- **Context API** - State management

## 📁 Project Structure

```
Project/
├── backend/                    # Node.js + Express API Server
│   ├── config/                 # Configuration files
│   │   └── db.js              # MongoDB connection setup
│   ├── controllers/           # Route controllers/handlers
│   │   ├── authController.js  # Authentication logic (register, login)
│   │   ├── favoriteController.js # Favorites management
│   │   ├── playlistController.js # Playlist CRUD operations
│   │   └── songController.js  # Song retrieval and search
│   ├── middleware/            # Custom middleware
│   │   └── authMiddleware.js  # JWT authentication guard
│   ├── models/                # Mongoose schemas
│   │   ├── Favorite.js        # User favorites schema
│   │   ├── Playlist.js        # Playlist schema with songs array
│   │   ├── Song.js            # Song schema (title, artist, album, etc.)
│   │   └── User.js            # User schema with password hashing
│   ├── public/                # Static files
│   │   └── music/             # MP3 audio files (13 songs, 95+ MB)
│   ├── routes/                # API endpoint definitions
│   │   ├── auth.js            # /api/auth/register, /login
│   │   ├── favorites.js       # /api/favorites (GET, POST, DELETE)
│   │   ├── playlists.js       # /api/playlists (CRUD operations)
│   │   └── songs.js           # /api/songs (GET all, search, by genre)
│   ├── seeders/               # Database seeding
│   │   └── seedDatabase.js    # Populate DB with 13 songs + demo user
│   ├── .env                   # Environment variables
│   ├── package.json           # Backend dependencies
│   └── server.js              # Express app entry point
│
└── static-frontend/            # React + Vite Frontend
    ├── public/                 # Public assets
    ├── src/
    │   ├── assets/            # Images, icons, static files
    │   ├── components/        # React components
    │   │   ├── auth/          # Authentication forms
    │   │   │   └── Auth.jsx   # Login/Signup wrapper
    │   │   ├── layout/        # App layout components
    │   │   │   ├── Footer.jsx        # Bottom player + controls
    │   │   │   ├── MainArea.jsx      # Content area wrapper
    │   │   │   └── SideMenu.jsx      # Left navigation menu
    │   │   ├── player/        # Audio player components
    │   │   │   ├── ControlArea.jsx   # Play/pause/next/previous buttons
    │   │   │   ├── Features.jsx      # Shuffle/repeat/speed controls
    │   │   │   ├── Playlist.jsx      # Current queue display
    │   │   │   ├── SongDetail.jsx    # Now playing info + progress
    │   │   │   └── SongList.jsx      # Song listing with play buttons
    │   │   ├── search/        # Search functionality
    │   │   │   └── SearchBar.jsx     # Search input with filters
    │   │   └── songs/         # Song grid display
    │   │       └── SongGrid.jsx      # Grid layout for songs
    │   ├── context/           # React Context providers
    │   │   ├── AuthContext.jsx       # User authentication state
    │   │   └── PlayerContext.jsx     # Audio player state (HTML5 Audio API)
    │   ├── css/               # Component-specific styles
    │   │   ├── auth/          # Authentication styles
    │   │   ├── common/        # Shared styles (Modal.css)
    │   │   ├── footer/        # Player footer styles
    │   │   ├── mainArea/      # Content area styles
    │   │   ├── pages/         # Page-level styles
    │   │   ├── search/        # Search bar styles
    │   │   ├── sidemenu/      # Navigation menu styles
    │   │   └── songs/         # Song grid/card styles
    │   ├── pages/             # Page components
    │   │   └── Homepage.jsx   # Main app dashboard
    │   ├── App.jsx            # Root component with routing
    │   ├── App.css            # Global styles and theme
    │   └── main.jsx           # React entry point
    ├── package.json           # Frontend dependencies
    └── vite.config.js         # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB installed locally OR MongoDB Atlas account
- npm or yarn package manager

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Project
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file (already created with defaults)
# Edit .env if using different MongoDB URI

# Seed the database with sample data
npm run seed

# Start the backend server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open new terminal, navigate to frontend folder
cd static-frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Access the Application

Open your browser and navigate to: `http://localhost:5173`

## 🔑 Demo Account

After running the seeder, you can use this demo account:

- **Email:** `demo@synthesia.com`
- **Password:** `demo123456`

Or create a new account through the registration form.

## 📡 API Endpoints

### Authentication

| Method | Endpoint             | Description       |
| ------ | -------------------- | ----------------- |
| POST   | `/api/auth/register` | Register new user |
| POST   | `/api/auth/login`    | Login user        |
| GET    | `/api/auth/me`       | Get current user  |

### Songs

| Method | Endpoint                  | Description        |
| ------ | ------------------------- | ------------------ |
| GET    | `/api/songs`              | Get all songs      |
| GET    | `/api/songs/:id`          | Get single song    |
| GET    | `/api/songs/search?q=`    | Search songs       |
| GET    | `/api/songs/genre/:genre` | Get songs by genre |

### Playlists (Protected)

| Method | Endpoint                           | Description               |
| ------ | ---------------------------------- | ------------------------- |
| GET    | `/api/playlists`                   | Get user playlists        |
| POST   | `/api/playlists`                   | Create playlist           |
| PUT    | `/api/playlists/:id`               | Update playlist           |
| DELETE | `/api/playlists/:id`               | Delete playlist           |
| POST   | `/api/playlists/:id/songs`         | Add song to playlist      |
| DELETE | `/api/playlists/:id/songs/:songId` | Remove song from playlist |

### Favorites (Protected)

| Method | Endpoint                       | Description           |
| ------ | ------------------------------ | --------------------- |
| GET    | `/api/favorites`               | Get user favorites    |
| POST   | `/api/favorites`               | Add to favorites      |
| DELETE | `/api/favorites/:songId`       | Remove from favorites |
| GET    | `/api/favorites/check/:songId` | Check if favorited    |

## 🎵 Sample Songs Included

The application includes **13 royalty-free MP3 files** from [SoundHelix](https://www.soundhelix.com/) for actual playback:

1. **Ambient Wave** - Electronic/Ambient (6.12 MB)
2. **Electronic Beat** - Electronic/House (5.89 MB)
3. **Rock Energy** - Rock (8.45 MB)
4. **Jazz Groove** - Jazz (7.21 MB)
5. **Chill Vibes** - Lounge/Chill (6.78 MB)
6. **Dance Party** - Dance/Electronic (5.34 MB)
7. **Pop Melody** - Pop (6.92 MB)
8. **Acoustic Dream** - Acoustic/Folk (7.65 MB)
9. **Cinematic Epic** - Orchestral/Cinematic (9.14 MB)
10. **Indie Folk** - Indie/Folk (12.07 MB)
11. **Electronic Future Beats** - Electronic/Future Bass (3.56 MB)
12. **Lofi Chill** - Lofi/Hip-Hop (8.23 MB)
13. **Upbeat Pop** - Pop/Dance (8.13 MB)

**Total:** 95+ MB of audio files served from `backend/public/music/`

All songs are:

- ✅ **Real MP3 files** (not placeholders)
- ✅ **Playable in the browser** via HTML5 Audio API
- ✅ **Served from local backend** at `http://localhost:5000/music/`
- ✅ **Royalty-free** from SoundHelix (free to use)
- ✅ **Pre-seeded in MongoDB** with metadata (title, artist, album, genre, duration)

## 🔧 Environment Variables

### Backend (.env)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/synthesia
JWT_SECRET=synthesia_super_secret_jwt_key_2024
NODE_ENV=development
```

## 📝 Available Scripts

### Backend

```bash
npm start      # Start production server
npm run dev    # Start with nodemon (development)
npm run seed   # Seed database with 13 songs + demo user
```

### Frontend

```bash
npm run dev    # Start development server (Vite)
npm run build  # Build for production
npm run preview # Preview production build
```

## 🎨 Design & Theme

### Color Palette

The application uses a dark theme with purple/pink gradient accents for a modern, premium feel:

- **Primary Purple:** `#a855f7` - Main accent color for buttons, highlights
- **Secondary Pink:** `#ec4899` - Gradient accent, hover states
- **Dark Background:** `#0f0f0f` to `#1a1a2e` - App background gradient
- **Card Background:** `rgba(255, 255, 255, 0.05)` - Glassmorphism effect
- **Text Primary:** `#ffffff` - Main text
- **Text Secondary:** `rgba(255, 255, 255, 0.6)` - Muted text
- **Border:** `rgba(168, 85, 247, 0.3)` - Subtle purple borders
- **Hover:** `rgba(168, 85, 247, 0.2)` - Hover backgrounds

### Typography

- **Font Family:** System fonts (sans-serif stack)
- **Heading Sizes:** 1.5rem - 2rem (responsive)
- **Body Text:** 0.875rem - 1rem

### UI Effects

- **Glassmorphism:** Frosted glass cards with `backdrop-filter: blur(10px)`
- **Gradients:** Linear purple-to-pink gradients on buttons and headers
- **Shadows:** `0 8px 32px rgba(168, 85, 247, 0.2)` for depth
- **Transitions:** 0.3s ease for smooth interactions
- **Animations:** Fade-in, slide-up, and pulse effects

## 🧪 Testing the Application

1. **Start both servers** (backend on :5000, frontend on :5174)
2. **Open** `http://localhost:5174` in your browser
3. **Login** with demo account or create a new user
4. **Click any song** to start playback - you should **hear audio**
5. **Test controls:**
   - Play/Pause (spacebar)
   - Next/Previous tracks
   - Seek by clicking progress bar
   - Adjust volume slider
   - Change playback speed (0.5x - 2x)
   - Shuffle and repeat modes
6. **Add to favorites** by clicking the heart icon
7. **Create playlists** and add songs
8. **Search songs** by title, artist, or album

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is created for educational purposes as part of WSA Internship.

## 👨‍💻 Author

## 📄 License

MIT License - Created for WSA Internship Project

## 🎯 Project Highlights

- ✅ **Real Audio Playback** - Not just UI, actual MP3 streaming
- ✅ **Full-Stack MERN** - MongoDB, Express, React, Node.js
- ✅ **Authentication** - JWT with bcrypt password hashing
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Glassmorphism UI** - Modern frosted glass aesthetic
- ✅ **Context API** - Efficient state management
- ✅ **RESTful API** - Clean, organized backend architecture
- ✅ **Local Audio Serving** - Static file middleware with proper headers
- ✅ **Database Seeding** - Pre-populated with 13 songs and demo user
- ✅ **Advanced Player** - Speed control, shuffle, repeat, queue management

## 🔮 Future Enhancements

- [ ] User profile customization with avatars
- [ ] Social features (follow users, share playlists)
- [ ] Lyrics display synced with playback
- [ ] Audio visualization (waveform, spectrum analyzer)
- [ ] Upload custom songs
- [ ] Create collaborative playlists
- [ ] Listen history and statistics
- [ ] Recommendations based on listening habits
- [ ] Dark/Light theme toggle
- [ ] Keyboard shortcuts overlay

## 🐛 Known Issues

- None currently! 🎉 Audio playback is fully functional.

## 📞 Support

For questions or issues, please open an issue on the repository.

---

<p align="center">
  Made with 💜 using the MERN Stack | Synthesia Music Streaming
</p>
