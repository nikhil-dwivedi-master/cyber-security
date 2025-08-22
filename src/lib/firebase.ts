// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "cybersafe-navigator",
  "appId": "1:777416854281:web:f949331400e0513884a1d8",
  "storageBucket": "cybersafe-navigator.firebasestorage.app",
  "apiKey": "AIzaSyAncnk06CfBBvgogUpGjC_eywTBQ_MwU4I",
  "authDomain": "cybersafe-navigator.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "777416854281"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);