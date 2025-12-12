import React from "react";
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./protectedRoutes";
import TutorDashboard from "../pages/tutor/TutorDashboard";
import ManageQuestions from "../pages/tutor/ManageQuestions";

const TutorRoutes = () => {
  return (
    <Routes>
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute requiredRole="tutor">
            <TutorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/questions"
        element={
          <ProtectedRoute requiredRole="tutor">
            <ManageQuestions />
          </ProtectedRoute>
        }
      />
      {/* Add other tutor routes here */}
    </Routes>
  );
};

export default TutorRoutes;
