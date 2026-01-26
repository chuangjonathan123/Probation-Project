// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBK71fYTPwi6kOQq34j3YfQmqRNfOy7RbQ",
  authDomain: "probation-248d2.firebaseapp.com",
  projectId: "probation-248d2",
  storageBucket: "probation-248d2.firebasestorage.app",
  messagingSenderId: "542628640727",
  appId: "1:542628640727:web:7874ef0915067819a3bd92",
  measurementId: "G-JH28SPMLGT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);