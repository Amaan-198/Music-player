import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { 
  AuthProvider, 
  PlayerProvider, 
  SongsProvider, 
  FavoritesProvider, 
  PlaylistsProvider 
} from "./context";

import Homepage from "./pages/Homepage";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SongsProvider>
          <PlayerProvider>
            <FavoritesProvider>
              <PlaylistsProvider>
                <Routes>
                  {/* Home */}
                  <Route path="/" element={<Homepage />} />
                  <Route path="*" element={<Homepage />} />
                </Routes>
              </PlaylistsProvider>
            </FavoritesProvider>
          </PlayerProvider>
        </SongsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
