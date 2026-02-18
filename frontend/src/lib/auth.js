// src/lib/auth.js

const TOKEN_KEY = "vetter_auth_token";

export const authProvider = {
  // Save JWT to local storage
  setToken: (token) => {
    localStorage.setItem(TOKEN_KEY, token);
  },

  // Get JWT for API headers
  getToken: () => {
    return localStorage.getItem(TOKEN_KEY);
  },

  // Remove JWT on logout
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    window.location.href = "/login"; // Redirect to login
  },

  // Check if user is logged in
  isAuthenticated: () => {
    const token = localStorage.getItem(TOKEN_KEY);
    // Simple check: Is token present? (Backend will validate actual expiry)
    return !!token;
  }
};