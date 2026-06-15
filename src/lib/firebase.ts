import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'placeholder-api-key',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'deeplukhi-d8da4.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'deeplukhi-d8da4',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'deeplukhi-d8da4.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'placeholder-sender-id',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'placeholder-app-id',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

if (
  import.meta.env.DEV &&
  import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true'
) {
  const emulatorHost = import.meta.env.VITE_FIREBASE_AUTH_EMULATOR_HOST || 'localhost:9099';
  console.log(`Connecting to Firebase Auth Emulator at http://${emulatorHost}`);
  connectAuthEmulator(auth, `http://${emulatorHost}`);
}

export default auth;
