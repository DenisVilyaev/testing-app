import { Navigate, Outlet, } from "react-router";
import type { roleType } from "../types";
import { useAuth } from "../context/AuthContext";

type ProtectedRouteProps = {
    isChecking: boolean,
    allowedRole: roleType,
}

export function ProtectedRoute({isChecking, allowedRole}: ProtectedRouteProps) {
    const { role } = useAuth()
    
    if (isChecking) {
        return <h2>проверка пользователя</h2>
    }

    if (!role) {
        return <Navigate to="/login" replace/>
    }

    if (role !== allowedRole) {
        return <Navigate to={`${role}/tests`} replace/>
    }
    
    return <Outlet />

}