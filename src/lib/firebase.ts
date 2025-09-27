// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-7279365295-a9230",
  "appId": "1:771706231283:web:225e952008d487cbd71a86",
  "apiKey": "AIzaSyCONNfVIh9C0PITgw4op7TMblIu0d0SUEo",
  "authDomain": "studio-7279365295-a9230.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "771706231283"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
