import * as admin from 'firebase-admin';

if (!process.env.FIREBASE_PROJECT_ID) {
  // This is the only variable we absolutely need to check for this method.
  // The rest are picked up automatically by the ADC.
  throw new Error('FIREBASE_PROJECT_ID must be set.');
}

if (!admin.apps.length) {
  // Initialize without arguments to use Application Default Credentials
  admin.initializeApp();
}

export const auth = admin.auth();
export const db = admin.firestore();

if (!auth || !db) {
  throw new Error(
    'Firebase Admin SDK not initialized. Some features may not work.'
  );
}
