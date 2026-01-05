// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDYeOGr0xZ8r2jHezyI5dZLEgtOOuv4fFw",
  authDomain: "library-management-syste-943df.firebaseapp.com",
  projectId: "library-management-syste-943df",
  storageBucket: "library-management-syste-943df.firebasestorage.app",
  messagingSenderId: "971699256576",
  appId: "1:971699256576:web:267ac54f7425bc667c07e5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export { app };