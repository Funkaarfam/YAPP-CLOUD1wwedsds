// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAxDoJzXPakXcTN_C0JiF2-MfNFXAsITs8",
  authDomain: "phishguardx-74535.firebaseapp.com",
  projectId: "phishguardx-74535",
  storageBucket: "phishguardx-74535.appspot.com",
  messagingSenderId: "525816561117",
  appId: "1:525816561117:web:339c43acbe67bb019e4a34",
  measurementId: "G-KD2LLMRDZG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

// Check if user is already logged in and redirect to after-verify
window.addEventListener('DOMContentLoaded', () => {
  const loggedIn = localStorage.getItem('loggedIn');
  if (loggedIn) {
    window.location.href = "after-verify.html";
  }
});

// Login form handler
document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please enter email and password.");
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (!user.emailVerified) {
      alert("Please verify your email before logging in.");
      await signOut(auth);
      return;
    }

    // ✅ Persistent login: save in localStorage
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('userEmail', email);

    alert("Logged in successfully!");
    window.location.href = "after-verify.html"; // Redirect to main page
  } catch (error) {
    alert("Error: " + error.message);
    console.error(error);
  }
});
