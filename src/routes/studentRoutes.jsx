import React from "react";
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./protectedRoutes";
import StudentDashboard from "../pages/student/StudentDashboard";
import StudentProfile from "../pages/student/StudentProfile";

const StudentRoutes = () => {
  return (
    <Routes>
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute requiredRole="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute requiredRole="student">
            <StudentProfile />
          </ProtectedRoute>
        }
      />
      {/* Add other student routes here */}
    </Routes>
  );
};

export default StudentRoutes;
