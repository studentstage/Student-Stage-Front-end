import React from "react";
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./protectedRoutes";
// We will create these page components later
import SuperAdminDashboard from "../pages/admin/SuperAdminDashboard";
import UserManagement from "../pages/admin/UserManagement";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute requiredRole="superadmin">
            <SuperAdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/users"
        element={
          <ProtectedRoute requiredRole="superadmin">
            <UserManagement />
          </ProtectedRoute>
        }
      />
      {/* Add other admin routes here */}
    </Routes>
  );
};

// THIS IS THE FIX: Add the default export
export default AdminRoutes;
