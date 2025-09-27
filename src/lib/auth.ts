import { cookies } from 'next/headers';
import { getUser } from '@/services/userService';
import type { User } from '@/lib/types';
import { auth } from '@/lib/firebase-admin';

// This is a server-side utility to get the currently logged-in user.
export async function getCurrentUser(): Promise<User | null> {
  const sessionCookie = cookies().get('session')?.value || '';

  if (!sessionCookie) {
    return null;
  }

  try {
    const decodedClaims = await auth.verifySessionCookie(sessionCookie, true);
    const user = await getUser(decodedClaims.uid);
    return user;
  } catch (error) {
    console.error("Error verifying session cookie:", error);
    return null;
  }
}
