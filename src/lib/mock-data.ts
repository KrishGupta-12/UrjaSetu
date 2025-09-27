import type { Holding, Distribution, Farm } from './types';

export const userHoldings: Holding[] = [
  {
    farmId: 'RJSOLAR01',
    farmName: 'Rajasthan Solar Park',
    farmLocation: 'Bhadla, Rajasthan',
    tokens: 150,
    totalTokens: 10000,
    imageUrlId: 'farm-rajasthan-solarpark',
  },
  {
    farmId: 'GJSOLAR01',
    farmName: 'Gujarat Solar One',
    farmLocation: 'Charanka, Gujarat',
    tokens: 75,
    totalTokens: 5000,
    imageUrlId: 'farm-gujarat-solarpark',
  },
];

export const distributionHistory: Distribution[] = [
    { id: 'D001', month: 'July 2024', farmName: 'Rajasthan Solar Park', kwhDistributed: 22.5, creditInr: 90, status: 'Completed' },
    { id: 'D002', month: 'July 2024', farmName: 'Gujarat Solar One', kwhDistributed: 11.2, creditInr: 44.80, status: 'Completed' },
    { id: 'D003', month: 'June 2024', farmName: 'Rajasthan Solar Park', kwhDistributed: 21.8, creditInr: 87.20, status: 'Completed' },
    { id: 'D004', month: 'June 2024', farmName: 'Gujarat Solar One', kwhDistributed: 10.5, creditInr: 42.00, status: 'Completed' },
    { id: 'D005', month: 'May 2024', farmName: 'Rajasthan Solar Park', kwhDistributed: 25.1, creditInr: 100.40, status: 'Completed' },
];

export const allFarms: Farm[] = [
    {
        id: 'RJSOLAR01',
        name: 'Rajasthan Solar Park',
        location: 'Bhadla, Rajasthan',
        capacityMw: 2245,
        totalTokens: 10000,
        availableTokens: 2500,
        pricePerToken: 5000,
        imageUrlId: 'farm-rajasthan-solarpark',
    },
    {
        id: 'GJSOLAR01',
        name: 'Gujarat Solar One',
        location: 'Charanka, Gujarat',
        capacityMw: 790,
        totalTokens: 5000,
        availableTokens: 1200,
        pricePerToken: 4500,
        imageUrlId: 'farm-gujarat-solarpark',
    },
    {
        id: 'KASOLAR01',
        name: 'Karnataka PV Project',
        location: 'Pavagada, Karnataka',
        capacityMw: 2050,
        totalTokens: 12000,
        availableTokens: 5000,
        pricePerToken: 5200,
        imageUrlId: 'farm-karnataka-solarpark',
    },
];
