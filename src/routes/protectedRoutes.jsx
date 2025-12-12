import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    // You can render a loading spinner here
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    // If not logged in, redirect to the login page with a return url
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    // If logged in but the role is not correct, you can redirect to an "unauthorized" page or their dashboard
    return <Navigate to="/unauthorized" replace />; // Or `Navigate to="/student/dashboard"` etc.
  }

  // If authenticated and has the right role, render the child component
  return children;
};
