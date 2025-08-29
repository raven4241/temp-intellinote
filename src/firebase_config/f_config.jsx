// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyCVBc2smbP52Yqdr_74R4WK1wyNetd-JGw",
  authDomain: "intellnote.firebaseapp.com",
  projectId: "intellnote",
  storageBucket: "intellnote.firebasestorage.app",
  messagingSenderId: "698631486892",
  appId: "1:698631486892:web:38cb3e8b14dea88555ce09",
  measurementId: "G-JNNKR33PP7"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const gauth = getAuth(app);
console.log(gauth['email'])
export const googleProvider = new GoogleAuthProvider();
