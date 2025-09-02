import { getAuth } from "firebase/auth"
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBDYQLOXYfx4JkCdQt8uJRTSThm44xqFZ4",
  authDomain: "e-commerce-b8e81.firebaseapp.com",
  projectId: "e-commerce-b8e81",
  storageBucket: "e-commerce-b8e81.firebasestorage.app",
  messagingSenderId: "131811639125",
  appId: "1:131811639125:web:3ae2be034b76914b11b9dc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth()
export const db = getFirestore(app)


// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBDYQLOXYfx4JkCdQt8uJRTSThm44xqFZ4",
//   authDomain: "e-commerce-b8e81.firebaseapp.com",
//   projectId: "e-commerce-b8e81",
//   storageBucket: "e-commerce-b8e81.firebasestorage.app",
//   messagingSenderId: "131811639125",
//   appId: "1:131811639125:web:3ae2be034b76914b11b9dc"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);