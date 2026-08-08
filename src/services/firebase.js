import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase Configuration via environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDemoKeyMockForBiteBoxFoodDelivery",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "bitebox-food-demo.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "bitebox-food-demo",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "bitebox-food-demo.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "109823471029",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:109823471029:web:a1b2c3d4e5f6g7h8",
};

// Initialize Firebase with fallback tolerance
let app = null;
let auth = null;
let db = null;

try {
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  auth = getAuth(app);
  db = getFirestore(app);
} catch (error) {
  console.info("Firebase running in demo mode with LocalStorage fallback.", error?.message);
}

export { app, auth, db, firebaseConfig };
