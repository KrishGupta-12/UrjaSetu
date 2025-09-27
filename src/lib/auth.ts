import { cookies } from 'next/headers';
import type { User } from '@/lib/types';

// This is a server-side utility to get the currently logged-in user.
// It is temporarily disabled for mock authentication.
export async function getCurrentUser(): Promise<User | null> {
  // In mock mode, server-side components don't have user context by default.
  // We can return a default mock user if needed for specific components.
  // For now, returning null as most auth is handled client-side in this mock setup.
  return Promise.resolve(null);
}
