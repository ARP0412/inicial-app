import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCic0n-vj50Iaq3_LSwEyyTVAKIch9HOxA",
  authDomain: "react-native-firebase-8b518.firebaseapp.com",
  projectId: "react-native-firebase-8b518",
  storageBucket: "react-native-firebase-8b518.firebasestorage.app",
  messagingSenderId: "863024084312",
  appId: "1:863024084312:web:f7c406527864d4fc66212d"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);


