/**
 * Auth Component
 * Shows login/signup buttons or user info
 */

import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import AuthModal from "./AuthModal";
import "../../css/auth/Auth.css";

const Auth = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("login");

  const handleOpenLogin = () => {
    setModalMode("login");
    setShowModal(true);
  };

  const handleOpenSignup = () => {
    setModalMode("signup");
    setShowModal(true);
  };

  const handleLogout = () => {
    logout();
  };

  if (isAuthenticated && user) {
    return (
      <div className="auth-container auth-logged-in">
        <span className="auth-welcome">Hi, {user.name}!</span>
        <button className="auth-btn logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="auth-container">
        <button className="auth-btn signup" onClick={handleOpenSignup}>
          Signup
        </button>
        <button className="auth-btn login" onClick={handleOpenLogin}>
          Login
        </button>
      </div>

      <AuthModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        initialMode={modalMode}
      />
    </>
  );
};

export default Auth;
