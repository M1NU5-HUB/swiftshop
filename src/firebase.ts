import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBTrGVuXs-IBwmn3McUWMH6eHgeY7Vi9Y0",
  authDomain: "swiftshop-9238f.firebaseapp.com",
  projectId: "swiftshop-9238f",
  storageBucket: "swiftshop-9238f.firebasestorage.app",
  messagingSenderId: "524081932998",
  appId: "1:524081932998:web:e589186876372aaf1185c7",
  measurementId: "G-71WNPS4W3N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// Connection test
async function testConnection() {
  try {
    await getDocFromServer(doc(db, '_connection_test_', 'ping'));
    console.log("Firestore connection test successful.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Firestore is offline. Please check your Firebase configuration.");
    }
  }
}
testConnection();
