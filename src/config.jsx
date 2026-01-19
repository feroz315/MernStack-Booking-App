import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyANCLkL9oP6Lyesq4dCc94omEeR5kOE2YA",
  authDomain: "booking-app-67b46.firebaseapp.com",
  projectId: "booking-app-67b46",
  storageBucket: "booking-app-67b46.appspot.com",
  messagingSenderId: "856880702261",
  appId: "1:856880702261:web:a1c175f5c39d0cc6c9e27c"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const Auth =getAuth(app);
const db = getFirestore(app);

export { Auth,db} ;