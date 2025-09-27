"use server";

import { db } from "@/lib/firebase-admin";
import { collection, getDocs, doc, getDoc, writeBatch, addDoc, updateDoc, deleteDoc, query, where } from "firebase/firestore";
import type { Farm, UserHolding } from "@/lib/types";
import { revalidatePath } from "next/cache";

if (!db) {
  throw new Error("Firestore is not initialized.");
}

const farmsCollection = collection(db, "farms");

export async function getAllFarms(): Promise<Farm[]> {
  const snapshot = await getDocs(farmsCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Farm));
}

export async function getFarmById(id: string): Promise<Farm | null> {
    const docRef = doc(db, "farms", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Farm;
    }
    return null;
}

export async function addFarm(farmData: Omit<Farm, 'id'>): Promise<Farm> {
    const docRef = await addDoc(farmsCollection, farmData);
    revalidatePath("/dashboard/admin/farms");
    revalidatePath("/buy");
    return { id: docRef.id, ...farmData };
}

export async function updateFarm(farm: Farm): Promise<void> {
    const { id, ...farmData } = farm;
    const farmRef = doc(db, "farms", id);
    await updateDoc(farmRef, farmData);
    revalidatePath("/dashboard/admin/farms");
    revalidatePath("/buy");
}

export async function deleteFarm(farmId: string): Promise<void> {
    const farmRef = doc(db, "farms", farmId);
    await deleteDoc(farmRef);
    revalidatePath("/dashboard/admin/farms");
    revalidatePath("/buy");
}

export async function purchaseTokens(userId: string, farmId: string, tokenAmount: number): Promise<void> {
    const farmRef = doc(db, "farms", farmId);
    const userHoldingsCollection = collection(db, "users", userId, "holdings");
    const holdingQuery = query(userHoldingsCollection, where("farmId", "==", farmId));
    
    const batch = writeBatch(db);

    try {
        const farmDoc = await getDoc(farmRef);
        if (!farmDoc.exists()) {
            throw new Error("Farm not found");
        }
        const farmData = farmDoc.data() as Farm;

        if (farmData.availableTokens < tokenAmount) {
            throw new Error("Not enough tokens available");
        }

        const newAvailableTokens = farmData.availableTokens - tokenAmount;
        batch.update(farmRef, { availableTokens: newAvailableTokens });

        const holdingSnapshot = await getDocs(holdingQuery);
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
            const newHoldingRef = doc(userHoldingsCollection);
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
