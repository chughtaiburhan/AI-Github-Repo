// lib/firebase.ts
import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, GithubAuthProvider } from "firebase/auth";
import { getAnalytics, Analytics } from "firebase/analytics";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDi0FqCjQHlkO9z2x9uyK2w9EjXxs2ogU4",
  authDomain: "ai-gitter.firebaseapp.com",
  projectId: "ai-gitter",
  storageBucket: "ai-gitter.firebasestorage.app",
  messagingSenderId: "842019328652",
  appId: "1:842019328652:web:add9f9f9d9f99cc8e661a9",
  measurementId: "G-S8FQC1YLL3",
};

// Initialize Firebase app (singleton pattern)
const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

let analytics : Analytics | null = null;
if(typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

// Initialize Firebase Auth
const auth = getAuth(app);

// GitHub Auth provider
const provider = new GithubAuthProvider();

export { app, analytics, auth, provider };
