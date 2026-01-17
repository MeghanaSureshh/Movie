import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";  // <-- Import Storage

const firebaseConfig = {
  apiKey: "AIzaSyA9na3KLWYHSXEd-g-JQO2MtqpnRl5nWeo",
  authDomain: "movie-booking-app-2e5cd.firebaseapp.com",
  projectId: "movie-booking-app-2e5cd",
  storageBucket: "movie-booking-app-2e5cd.appspot.com",  // fixed here
  messagingSenderId: "934625622703",
  appId: "1:934625622703:web:cac033ae1d68961b92b25a",
  measurementId: "G-ZQ6Q1LP5P7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Exports
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);   // <-- Export Storage
