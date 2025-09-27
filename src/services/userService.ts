"use server";

import { db } from "@/lib/firebase-admin";
import type { User, UserHolding, Distribution } from "@/lib/types";

if (!db) {
  throw new Error("Firestore is not initialized.");
}

const usersCollection = db.collection('users');

export async function createUser(user: User): Promise<void> {
    const userRef = usersCollection.doc(user.uid);
    await userRef.set({
        uid: user.uid,
        email: user.email,
        name: user.name || user.email,
        role: user.role || 'user',
    });
}

export async function getUser(uid: string): Promise<User | null> {
    const userRef = usersCollection.doc(uid);
    const userSnap = await userRef.get();
    if (userSnap.exists) {
        return userSnap.data() as User;
    }
    return null;
}

export async function getUserHoldings(uid: string): Promise<UserHolding[]> {
    const holdingsCollection = usersCollection.doc(uid).collection("holdings");
    const snapshot = await holdingsCollection.get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserHolding));
}

export async function getDistributionHistory(uid: string): Promise<Distribution[]> {
    const historyCollection = usersCollection.doc(uid).collection("distributions");
    const snapshot = await historyCollection.get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Distribution));
}
