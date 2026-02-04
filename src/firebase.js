// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// --- PASTE YOUR CONFIG FROM FIREBASE CONSOLE HERE ---
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBVKdrdYsRyVjbqgCreAZbt_4fJO_2Zf_Y",
  authDomain: "dear-thoughts-app.firebaseapp.com",
  projectId: "dear-thoughts-app",
  storageBucket: "dear-thoughts-app.firebasestorage.app",
  messagingSenderId: "737699285871",
  appId: "1:737699285871:web:609a2d2a424701c171369a",
  measurementId: "G-F4ERY4Y0CN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// --- EXPORTS (This is what was missing) ---
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);