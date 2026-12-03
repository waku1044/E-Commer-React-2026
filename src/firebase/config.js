import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA3IF5LsyOTqcTGd4nIM0naBOKN2aj1GBs",
  authDomain: "://firebaseapp.com",
  projectId: "api-prueba-nodejs",
  storageBucket: "api-prueba-nodejs.firebasestorage.app",
  messagingSenderId: "802804177189",
  appId: "1:802804177189:web:453b19ef405ff7197fa2cc"
};

const app = initializeApp(firebaseConfig);

export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
  useFetchStreams: false, // <-- Agrega esta línea clave para evitar el bloqueo en localhost
});
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider(); 