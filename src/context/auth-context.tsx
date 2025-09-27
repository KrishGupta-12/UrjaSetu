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
                          role: 'user', 
                        };
                        await createUser(newUser);
                        userDoc = await getUser(firebaseUser.uid);
                    }

                    if(userDoc) {
                        const newAuthState = { isAuthenticated: true, user: userDoc, role: userDoc.role };
                        setAuthState(newAuthState);
                        
                        const targetPath = newAuthState.role === 'admin' ? '/dashboard/admin' : '/dashboard/user';
                        router.push(targetPath);
                    }
                }

            } else {
                await fetch('/api/auth/session', { method: 'DELETE' });
                setAuthState({ isAuthenticated: false, user: null, role: null });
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
