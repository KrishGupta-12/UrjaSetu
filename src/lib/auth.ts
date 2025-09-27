import { cookies } from 'next/headers';
import type { User } from '@/lib/types';

// This is a server-side utility to get the currently logged-in user.
// It is temporarily disabled for mock authentication.
export async function getCurrentUser(): Promise<User | null> {
  // In mock mode, we can retrieve the user from where we stored it.
  // Since this is a server component, we can't use localStorage.
  // For this mock setup, we will check a cookie if available,
  // but for most cases, we'll return a default user for demonstration.
  const cookieStore = cookies();
  const userCookie = cookieStore.get('mockUser');

  try {
    if (userCookie) {
      return JSON.parse(userCookie.value) as User;
    }
  } catch (e) {
    // Malformed cookie
  }

  // To allow server components like user dashboard to render, return a default mock user.
  // This logic should be more robust in a real app, maybe based on a specific cookie
  // that we can't set from the client `localStorage`.
  // For now, defaulting to a specific user for predictability in server components.
  return Promise.resolve({
    uid: 'mock-user-uid',
    email: 'user@example.com',
    name: 'Mock User',
    role: 'user',
  });
}
