"use server";

import type { User, UserHolding, Distribution } from "@/lib/types";

const mockUsers: User[] = [
    { uid: 'mock-user-uid', email: 'user@example.com', name: 'Mock User', role: 'user' },
    { uid: 'mock-admin-uid', email: 'admin@example.com', name: 'Mock Admin', role: 'admin' },
    { uid: 'user-a-uid', email: 'usera@example.com', name: 'User A', role: 'user' },
    { uid: 'user-b-uid', email: 'userb@example.com', name: 'User B', role: 'user' },
    { uid: 'user-c-uid', email: 'userc@example.com', name: 'User C', role: 'user' },
];

const mockHoldings: { [key: string]: UserHolding[] } = {
    'mock-user-uid': [
        { id: 'holding1', farmId: 'farm-rajasthan-solarpark', farmName: 'Rajasthan Solar Park', farmLocation: 'Bhadla, Rajasthan', tokens: 150, imageUrlId: 'farm-rajasthan-solarpark' },
        { id: 'holding2', farmId: 'farm-karnataka-solarpark', farmName: 'Karnataka PV Project', farmLocation: 'Pavagada, Karnataka', tokens: 50, imageUrlId: 'farm-karnataka-solarpark' },
    ],
    'user-a-uid': [
        { id: 'holding3', farmId: 'farm-rajasthan-solarpark', farmName: 'Rajasthan Solar Park', farmLocation: 'Bhadla, Rajasthan', tokens: 300, imageUrlId: 'farm-rajasthan-solarpark' },
    ],
    'user-b-uid': [
         { id: 'holding4', farmId: 'farm-gujarat-solarpark', farmName: 'Gujarat Solar One', farmLocation: 'Charanka, Gujarat', tokens: 500, imageUrlId: 'farm-gujarat-solarpark' },
    ],
    'user-c-uid': [
        { id: 'holding5', farmId: 'farm-karnataka-solarpark', farmName: 'Karnataka PV Project', farmLocation: 'Pavagada, Karnataka', tokens: 100, imageUrlId: 'farm-karnataka-solarpark' },
    ]
};

const mockDistributions: Distribution[] = [
    { id: 'dist1', month: 'June 2024', farmName: 'Rajasthan Solar Park', kwhDistributed: 120.5, creditInr: 482.00, status: 'Completed' },
    { id: 'dist2', month: 'June 2024', farmName: 'Karnataka PV Project', kwhDistributed: 45.2, creditInr: 180.80, status: 'Completed' },
    { id: 'dist3', month: 'May 2024', farmName: 'Rajasthan Solar Park', kwhDistributed: 115.0, creditInr: 460.00, status: 'Completed' },
];

export async function getAllUsers(): Promise<User[]> {
    return Promise.resolve(mockUsers);
}

export async function getUserHoldings(uid: string): Promise<UserHolding[]> {
    return Promise.resolve(mockHoldings[uid] || []);
}

export async function getDistributionHistory(uid: string): Promise<Distribution[]> {
    return Promise.resolve(mockDistributions);
}
