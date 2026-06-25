// Firebase initialization (client-side)
// Single Firestore v10 CDN initialization exporting `app` and `db`.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

// Firestore / Authentication security rules must be configured in Firebase Console.
// For admin CRUD from the browser, you will need appropriate rules.

const firebaseConfig = {
  apiKey: "AIzaSyDUfVlpO1JXdY_OYiMKxuJoCyfCx-4Ctc0",
  authDomain: "inkglow-fashion.firebaseapp.com",
  projectId: "inkglow-fashion",
  storageBucket: "inkglow-fashion.firebasestorage.app",
  messagingSenderId: "523646757615",
  appId: "1:523646757615:web:a196ed6fe0677670d1891a",
  measurementId: "G-TN7YKP1XL8",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

