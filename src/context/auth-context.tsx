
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
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            setLoading(true);
            if (firebaseUser) {
                const idToken = await firebaseUser.getIdToken();
                
                const res = await fetch('/api/auth/session', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ idToken }),
                });

                if(res.ok) {
                    let userDoc = await getUser(firebaseUser.uid);
                    
                    if (!userDoc) { 
                        const newUser: User = {
                          uid: firebaseUser.uid,
                          email: firebaseUser.email!,
                          name: firebaseUser.displayName || firebaseUser.email!.split('@')[0],
                          role: 'user', // Default role for Google Sign-in
                        };
                        await createUser(newUser);
                        userDoc = newUser;
                    }

                    if(userDoc) {
                        setAuthState({ isAuthenticated: true, user: userDoc, role: userDoc.role });
                    }
                } else {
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
            const targetPath = authState.role === 'admin' ? '/dashboard/admin' : '/dashboard/user';
            
            // Redirect from public pages if logged in
            if (['/login', '/signup'].includes(pathname)) {
                router.push(targetPath);
            }
            // Redirect from wrong dashboard
            else if (authState.role === 'admin' && !pathname.startsWith('/dashboard/admin')) {
                // allow admins on main site
                if (pathname.startsWith('/dashboard/user')) router.push(targetPath);
            } else if (authState.role === 'user' && pathname.startsWith('/dashboard/admin')) {
                router.push(targetPath);
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [authState.isAuthenticated, authState.role, pathname, loading]);
    
    const login = async (email: string, password: string) => {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = await getUser(userCredential.user.uid);
        if (!user) {
            throw new Error("User data not found.");
        }
        // The onAuthStateChanged listener will handle the global state update.
        // We return the role to the form for immediate redirection.
        return user.role;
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
    };

    const loginWithGoogle = async () => {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
        // onAuthStateChanged will handle the rest
    }

    const logout = async () => {
        setLoading(true);
        await signOut(auth);
        await fetch('/api/auth/session', { method: 'DELETE' });
        setAuthState({ isAuthenticated: false, user: null, role: null });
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
