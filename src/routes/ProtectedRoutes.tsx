import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

interface ProtectedRoutesProps {
    children: ReactNode;
    role?: string;
}

export default function ProtectedRoutes({ children, role }: ProtectedRoutesProps) {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

    if (!token) {
        return <Navigate to="/login" />;
    }

    if (role && role !== userRole) {
        return <Navigate to="/login" />;
    }

    return <>{children}</>;
}