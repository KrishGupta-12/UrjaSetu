"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

type Role = 'user' | 'admin' | null;
type AuthState = {
    isAuthenticated: boolean;
    role: Role;
};

type AuthContextType = {
    authState: AuthState;
    login: (role: Role) => void;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [authState, setAuthState] = useState<AuthState>({ isAuthenticated: false, role: null });
    const router = useRouter();

    useEffect(() => {
        // Persist auth state on client-side
        const storedRole = localStorage.getItem('userRole') as Role;
        if (storedRole) {
            setAuthState({ isAuthenticated: true, role: storedRole });
        }
    }, []);

    const login = (role: Role) => {
        if (role) {
            localStorage.setItem('userRole', role);
            setAuthState({ isAuthenticated: true, role });
        }
    };

    const logout = () => {
        localStorage.removeItem('userRole');
        setAuthState({ isAuthenticated: false, role: null });
        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{ authState, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
