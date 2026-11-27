import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBpbW5dAT_vWC2gN7SX1x0c3WRVfHjPGjQ",
  authDomain: "siddhi-portfolio5470.firebaseapp.com",
  projectId: "siddhi-portfolio5470",
  storageBucket: "siddhi-portfolio5470.firebasestorage.app",
  messagingSenderId: "496742121235",
  appId: "1:496742121235:web:60cdb1438029c6625464e6",
  measurementId: "G-3MKKDEZ1MT"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
