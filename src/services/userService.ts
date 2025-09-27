"use server";

import type { User, UserHolding, Distribution, Transaction } from "@/lib/types";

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

const mockTransactions: Transaction[] = [
    { id: 'txn1', date: '2024-07-10', type: 'Purchase', farmName: 'Rajasthan Solar Park', tokens: 50, pricePerToken: 5500, totalAmount: 275000, status: 'Completed' },
    { id: 'txn2', date: '2024-07-05', type: 'Purchase', farmName: 'Karnataka PV Project', tokens: 20, pricePerToken: 5200, totalAmount: 104000, status: 'Completed' },
    { id: 'txn3', date: '2024-06-20', type: 'Purchase', farmName: 'Rajasthan Solar Park', tokens: 100, pricePerToken: 5450, totalAmount: 545000, status: 'Completed' },
    { id: 'txn4', date: '2024-06-15', type: 'Purchase', farmName: 'Gujarat Solar One', tokens: 30, pricePerToken: 4800, totalAmount: 144000, status: 'Failed' },
    { id: 'txn5', date: '2024-06-01', type: 'Purchase', farmName: 'Karnataka PV Project', tokens: 30, pricePerToken: 5100, totalAmount: 153000, status: 'Completed' },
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

export async function getTransactionHistory(uid: string): Promise<Transaction[]> {
    return Promise.resolve(mockTransactions);
}
