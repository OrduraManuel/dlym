import { initializeApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getAuth, type Auth } from 'firebase/auth';

const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_APP_ID 
};

// init firebase
const app: FirebaseApp = initializeApp(firebaseConfig);

// init services
const db: Firestore = getFirestore(app);

// init storage
const storage: FirebaseStorage = getStorage(app);

// init auth
const auth: Auth = getAuth(app);

export { db, auth, storage };