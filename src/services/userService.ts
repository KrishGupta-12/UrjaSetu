"use server";

import { db } from "@/lib/firebase";
import { doc, setDoc, getDoc, collection, getDocs, writeBatch, query, where } from "firebase/firestore";
import type { User, UserHolding, Distribution, Farm } from "@/lib/types";

export async function createUser(user: User): Promise<void> {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);
    if (!userSnap.exists()) {
        await setDoc(userRef, {
            uid: user.uid,
            email: user.email,
            name: user.name || user.email,
            role: user.role || 'user',
        });
        
        if ((user.role || 'user') === 'user') {
            await createInitialUserData(user.uid);
        }
    }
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


async function createInitialUserData(uid: string) {
    const batch = writeBatch(db);

    const holdingsCollection = collection(db, "users", uid, "holdings");
    const newHoldingRef = doc(holdingsCollection);
    const holdingData: UserHolding = {
        farmId: "pavagada-solarpark",
        farmName: "Pavagada Solar Park",
        farmLocation: "Karnataka",
        tokens: 150,
        imageUrlId: "farm-karnataka-solarpark",
    };
    batch.set(newHoldingRef, holdingData);
    
    const distCollection = collection(db, "users", uid, "distributions");
    const dist1Ref = doc(distCollection);
    const dist2Ref = doc(distCollection);

    const dist1: Omit<Distribution, 'id'> = {
        month: "July 2024",
        farmName: "Pavagada Solar Park",
        kwhDistributed: 12.5,
        creditInr: 50.00,
        status: "Completed",
    };
     const dist2: Omit<Distribution, 'id'> = {
        month: "June 2024",
        farmName: "Pavagada Solar Park",
        kwhDistributed: 11.8,
        creditInr: 47.20,
        status: "Completed",
    };
    batch.set(dist1Ref, dist1);
    batch.set(dist2Ref, dist2);

    await batch.commit();
}
