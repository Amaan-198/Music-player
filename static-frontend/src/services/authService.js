/**
 * Authentication Service
 * Handles all auth-related API calls
 */

import api from "./api";

const authService = {
  /**
   * Register a new user
   * @param {Object} userData - { name, email, password }
   */
  register: async (userData) => {
    const response = await api.post("/auth/register", userData);
    if (response.data.success) {
      localStorage.setItem("synthesia_token", response.data.data.token);
      localStorage.setItem(
        "synthesia_user",
        JSON.stringify(response.data.data),
      );
    }
    return response.data;
  },

  /**
   * Login user
   * @param {Object} credentials - { email, password }
   */
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    if (response.data.success) {
      localStorage.setItem("synthesia_token", response.data.data.token);
      localStorage.setItem(
        "synthesia_user",
        JSON.stringify(response.data.data),
      );
    }
    return response.data;
  },

  /**
   * Logout user
   */
  logout: () => {
    localStorage.removeItem("synthesia_token");
    localStorage.removeItem("synthesia_user");
  },

  /**
   * Get current user profile
   */
  getProfile: async () => {
    const response = await api.get("/auth/me");
    return response.data;
  },

  /**
   * Update user profile
   * @param {Object} userData - { name, email, avatar }
   */
  updateProfile: async (userData) => {
    const response = await api.put("/auth/me", userData);
    if (response.data.success) {
      const currentUser = JSON.parse(localStorage.getItem("synthesia_user"));
      localStorage.setItem(
        "synthesia_user",
        JSON.stringify({
          ...currentUser,
          ...response.data.data,
        }),
      );
    }
    return response.data;
  },

  /**
   * Change password
   * @param {Object} passwords - { currentPassword, newPassword }
   */
  changePassword: async (passwords) => {
    const response = await api.put("/auth/password", passwords);
    return response.data;
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: () => {
    return !!localStorage.getItem("synthesia_token");
  },

  /**
   * Get stored user data
   */
  getStoredUser: () => {
    const user = localStorage.getItem("synthesia_user");
    return user ? JSON.parse(user) : null;
  },

  /**
   * Get stored token
   */
  getToken: () => {
    return localStorage.getItem("synthesia_token");
  },
};

export default authService;
