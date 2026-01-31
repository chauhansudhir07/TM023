// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBStvwiDGnORt-cou564W3e1da9SVyjjCY",
  authDomain: "tm023-8c261.firebaseapp.com",
  projectId: "tm023-8c261",
  storageBucket: "tm023-8c261.firebasestorage.app",
  messagingSenderId: "1070214748274",
  appId: "1:1070214748274:web:34da401099538247d74aeb",
  measurementId: "G-Y3MJ3HK1JJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);