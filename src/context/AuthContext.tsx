import { createContext, useContext, useState, type ReactNode } from "react"
import type { roleType } from "../types"



type AuthContextProps = {
    role: roleType | null,
    login: (newRole: roleType, remember: boolean) => void,
    logout: () => void,
}

type AuthProviderProps = {
    children: ReactNode
}

const AuthContext = createContext<AuthContextProps | null>(null)



const STORAGE_KEY = 'testing-system-role'

function getSavedRole() {
    const savedRole = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY)
    return savedRole ? savedRole as roleType : null
    // спорный as roleType

}

export function AuthProvider({ children }: AuthProviderProps) {
    const [role, setRole] = useState<roleType | null>(getSavedRole)

    function login(newRole: roleType, remember: boolean) {
        const storage = remember ? localStorage : sessionStorage
        storage.setItem(STORAGE_KEY, newRole)
        setRole(newRole)
    }

    function logout() {
        localStorage.removeItem(STORAGE_KEY)
        sessionStorage.removeItem(STORAGE_KEY)
        setRole(null)
    }

    return (
        <AuthContext.Provider value={{ role, login, logout }}>
            {children}
        </AuthContext.Provider>
    )

}

export function useAuth() {
        const context = useContext(AuthContext)

        if (!context) {
            throw new Error('useAuth должен использоваться внутри AuthProvider')
        }
        return context
    }