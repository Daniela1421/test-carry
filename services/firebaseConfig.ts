import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDASY9IgYNH1Rniu64yX4n7niNkYxWvBlI",
  authDomain: "test-carry.firebaseapp.com",
  projectId: "test-carry",
  storageBucket: "test-carry.firebasestorage.app",
  messagingSenderId: "190692783932",
  appId: "1:190692783932:web:0f46a234468d6c7d399039",
  measurementId: "G-ZL5X4G454F"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
