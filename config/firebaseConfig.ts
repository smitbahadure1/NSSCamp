import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBLDm6AniuJSwbedoDJvoEnL1Dg8R6Yiqw",
    authDomain: "ncc-e1287.firebaseapp.com",
    projectId: "ncc-e1287",
    storageBucket: "ncc-e1287.firebasestorage.app",
    messagingSenderId: "381637786987",
    appId: "1:381637786987:web:a79819928860cf3d4b602e",
    measurementId: "G-BGM51XD05R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize other Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
