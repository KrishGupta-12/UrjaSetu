"use server";

import { db } from "@/lib/firebase-admin";
import { doc, setDoc, getDoc, collection, getDocs } from "firebase/firestore";
import type { User, UserHolding, Distribution } from "@/lib/types";

if (!db) {
  throw new Error("Firestore is not initialized.");
}

export async function createUser(user: User): Promise<void> {
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        name: user.name || user.email,
        role: user.role || 'user',
    });
}

export async function getUser(uid: string): Promise<User | null> {
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
        return userSnap.data() as User;
    }
    return null;
}

export async function getUserHoldings(uid: string): Promise<UserHolding[]> {
    const holdingsCollection = collection(db, "users", uid, "holdings");
    const snapshot = await getDocs(holdingsCollection);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserHolding));
}

export async function getDistributionHistory(uid: string): Promise<Distribution[]> {
    const historyCollection = collection(db, "users", uid, "distributions");
    const snapshot = await getDocs(historyCollection);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Distribution));
}
