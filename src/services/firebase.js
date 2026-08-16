import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// La configuración se toma de variables de entorno (.env), nunca hardcodeada.
// Ver .env.example para la lista de variables requeridas.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// true solo si TODAS las variables de entorno necesarias están presentes.
// Si falta alguna (por ejemplo, no se ha copiado .env.example a .env todavía),
// la app entra en modo demo en vez de intentar conectarse a Firebase y fallar
// silenciosamente con una pantalla en blanco.
export const firebaseConfigurado = Object.values(firebaseConfig).every(
  (valor) => typeof valor === 'string' && valor.trim().length > 0,
);

let app = null;
let db = null;

if (firebaseConfigurado) {
  try {
    app = initializeApp(firebaseConfig);
    db = getDatabase(app);
  } catch (error) {
    // Credenciales presentes pero inválidas (ej. databaseURL mal formada).
    console.error('Firebase no pudo inicializarse, la app seguirá en modo demo:', error);
    app = null;
    db = null;
  }
}

export { db };
export default app;
