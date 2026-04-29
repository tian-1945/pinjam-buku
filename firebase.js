import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

import {
  getDatabase,
  ref,
  get,
  set,
  onValue,
  runTransaction
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyB70KVKR2qFqxjKtw7Dg1WngHH9BAz3OM4",
  authDomain: "tian-pinjam-buku.firebaseapp.com",
  databaseURL: "https://tian-pinjam-buku-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tian-pinjam-buku",
  storageBucket: "tian-pinjam-buku.firebasestorage.app",
  messagingSenderId: "212230335494",
  appId: "1:212230335494:web:518350c50c3c8ae6ef2787",
  measurementId: "G-XD6FD5SQMH"
};

const app = initializeApp(firebaseConfig);
getAnalytics(app);

export const auth = getAuth(app);
export const db = getDatabase(app, firebaseConfig.databaseURL);

export async function applyPersistence(remember = false) {
  await setPersistence(
    auth,
    remember ? browserLocalPersistence : browserSessionPersistence
  );
}

export function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function loginUser(email, password, remember = false) {
  await applyPersistence(remember);
  return signInWithEmailAndPassword(auth, email, password);
}

export async function registerUser(email, password, remember = false) {
  await applyPersistence(remember);
  return createUserWithEmailAndPassword(auth, email, password);
}

export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email);
}

export function logoutUser() {
  return signOut(auth);
}

export { ref, get, set, onValue, runTransaction };
