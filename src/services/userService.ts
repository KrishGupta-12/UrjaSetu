"use server";

import { db } from "@/lib/firebase";
import { doc, setDoc, getDoc, collection, getDocs, writeBatch } from "firebase/firestore";
import type { User, UserHolding, Distribution, Farm } from "@/lib/types";

export async function createUser(user: User): Promise<void> {
    const userRef = doc(db, "users", user.uid);
    // Check if user already exists before creating to avoid overwriting role on Google sign-in
    const userSnap = await getDoc(userRef);
    if (!userSnap.exists()) {
        await setDoc(userRef, {
            uid: user.uid,
            email: user.email,
            name: user.name || user.email,
            role: user.role || 'user',
        });
        
        // Only create initial data for 'user' roles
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

    // Dummy Holding
    const holdingsCollection = collection(db, "users", uid, "holdings");
    const newHoldingRef = doc(holdingsCollection);
    const holdingData: UserHolding = {
        farmId: "karnataka-solarpark",
        farmName: "Pavagada Solar Park",
        farmLocation: "Karnataka",
        tokens: 150,
        imageUrlId: "farm-karnataka-solarpark",
    };
    batch.set(newHoldingRef, holdingData);
    
    // Dummy Distribution History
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

async function populateInitialFarms() {
    const farmsCollection = collection(db, "farms");
    const snapshot = await getDocs(farmsCollection);
    if (snapshot.empty) {
        console.log("No farms found, populating initial data...");
        const initialFarms: Omit<Farm, 'id'>[] = [
            {
                name: "Bhadla Solar Park",
                location: "Rajasthan",
                capacityMw: 2245,
                totalTokens: 100000,
                availableTokens: 75000,
                pricePerToken: 5500,
                imageUrlId: "farm-rajasthan-solarpark",
            },
            {
                name: "Pavagada Solar Park",
                location: "Karnataka",
                capacityMw: 2050,
                totalTokens: 80000,
                availableTokens: 25000,
                pricePerToken: 5200,
                imageUrlId: "farm-karnataka-solarpark",
            },
            {
                name: "Charanka Solar Park",
                location: "Gujarat",
                capacityMw: 790,
                totalTokens: 50000,
                availableTokens: 50000,
                pricePerToken: 4800,
                imageUrlId: "farm-gujarat-solarpark",
            }
        ];

        const batch = writeBatch(db);
        initialFarms.forEach(farm => {
             // Let Firestore generate the ID by using collection.doc()
            const docRef = doc(farmsCollection, farm.imageUrlId.replace('farm-', ''));
            batch.set(docRef, farm);
        });
        await batch.commit();
        console.log("Initial farms populated.");
    }
}

// Run this on server start
populateInitialFarms();
