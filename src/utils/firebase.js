import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD3ZUkNViZ9iSio7j1dK7JIrCaMVym52CE",
  authDomain: "quickapoint.firebaseapp.com",
  projectId: "quickapoint",
  storageBucket: "quickapoint.firebasestorage.app",
  messagingSenderId: "196187694916",
  appId: "1:196187694916:web:5fdf983088218f71885911",
  measurementId: "G-N6TQ5WFXR6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Analytics (optional)
getAnalytics(app);

// Exports
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();