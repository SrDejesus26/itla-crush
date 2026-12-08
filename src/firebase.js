import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {  

  apiKey: "AIzaSyCdikTwYBKetrxEHL7HwvS3kDnXlfhRPuk",
  authDomain: "itla-crush-0426.firebaseapp.com",
  projectId: "itla-crush-0426",
  storageBucket: "itla-crush-0426.firebasestorage.app",
  messagingSenderId: "109854210488",
  appId: "1:109854210488:web:fab516c3228c555316774d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);