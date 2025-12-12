import React from "react";
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./protectedRoutes";
import TutorDashboard from "../pages/tutor/TutorDashboard";
import ManageQuestions from "../pages/tutor/ManageQuestions";
import ScheduleClasses from "../pages/tutor/ScheduleClasses";
import Attendance from "../pages/tutor/Attendance";
import VideoTutorials from "../pages/tutor/VideoTutorials";
import TutorProfile from "../pages/tutor/TutorProfile";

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
      <Route
        path="/schedule"
        element={
          <ProtectedRoute requiredRole="tutor">
            <ScheduleClasses />
          </ProtectedRoute>
        }
      />
      <Route
        path="/attendance"
        element={
          <ProtectedRoute requiredRole="tutor">
            <Attendance />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tutorials"
        element={
          <ProtectedRoute requiredRole="tutor">
            <VideoTutorials />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute requiredRole="tutor">
            <TutorProfile />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default TutorRoutes;
