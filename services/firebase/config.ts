import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyDpgKYxCPUDi-qQXmSfZDOXSYoHlpy-fJE",
  authDomain: "taskly-8a4a3.firebaseapp.com",
  projectId: "taskly-8a4a3",
  storageBucket: "taskly-8a4a3.firebasestorage.app",
  messagingSenderId: "435216740161",
  appId: "1:435216740161:web:3076b15ce9701ebf6e7bc0",
  measurementId: "G-SVGEK2PMXZ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;

export const TASKS_COLLECTION = "tasks";