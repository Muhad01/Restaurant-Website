// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDyGeLYsLx6b24JX9uQUWTrZX3ET25ZQK4",
    authDomain: "restuarent-dde9b.firebaseapp.com",
    projectId: "restuarent-dde9b",
    storageBucket: "restuarent-dde9b.firebasestorage.app",
    messagingSenderId: "845915487473",
    appId: "1:845915487473:web:b2e6e9fcab5d8baa8a3d50"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };