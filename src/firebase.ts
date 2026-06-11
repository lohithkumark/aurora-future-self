import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCSv80GctsrjvPjETuueYuWCD8LToHPHMQ",
  authDomain: "aurora-health-6bc39.firebaseapp.com",
  projectId: "aurora-health-6bc39",
  storageBucket: "aurora-health-6bc39.firebasestorage.app",
  messagingSenderId: "1092204230063",
  appId: "1:1092204230063:web:3705ad5e126a0b95d16b5a",
  measurementId: "G-Q0P29JLG0G"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);