"use server";

// IMPORTANT: This file is using a temporarily disabled database connection.
// All functions will fail until live Firebase is reconnected.
import { db } from "@/lib/firebase-admin";
import type { Farm, UserHolding } from "@/lib/types";
import { revalidatePath } from "next/cache";

const farmsCollection = db ? db.collection("farms") : null;

const mockFarms: Farm[] = [
    {
      "id": "farm-rajasthan-solarpark",
      "name": "Rajasthan Solar Park",
      "location": "Bhadla, Rajasthan",
      "capacityMw": 2245,
      "totalTokens": 50000,
      "availableTokens": 25000,
      "pricePerToken": 5500,
      "imageUrlId": "farm-rajasthan-solarpark"
    },
    {
      "id": "farm-gujarat-solarpark",
      "name": "Gujarat Solar One",
      "location": "Charanka, Gujarat",
      "capacityMw": 790,
      "totalTokens": 20000,
      "availableTokens": 12000,
      "pricePerToken": 4800,
      "imageUrlId": "farm-gujarat-solarpark"
    },
    {
      "id": "farm-karnataka-solarpark",
      "name": "Karnataka PV Project",
      "location": "Pavagada, Karnataka",
      "capacityMw": 2050,
      "totalTokens": 45000,
      "availableTokens": 5000,
      "pricePerToken": 5200,
      "imageUrlId": "farm-karnataka-solarpark"
    }
];

export async function getAllFarms(): Promise<Farm[]> {
  if (!farmsCollection) return mockFarms;
  const snapshot = await farmsCollection.get();
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Farm));
}

export async function getFarmById(id: string): Promise<Farm | null> {
    if (!farmsCollection) return mockFarms.find(f => f.id === id) || null;
    const docRef = farmsCollection.doc(id);
    const docSnap = await docRef.get();
    if (docSnap.exists) {
        return { id: docSnap.id, ...docSnap.data() } as Farm;
    }
    return null;
}

export async function addFarm(farmData: Omit<Farm, 'id'>): Promise<Farm> {
    if (!farmsCollection) {
        console.log("Mock addFarm called");
        const newFarm = { id: `mock-farm-${Date.now()}`, ...farmData};
        mockFarms.push(newFarm);
        return newFarm;
    };
    const docRef = await farmsCollection.add(farmData);
    revalidatePath("/dashboard/admin/farms");
    revalidatePath("/buy");
    return { id: docRef.id, ...farmData };
}

export async function updateFarm(farm: Farm): Promise<void> {
    if (!farmsCollection) {
        console.log("Mock updateFarm called for", farm.id);
        const index = mockFarms.findIndex(f => f.id === farm.id);
        if (index > -1) {
            mockFarms[index] = farm;
        }
        return;
    }
    const { id, ...farmData } = farm;
    const farmRef = farmsCollection.doc(id);
    await farmRef.update(farmData);
    revalidatePath("/dashboard/admin/farms");
    revalidatePath("/buy");
}

export async function deleteFarm(farmId: string): Promise<void> {
    if (!farmsCollection) {
        console.log("Mock deleteFarm called for", farmId);
        const index = mockFarms.findIndex(f => f.id === farmId);
        if (index > -1) {
            mockFarms.splice(index, 1);
        }
        return;
    }
    const farmRef = farmsCollection.doc(farmId);
    await farmRef.delete();
    revalidatePath("/dashboard/admin/farms");
    revalidatePath("/buy");
}

export async function purchaseTokens(userId: string, farmId: string, tokenAmount: number): Promise<void> {
    if (!farmsCollection) {
        console.log(`Mock purchase of ${tokenAmount} tokens for farm ${farmId} by user ${userId}`);
        const farm = mockFarms.find(f => f.id === farmId);
        if (farm) {
            if (farm.availableTokens < tokenAmount) {
                throw new Error("Not enough tokens available in mock data");
            }
            farm.availableTokens -= tokenAmount;
        }
         // In a real mock, you'd update a mock user's holdings here.
        revalidatePath('/dashboard/user');
        revalidatePath('/buy');
        return;
    }
    
    const farmRef = farmsCollection.doc(farmId);
    const userHoldingsCollection = db.collection("users").doc(userId).collection("holdings");
    
    await db.runTransaction(async (transaction) => {
        const farmDoc = await transaction.get(farmRef);
        if (!farmDoc.exists) {
            throw new Error("Farm not found");
        }
        const farmData = farmDoc.data() as Farm;

        if (farmData.availableTokens < tokenAmount) {
            throw new Error("Not enough tokens available");
        }

        const newAvailableTokens = farmData.availableTokens - tokenAmount;
        transaction.update(farmRef, { availableTokens: newAvailableTokens });

        const holdingQuery = userHoldingsCollection.where("farmId", "==", farmId);
        const holdingSnapshot = await transaction.get(holdingQuery);

        if (holdingSnapshot.empty) {
            const newHolding: Omit<UserHolding, 'id'> = {
                farmId,
                tokens: tokenAmount,
                farmName: farmData.name,
                farmLocation: farmData.location,
                imageUrlId: farmData.imageUrlId,
            };
            const newHoldingRef = userHoldingsCollection.doc();
            transaction.set(newHoldingRef, newHolding);
        } else {
            const holdingDoc = holdingSnapshot.docs[0];
            const newTokens = holdingDoc.data().tokens + tokenAmount;
            transaction.update(holdingDoc.ref, { tokens: newTokens });
        }
    });

    revalidatePath('/dashboard/user');
    revalidatePath('/buy');
}
