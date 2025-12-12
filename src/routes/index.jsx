import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import GuestRoutes from "./guestRoutes";
import StudentRoutes from "./studentRoutes";
import TutorRoutes from "./tutorRoutes";
import AdminRoutes from "./adminRoutes";

const AppRoutes = () => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading Application...</div>; // Or a proper loading spinner
  }

  // If the user is authenticated, show their role-specific routes
  if (isAuthenticated) {
    return (
      <Routes>
        {/* Redirect any root-level access to the user's specific dashboard */}
        <Route
          path="/*"
          element={<Navigate to={`/${user.role}/dashboard`} replace />}
        />

        {/* Define the routes for each role */}
        <Route path="/student/*" element={<StudentRoutes />} />
        <Route path="/tutor/*" element={<TutorRoutes />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
    );
  }

  // If the user is NOT authenticated, show the public guest routes
  return <GuestRoutes />;
};

export default AppRoutes;
