import { Navigate, Outlet, } from "react-router";
import type { roleType } from "../types";

type ProtectedRouteProps = {
    isChecking: boolean,
    role: roleType | null,
    allowedRole: roleType,
}

export function ProtectedRoute({isChecking, role, allowedRole}: ProtectedRouteProps) {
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