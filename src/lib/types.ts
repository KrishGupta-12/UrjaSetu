export type Holding = {
  farmId: string;
  farmName: string;
  farmLocation: string;
  tokens: number;
  totalTokens: number;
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
    id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
    totalTokens: number;
};
