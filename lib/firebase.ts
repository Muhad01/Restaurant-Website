import { initializeApp, getApp } from "firebase/app"
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyDyGeLYsLx6b24JX9uQUWTrZX3ET25ZQK4",
  authDomain: "restuarent-dde9b.firebaseapp.com",
  projectId: "restuarent-dde9b",
  storageBucket: "restuarent-dde9b.firebasestorage.app",
  messagingSenderId: "845915487473",
  appId: "1:845915487473:web:b2e6e9fcab5d8baa8a3d50"
};

// Initialize if not already initialized
let app;
try {
  app = getApp();
} catch {
  app = initializeApp(firebaseConfig);
}

// Initialize Firebase services
export const auth = getAuth(app);
// Set persistence to LOCAL to keep user logged in until they explicitly sign out
setPersistence(auth, browserLocalPersistence);
export const db = getFirestore(app);
