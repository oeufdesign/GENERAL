/* Configuración de Firebase del proyecto garrapaterodecks.
   Estos datos pueden ser públicos: lo que protege la base son las reglas de Firestore (firestore.rules).
   adminEmail: el dueño (edita todo, borra mazos, Respaldo e Historial).
   editors: pueden editar mazos y progreso. Si agregas o quitas uno aquí, cámbialo también en firestore.rules y publícalas. */
window.GP_FIREBASE = {
  adminEmail: "oeufdesign@gmail.com",
  editors: ["studtahoma@gmail.com", "dalejandroperezv@gmail.com"],
  // Cómo aparece cada quien arriba al iniciar sesión (opcional). Sin etiqueta: "Admin" o "Editor".
  labels: {
    "studtahoma@gmail.com": "Amigo Gay de Migue \"Ochota\"",
    "dalejandroperezv@gmail.com": "Jew"
  },
  config: {
    apiKey: "AIzaSyCkpPkaukX2mNpHKP-0yL7cvpjHo02dTE0",
    authDomain: "garrapaterodecks.firebaseapp.com",
    projectId: "garrapaterodecks",
    storageBucket: "garrapaterodecks.firebasestorage.app",
    messagingSenderId: "154551305002",
    appId: "1:154551305002:web:0272284e7c5b1a84e35453"
  }
};
