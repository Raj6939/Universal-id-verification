import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyACQlb8_pg61qRbefDidR7OPfNVwZf8Ams",
  authDomain: "redditclone-22d88.firebaseapp.com",
  projectId: "redditclone-22d88",
  storageBucket: "redditclone-22d88.firebasestorage.app",
  messagingSenderId: "137710262485",
  appId: "1:137710262485:web:52f32fee151962d1422a5c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app; 