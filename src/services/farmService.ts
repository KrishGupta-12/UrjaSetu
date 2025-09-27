"use server";

import { db } from "@/lib/firebase-admin";
import type { Farm, UserHolding } from "@/lib/types";
import { revalidatePath } from "next/cache";

if (!db) {
  throw new Error("Firestore is not initialized.");
}

const farmsCollection = db.collection("farms");

export async function getAllFarms(): Promise<Farm[]> {
  const snapshot = await farmsCollection.get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Farm));
}

export async function getFarmById(id: string): Promise<Farm | null> {
    const docRef = farmsCollection.doc(id);
    const docSnap = await docRef.get();
    if (docSnap.exists) {
        return { id: docSnap.id, ...docSnap.data() } as Farm;
    }
    return null;
}

export async function addFarm(farmData: Omit<Farm, 'id'>): Promise<Farm> {
    const docRef = await farmsCollection.add(farmData);
    revalidatePath("/dashboard/admin/farms");
    revalidatePath("/buy");
    return { id: docRef.id, ...farmData };
}

export async function updateFarm(farm: Farm): Promise<void> {
    const { id, ...farmData } = farm;
    const farmRef = farmsCollection.doc(id);
    await farmRef.update(farmData);
    revalidatePath("/dashboard/admin/farms");
    revalidatePath("/buy");
}

export async function deleteFarm(farmId: string): Promise<void> {
    const farmRef = farmsCollection.doc(farmId);
    await farmRef.delete();
    revalidatePath("/dashboard/admin/farms");
    revalidatePath("/buy");
}

export async function purchaseTokens(userId: string, farmId: string, tokenAmount: number): Promise<void> {
    const farmRef = farmsCollection.doc(farmId);
    const userHoldingsCollection = db.collection("users").doc(userId).collection("holdings");
    const holdingQuery = userHoldingsCollection.where("farmId", "==", farmId);
    
    const batch = db.batch();

    try {
        const farmDoc = await farmRef.get();
        if (!farmDoc.exists) {
            throw new Error("Farm not found");
        }
        const farmData = farmDoc.data() as Farm;

        if (farmData.availableTokens < tokenAmount) {
            throw new Error("Not enough tokens available");
        }

        const newAvailableTokens = farmData.availableTokens - tokenAmount;
        batch.update(farmRef, { availableTokens: newAvailableTokens });

        const holdingSnapshot = await holdingQuery.get();
        if (holdingSnapshot.empty) {
            const farmInfo = await getFarmById(farmId);
            if(!farmInfo) throw new Error("Farm not found");

            const newHolding: Omit<UserHolding, 'id'> = {
                farmId,
                tokens: tokenAmount,
                farmName: farmInfo.name,
                farmLocation: farmInfo.location,
                imageUrlId: farmInfo.imageUrlId,
            };
            const newHoldingRef = userHoldingsCollection.doc();
            batch.set(newHoldingRef, newHolding);
        } else {
            const holdingDoc = holdingSnapshot.docs[0];
            const newTokens = holdingDoc.data().tokens + tokenAmount;
            batch.update(holdingDoc.ref, { tokens: newTokens });
        }
        
        await batch.commit();

        revalidatePath('/dashboard/user');
        revalidatePath('/buy');

    } catch (error) {
        console.error("Token purchase failed: ", error);
        throw new Error("Failed to purchase tokens.");
    }
}
