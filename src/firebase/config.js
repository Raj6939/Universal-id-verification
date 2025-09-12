import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  // apiKey: "AIzaSyACQlb8_pg61qRbefDidR7OPfNVwZf8Ams",
  // authDomain: "redditclone-22d88.firebaseapp.com",
  // projectId: "hypermine-kyc", //"redditclone-22d88",
  // storageBucket: "redditclone-22d88.firebasestorage.app",
  // messagingSenderId: "831272412066",//"137710262485",
  // appId: "1:137710262485:web:52f32fee151962d1422a5c"

  //below is new config by raj
  apiKey: "AIzaSyBI6G9Ns_wjR7Sze7egku-SDE90TiHvt7Y",
  authDomain: "hypermine-kyc.firebaseapp.com",
  projectId: "hypermine-kyc",
  storageBucket: "hypermine-kyc.firebasestorage.app",
  messagingSenderId: "831272412066",
  appId: "1:831272412066:web:b755b8964c1eec592a88fb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app; 