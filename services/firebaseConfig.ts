import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD1iD8084DShhhjDhkoKhmY9aNWFn58tU",
  authDomain: "odev-15.firebaseapp.com",
  projectId: "odev-15",
  storageBucket: "odev-15.appspot.com",
  messagingSenderId: "352735619922",
  appId: "1:352735619922:web:70692e951647407de7d0db",
  measurementId: "G-GE4GVJ4KF0",
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
