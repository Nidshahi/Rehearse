// Import the functions you need from the SDKs you need
import { initializeApp ,getApp,getApps} from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBEuw6AJjBJGdq7lPlTixCzEAaUrbKdq_U",
  authDomain: "intprep-cb3ba.firebaseapp.com",
  projectId: "intprep-cb3ba",
  storageBucket: "intprep-cb3ba.firebasestorage.app",
  messagingSenderId: "40130358403",
  appId: "1:40130358403:web:ad35b2d8d404effe8effb6",
  measurementId: "G-DGCVG615FM"
};

// Initialize Firebase
const app =!getApps.length? initializeApp(firebaseConfig):getApp();
//const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);