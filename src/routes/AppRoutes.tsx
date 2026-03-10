import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import AdminDashboard from "../pages/AdminDashboard";
import UserDashboard from "../pages/UserDashboard";

import ProtectedRoute from "./ProtectedRoutes";

export default function AppRoutes() {
    return (
        <Routes>

            {/* Login */}
            <Route path="/login" element={<Login />} />

            {/* Register */}
            <Route path="/register" element={<Register />} />

            {/* Redirect root to login */}
            <Route path="/" element={<Navigate to="/login" />} />

            {/* Admin Route */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute role="admin">
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />

            {/* User Route */}
            <Route
                path="/user"
                element={
                    <ProtectedRoute role="user">
                        <UserDashboard />
                    </ProtectedRoute>
                }
            />

            {/* Catch unknown routes */}
            <Route path="*" element={<Navigate to="/login" />} />

        </Routes>
    );
}