import React, { createContext, useContext, useState } from "react";
import { getUserRole } from "../utils/tokenUtils";

const AuthContext = createContext();

/* eslint-disable react-refresh/only-export-components */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem("accessToken");
  });
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [role, setRole] = useState(() => {
    const token = localStorage.getItem("accessToken");
    return token ? getUserRole(token) : null;
  });

  const login = (accessToken, refreshToken, userData = null) => {
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);

    // Safely extract role
    let userRole = null;

    try {
      userRole = getUserRole(accessToken);
    } catch (error) {
      console.error("Role extraction failed:", error);
    }

    setRole(userRole);
    setIsAuthenticated(true);

    if (userData) {
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
    }
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setUser(null);
    setRole(null);
  };

  const value = {
    isAuthenticated,
    user,
    role,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
