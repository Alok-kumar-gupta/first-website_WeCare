import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, getDocFromServer, doc } from "firebase/firestore";
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase using the auto-generated config
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Connection test as per system guidelines
async function testFirestoreConnection() {
  try {
    await getDocFromServer(doc(db, '_connection_test_', 'check'));
    console.log("Firestore connection verified.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Firebase Configuration Error: The client is offline. Please ensure the Firestore database exists.");
    }
  }
}

testFirestoreConnection();
