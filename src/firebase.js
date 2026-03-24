// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCmdPtU0XBXfbMEp60frvnjVm9gHRWqETM",
  authDomain: "socialita-a75bf.firebaseapp.com",
  projectId: "socialita-a75bf",
  storageBucket: "socialita-a75bf.firebasestorage.app",
  messagingSenderId: "192285123496",
  appId: "1:192285123496:web:d1eeba8dc0d578bc9bb39d",
  measurementId: "G-5ZTPDGMW1C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);