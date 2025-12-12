import React, { createContext, useState, useEffect, useContext } from "react";
import { login as loginApi, fetchCurrentUser } from "../api/authApi";

// 1. Create the context
const AuthContext = createContext(null);

// 2. Create the hook for easy access to the context
// This is the ONLY thing that should be in a file named "useAuth"
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// 3. Create the Provider component that will wrap our app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // On app start, check if a token exists and is valid
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const response = await fetchCurrentUser();
          setUser(response.data);
        } catch (error) {
          console.error("Token is invalid or expired.", error);
          localStorage.removeItem("token");
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await loginApi({ email, password });
      const { access_token, user: userData } = response.data;

      localStorage.setItem("token", access_token);
      setUser(userData);
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
      // Re-throw the error so the login component can handle it (e.g., show a message)
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  const value = {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
