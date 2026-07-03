// src/firebase.js
// Configuración central de Firebase para el portal web U-PAD
import { initializeApp }   from 'firebase/app';
import { getFirestore }    from 'firebase/firestore';
import { getAuth }         from 'firebase/auth';

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDj-cLUbrpm3Sy8ZFQ5Nh0aL2bydJvgN7c",
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "u-pad-31589.firebaseapp.com",
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID || "u-pad-31589",
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "u-pad-31589.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "529530297803",
  appId:             import.meta.env.VITE_FIREBASE_APP_ID || "1:529530297803:web:033341e23f54c01896ea4e",
  measurementId:     import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-PHTW2T50SQ",
};

const app = initializeApp(firebaseConfig);

export const db   = getFirestore(app);   // Firestore — datos de la app
export const auth = getAuth(app);        // Auth — login de padres/docentes
export default app;
