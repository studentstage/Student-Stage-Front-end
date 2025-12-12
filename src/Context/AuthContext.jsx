import React, { createContext, useContext } from "react";

const AuthContext = createContext(null);

export const useAuth = () => {
  // For now, we just return a mock object to prevent errors
  // in components that still use this hook.
  return {
    user: null,
    isLoading: false,
    isAuthenticated: false,
    login: () => alert("Login is disabled for now."),
    logout: () => alert("Logout is disabled for now."),
  };
};

// The provider doesn't need to do anything right now
export const AuthProvider = ({ children }) => {
  return <AuthContext.Provider value={{}}>{children}</AuthContext.Provider>;
};
