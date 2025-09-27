export type UserHolding = {
  id?: string;
  farmId: string;
  farmName: string;
  farmLocation: string;
  tokens: number;
  imageUrlId: string;
};

export type Distribution = {
  id: string;
  month: string;
  farmName:string;
  kwhDistributed: number;
  creditInr: number;
  status: 'Completed' | 'Pending' | 'Failed';
};

export type Farm = {
    id: string;
    name: string;
    location: string;
    capacityMw: number;
    totalTokens: number;
    availableTokens: number;
    pricePerToken: number;
    imageUrlId: string;
};

export type User = {
    uid: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
};

export type Transaction = {
  id: string;
  date: string;
  type: 'Purchase' | 'Sale';
  farmName: string;
  tokens: number;
  pricePerToken: number;
  totalAmount: number;
  status: 'Completed' | 'Pending' | 'Failed';
};
