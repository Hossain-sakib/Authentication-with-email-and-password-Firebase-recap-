// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBkFpwpUDdh7_HlROXcdiz5Kjonol9rzKE",
  authDomain: "user-email-password-auth-8d55e.firebaseapp.com",
  projectId: "user-email-password-auth-8d55e",
  storageBucket: "user-email-password-auth-8d55e.firebasestorage.app",
  messagingSenderId: "864432321174",
  appId: "1:864432321174:web:2ccea444c8204c1e3148b7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;
