import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDL8SBM4y-bXngN2n0yRk_fgq7bYyRJm54",
  authDomain: "w8firebase-db9e7.firebaseapp.com",
  projectId: "w8firebase-db9e7",
  storageBucket: "w8firebase-db9e7.firebasestorage.app",
  messagingSenderId: "352123671575",
  appId: "1:352123671575:web:66a23fd326e7e0e9d4b852",
  measurementId: "G-V7TFT0GE68"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export { firebaseConfig };
