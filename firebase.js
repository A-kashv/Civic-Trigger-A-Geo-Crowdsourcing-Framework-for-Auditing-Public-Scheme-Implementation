// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCKA1F4opU43_QZI90lWIMoaJyz9D54Pvs",
  authDomain: "civictrigger-efd1e.firebaseapp.com",
  projectId: "civictrigger-efd1e",
  storageBucket: "civictrigger-efd1e.firebasestorage.app",
  messagingSenderId: "25888138361",
  appId: "1:25888138361:web:10ac32bb42d49e7cdaa0a8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

