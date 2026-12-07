/* Configuración de Firebase.
   1. Pega aquí el bloque firebaseConfig de tu proyecto (Project settings → Your apps → Web app).
   2. Pon tu correo de Google en adminEmail: solo ese correo puede editar.
   Estos datos pueden ser públicos: lo que protege la base son las reglas de Firestore (firestore.rules).
   Mientras apiKey diga "PEGA...", la página funciona en modo local, como antes. */
window.GP_FIREBASE = {
  adminEmail: "TU_CORREO@gmail.com",
  config: {
    apiKey: "PEGA_AQUI_TU_API_KEY",
    authDomain: "TU-PROYECTO.firebaseapp.com",
    projectId: "TU-PROYECTO",
    storageBucket: "TU-PROYECTO.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:0000000000000000"
  }
};
