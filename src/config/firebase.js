import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {  apiKey: "AIzaSyBGgU-_Vjkf1EXrMn2Ml5Exs5NCb4935_M",
  authDomain: "photo-enchancer.firebaseapp.com",
  projectId: "photo-enchancer",
  storageBucket: "photo-enchancer.firebasestorage.app",
  messagingSenderId: "724205146811",
  appId: "1:724205146811:web:23a93df0d192b041cdcf9e"};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider(); 
export const db = getFirestore(app);
export default app;