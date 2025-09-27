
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
                
                // First, try to create a server session
                const res = await fetch('/api/auth/session', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ idToken }),
                });

                if(res.ok) {
                    let userDoc = await getUser(firebaseUser.uid);
                    
                    // Handle new users from Google sign-in
                    if (!userDoc) { 
                        const newUser: User = {
                          uid: firebaseUser.uid,
                          email: firebaseUser.email!,
                          name: firebaseUser.displayName || firebaseUser.email!.split('@')[0],
                          role: 'user', // Default role for Google Sign-in
                        };
                        await createUser(newUser);
                        userDoc = newUser; // Use the newly created user object
                    }

                    if(userDoc) {
                        setAuthState({ isAuthenticated: true, user: userDoc, role: userDoc.role });
                    }
                } else {
                    // Session creation failed, so log out
                    await signOut(auth);
                    setAuthState({ isAuthenticated: false, user: null, role: null });
                }

            } else {
                setAuthState({ isAuthenticated: false, user: null, role: null });
            }
            setLoading(false);
        });

        return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (!loading && authState.isAuthenticated) {
            const publicRoutes = ['/login', '/signup'];
            if (publicRoutes.includes(pathname)) {
                 const targetPath = authState.role === 'admin' ? '/dashboard/admin' : '/dashboard/user';
                 router.push(targetPath);
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [authState, loading, pathname]);
    
    const login = async (email: string, password: string) => {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        // onAuthStateChanged will handle state update and redirect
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
        // onAuthStateChanged will handle state update and redirect
        return firebaseUser;
    };

    const loginWithGoogle = async () => {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        // onAuthStateChanged will handle the rest
        return result.user;
    }

    const logout = async () => {
        setLoading(true);
        await signOut(auth);
        await fetch('/api/auth/session', { method: 'DELETE' });
        // State will be updated by onAuthStateChanged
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
