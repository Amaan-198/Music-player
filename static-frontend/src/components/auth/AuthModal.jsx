/**
 * Auth Modal Component
 * Handles user login and registration in a modal
 */

import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { useAuth } from "../../context/AuthContext";
import "../../css/auth/Auth.css";

const AuthModal = ({ isOpen, onClose, initialMode = "login" }) => {
  const { login, register, loading, error, clearError } = useAuth();
  const [mode, setMode] = useState(initialMode); // 'login' or 'signup'
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [formError, setFormError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setFormError("");
    clearError();
  };

  // Validate form
  const validateForm = () => {
    if (mode === "signup") {
      if (!formData.name.trim()) {
        setFormError("Name is required");
        return false;
      }
      if (formData.name.trim().length < 2) {
        setFormError("Name must be at least 2 characters");
        return false;
      }
    }

    if (!formData.email.trim()) {
      setFormError("Email is required");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormError("Please enter a valid email");
      return false;
    }

    if (!formData.password) {
      setFormError("Password is required");
      return false;
    }

    if (formData.password.length < 6) {
      setFormError("Password must be at least 6 characters");
      return false;
    }

    if (mode === "signup" && formData.password !== formData.confirmPassword) {
      setFormError("Passwords do not match");
      return false;
    }

    return true;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    let result;
    if (mode === "login") {
      result = await login({
        email: formData.email,
        password: formData.password
      });
    } else {
      result = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
    }

    if (result.success) {
      onClose();
      // Reset form
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
      });
    } else {
      setFormError(result.message);
    }
  };

  // Switch between login and signup
  const toggleMode = () => {
    setMode(prev => prev === "login" ? "signup" : "login");
    setFormError("");
    clearError();
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
  };

  if (!isOpen) return null;

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button className="auth-modal-close" onClick={onClose}>
          <IoClose size={24} />
        </button>

        {/* Header */}
        <div className="auth-modal-header">
          <h2 className="auth-modal-title">
            {mode === "login" ? "Welcome Back!" : "Create Account"}
          </h2>
          <p className="auth-modal-subtitle">
            {mode === "login" 
              ? "Login to access your playlists and favorites" 
              : "Sign up to start your music journey"}
          </p>
        </div>

        {/* Form */}
        <form className="auth-form" onSubmit={handleSubmit}>
          {/* Error display */}
          {(formError || error) && (
            <div className="auth-error">
              {formError || error}
            </div>
          )}

          {/* Name field (signup only) */}
          {mode === "signup" && (
            <div className="auth-input-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                disabled={loading}
              />
            </div>
          )}

          {/* Email field */}
          <div className="auth-input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              disabled={loading}
            />
          </div>

          {/* Password field */}
          <div className="auth-input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              disabled={loading}
            />
          </div>

          {/* Confirm Password (signup only) */}
          {mode === "signup" && (
            <div className="auth-input-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                disabled={loading}
              />
            </div>
          )}

          {/* Submit button */}
          <button 
            type="submit" 
            className="auth-submit-btn"
            disabled={loading}
          >
            {loading 
              ? "Please wait..." 
              : (mode === "login" ? "Login" : "Sign Up")}
          </button>
        </form>

        {/* Toggle mode */}
        <div className="auth-toggle">
          <span>
            {mode === "login" 
              ? "Don't have an account? " 
              : "Already have an account? "}
          </span>
          <button 
            type="button" 
            className="auth-toggle-btn" 
            onClick={toggleMode}
          >
            {mode === "login" ? "Sign Up" : "Login"}
          </button>
        </div>

        {/* Demo credentials hint */}
        {mode === "login" && (
          <div className="auth-demo-hint">
            <p>Demo: demo@synthesia.com / demo123456</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
