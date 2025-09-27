"use server";

// IMPORTANT: This file is using a temporarily disabled database connection.
// All functions will fail or return mock data until live Firebase is reconnected.
import { db } from "@/lib/firebase-admin";
import type { User, UserHolding, Distribution } from "@/lib/types";

const usersCollection = db ? db.collection('users') : null;

// Mock Data
const mockHoldings: UserHolding[] = [
    { id: 'holding1', farmId: 'farm-rajasthan-solarpark', farmName: 'Rajasthan Solar Park', farmLocation: 'Bhadla, Rajasthan', tokens: 150, imageUrlId: 'farm-rajasthan-solarpark' },
    { id: 'holding2', farmId: 'farm-karnataka-solarpark', farmName: 'Karnataka PV Project', farmLocation: 'Pavagada, Karnataka', tokens: 50, imageUrlId: 'farm-karnataka-solarpark' },
];

const mockDistributions: Distribution[] = [
    { id: 'dist1', month: 'June 2024', farmName: 'Rajasthan Solar Park', kwhDistributed: 120.5, creditInr: 482.00, status: 'Completed' },
    { id: 'dist2', month: 'June 2024', farmName: 'Karnataka PV Project', kwhDistributed: 45.2, creditInr: 180.80, status: 'Completed' },
    { id: 'dist3', month: 'May 2024', farmName: 'Rajasthan Solar Park', kwhDistributed: 115.0, creditInr: 460.00, status: 'Completed' },
];

export async function createUser(user: User): Promise<void> {
    if (!usersCollection) {
        console.log("Mock createUser called for:", user.email);
        return;
    }
    const userRef = usersCollection.doc(user.uid);
    await userRef.set({
        uid: user.uid,
        email: user.email,
        name: user.name || user.email,
        role: user.role || 'user',
    });
}

export async function getUser(uid: string): Promise<User | null> {
    if (uid === 'mock-user-uid') return { uid: 'mock-user-uid', email: 'user@example.com', name: 'Mock User', role: 'user' };
    if (uid === 'mock-admin-uid') return { uid: 'mock-admin-uid', email: 'admin@example.com', name: 'Mock Admin', role: 'admin' };

    if (!usersCollection) return null;
    
    const userRef = usersCollection.doc(uid);
    const userSnap = await userRef.get();
    if (userSnap.exists) {
        return userSnap.data() as User;
    }
    return null;
}

export async function getUserHoldings(uid: string): Promise<UserHolding[]> {
    if (!usersCollection) return mockHoldings;
    const holdingsCollection = usersCollection.doc(uid).collection("holdings");
    const snapshot = await holdingsCollection.get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserHolding));
}

export async function getDistributionHistory(uid: string): Promise<Distribution[]> {
    if (!usersCollection) return mockDistributions;
    const historyCollection = usersCollection.doc(uid).collection("distributions");
    const snapshot = await historyCollection.get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Distribution));
}
