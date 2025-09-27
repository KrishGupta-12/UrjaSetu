
"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { User } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

// Mock users for demonstration
const MOCK_USERS: { [email: string]: User } = {
  'user@example.com': {
    uid: 'mock-user-uid',
    email: 'user@example.com',
    name: 'Mock User',
    role: 'user',
  },
  'admin@example.com': {
    uid: 'mock-admin-uid',
    email: 'admin@example.com',
    name: 'Mock Admin',
    role: 'admin',
  },
};

type AuthState = {
    isAuthenticated: boolean;
    user: User | null;
    role: 'user' | 'admin' | null;
};

type AuthContextType = {
    authState: AuthState;
    loading: boolean;
    login: (email: string, password: string) => Promise<'user' | 'admin'>;
    signup: (email: string, password: string, name: string, role: 'user' | 'admin') => Promise<void>;
    logout: () => Promise<void>;
    loginWithGoogle: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [authState, setAuthState] = useState<AuthState>({ isAuthenticated: false, user: null, role: null });
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();
    const { toast } = useToast();

    useEffect(() => {
        // In a mock setup, we just check for a flag in localStorage
        try {
            const storedUser = localStorage.getItem('mockUser');
            if (storedUser) {
                const user: User = JSON.parse(storedUser);
                setAuthState({ isAuthenticated: true, user, role: user.role });
            }
        } catch (error) {
            console.error("Failed to parse mock user from localStorage", error);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        if (!loading && authState.isAuthenticated) {
            const targetPath = authState.role === 'admin' ? '/dashboard/admin' : '/dashboard/user';
            
            if (['/login', '/signup'].includes(pathname)) {
                router.push(targetPath);
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [authState.isAuthenticated, authState.role, pathname, loading]);
    
    const login = async (email: string, password: string) => {
        setLoading(true);
        // Mock password check
        if (password !== 'password123') {
             setLoading(false);
            throw new Error("Invalid credentials. Hint: use password 'password123'");
        }

        const user = MOCK_USERS[email];
        if (user) {
            setAuthState({ isAuthenticated: true, user, role: user.role });
            localStorage.setItem('mockUser', JSON.stringify(user));
            setLoading(false);
            return user.role;
        } else {
            setLoading(false);
            throw new Error("User not found. Try 'user@example.com' or 'admin@example.com'.");
        }
    };

    const signup = async (email: string, password: string, name: string, role: 'user' | 'admin') => {
        toast({
            title: "Signup Disabled",
            description: "Signup is disabled in mock mode.",
            variant: "destructive"
        });
        throw new Error("Signup is disabled in mock mode.");
    };

    const loginWithGoogle = async () => {
        toast({
            title: "Google Login Disabled",
            description: "Google login is disabled in mock mode.",
            variant: "destructive"
        });
        throw new Error("Google Login is disabled in mock mode.");
    }

    const logout = async () => {
        setLoading(true);
        setAuthState({ isAuthenticated: false, user: null, role: null });
        localStorage.removeItem('mockUser');
        toast({title: 'Logged Out', description: 'You have been successfully logged out.'});
        router.push('/login');
        setLoading(false);
    };

    return (
        <AuthContext.Provider value={{ authState, loading, login, signup, logout, loginWithGoogle }}>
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
