"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { 
    onAuthStateChanged,
    signOut,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    User as FirebaseUser,
} from 'firebase/auth';
import type { User } from '@/lib/types';
import { createUser, getUser } from '@/services/userService';
import { useToast } from '@/hooks/use-toast';


type AuthState = {
    isAuthenticated: boolean;
    user: User | null;
    role: 'user' | 'admin' | null;
};

type AuthContextType = {
    authState: AuthState;
    loading: boolean;
    login: (email: string, password: string) => Promise<FirebaseUser>;
    signup: (email: string, password: string, name: string, role: 'user' | 'admin') => Promise<FirebaseUser>;
    logout: () => Promise<void>;
    loginWithGoogle: () => Promise<FirebaseUser>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [authState, setAuthState] = useState<AuthState>({ isAuthenticated: false, user: null, role: null });
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();
    const { toast } = useToast();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            setLoading(true);
            if (firebaseUser) {
                const idToken = await firebaseUser.getIdToken();
                // Create session cookie
                await fetch('/api/auth/session', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ idToken }),
                });
                
                let userDoc = await getUser(firebaseUser.uid);
                
                if (!userDoc) { // New user via Google Sign In or first time login after manual creation
                    const newUser: User = {
                      uid: firebaseUser.uid,
                      email: firebaseUser.email!,
                      name: firebaseUser.displayName || firebaseUser.email!.split('@')[0],
                      role: 'user', // Default role for Google sign-in
                    };
                    await createUser(newUser);
                    userDoc = await getUser(firebaseUser.uid);
                }

                if(userDoc) {
                    setAuthState({ isAuthenticated: true, user: userDoc, role: userDoc.role });
                    // Explicitly redirect if on login/signup page or at the root
                    if(pathname.startsWith('/login') || pathname.startsWith('/signup') || pathname === '/') {
                        router.push(userDoc.role === 'admin' ? '/dashboard/admin' : '/dashboard/user');
                    }
                } else {
                    // This case should ideally not be hit if user creation is robust
                    await fetch('/api/auth/session', { method: 'DELETE' });
                    setAuthState({ isAuthenticated: false, user: null, role: null });
                }

            } else {
                setAuthState({ isAuthenticated: false, user: null, role: null });
                await fetch('/api/auth/session', { method: 'DELETE' });
            }
            setLoading(false);
        });

        return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    
    const login = async (email: string, password: string) => {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        // onAuthStateChanged will handle the rest
        return userCredential.user;
    };

    const signup = async (email: string, password: string, name: string, role: 'user' | 'admin') => {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const firebaseUser = userCredential.user;
        const newUser: User = {
            uid: firebaseUser.uid,
            email: firebaseUser.email!,
            name: name,
            role: role,
        };
        await createUser(newUser);
        // Auth state will be updated by onAuthStateChanged
        return firebaseUser;
    };

    const loginWithGoogle = async () => {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        // onAuthStateChanged will handle the rest
        return result.user;
    }

    const logout = async () => {
        await signOut(auth);
        // The onAuthStateChanged listener will handle clearing state and session cookies
        toast({title: 'Logged Out', description: 'You have been successfully logged out.'});
        router.push('/login');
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
