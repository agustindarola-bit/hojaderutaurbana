import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAbtxJJv9dFZuj4KS4digwcuN6gXKzH6VI",
  authDomain: "hoja-de-ruta-urbana.firebaseapp.com",
  projectId: "hoja-de-ruta-urbana",
  storageBucket: "hoja-de-ruta-urbana.firebasestorage.app",
  messagingSenderId: "1042935452294",
  appId: "1:1042935452294:web:e6eb4b9920bb8203e6b707"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);