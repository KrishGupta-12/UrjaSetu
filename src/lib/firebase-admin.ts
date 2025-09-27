import * as admin from 'firebase-admin';

if (!process.env.FIREBASE_PROJECT_ID) {
  throw new Error('FIREBASE_PROJECT_ID must be set.');
}

if (!admin.apps.length) {
  admin.initializeApp({
    databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`
  });
}

export const auth = admin.auth();
export const db = admin.firestore();

if (!auth || !db) {
  throw new Error(
    'Firebase Admin SDK not initialized. Some features may not work.'
  );
}
