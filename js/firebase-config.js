// Firebase Configuration
// Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyB-cWevHwZ5C8V_GNuW9ixUFQgmHisegtg",
  authDomain: "artboundless-2b45c.firebaseapp.com",
  projectId: "artboundless-2b45c",
  storageBucket: "artboundless-2b45c.firebasestorage.app",
  messagingSenderId: "1086425882203",
  appId: "1:1086425882203:web:dde4b5f77c4c1860aba97e"
};

// Initialize Firebase
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
