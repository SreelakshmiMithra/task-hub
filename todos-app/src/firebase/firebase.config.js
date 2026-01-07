// src/firebase/firebase.config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBxNh8lGxlxbyGCTUm4ZhCujEuigklIvc0",
  authDomain: "taskhub-todos.firebaseapp.com",
  projectId: "taskhub-todos",
  storageBucket: "taskhub-todos.appspot.com",
  messagingSenderId: "392349579752",
  appId: "1:392349579752:web:43962591d92ddb6c2f8c5d"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
