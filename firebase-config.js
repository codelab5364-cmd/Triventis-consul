// firebase-config.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your specific keys for "Seth Consulting"
const firebaseConfig = {
  apiKey: "AIzaSyCkjpjzpHUGSOi6D2vGrZtRmyBqmFYgqME",
  authDomain: "seth-consulting-gh-8ee83.firebaseapp.com",
  projectId: "seth-consulting-gh-8ee83",
  storageBucket: "seth-consulting-gh-8ee83.firebasestorage.app",
  messagingSenderId: "396369789678",
  appId: "1:396369789678:web:e321326688db45ea0de9ff"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Export so other files can use it
export { auth, db };