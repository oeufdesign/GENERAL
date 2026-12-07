# Garrapatero Decks

Página estática para GitHub Pages con Firebase (login con Google + Firestore).

- **Visitantes:** ven solo las cartas que faltan por conseguir en cada mazo, sin poder editar.
- **Tú (con tu correo de Google):** la app completa; todo se guarda en Firestore y se ve igual en cualquier dispositivo.

## 1. Subir a GitHub
1. Crea un repo público, por ejemplo `garrapatero-decks`.
2. Sube **todo el contenido de esta carpeta** a la raíz del repo (index.html debe quedar en la raíz).
3. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. En un par de minutos queda en `https://TU_USUARIO.github.io/garrapatero-decks/`.

Sin configurar Firebase la página ya funciona, en modo local (como el artifact).

## 2. Firebase (plan gratuito Spark)
1. https://console.firebase.google.com → Crear proyecto (Analytics no hace falta).
2. **Authentication** → Get started → Sign-in method → **Google** → habilitar.
3. Authentication → Settings → **Authorized domains** → agrega `TU_USUARIO.github.io`.
4. **Firestore Database** → Crear base de datos → modo producción → región cercana (ej. `southamerica-east1` o `us-east1`).
5. Firestore → pestaña **Rules** → pega `firestore.rules` (cambia `TU_CORREO@gmail.com` por tu correo) → Publish.
6. Project settings (engranaje) → Your apps → **Web `</>`** → registra la app → copia el `firebaseConfig`.

## 3. Conectar
1. Edita `firebase-config.js` en GitHub (lápiz ✎): pega el `firebaseConfig` y pon tu correo en `adminEmail`.
2. Abre la página → **Entrar con Google**.
   La primera vez que entras como admin, la página sube sola tus mazos a Firestore (documento `garrapatero/mazos`). No hay que cargar nada a mano.
3. Ve a **Respaldo** → pega el respaldo que copiaste del artifact anterior → **Cargar respaldo**. Tu progreso queda en la nube.

## Qué se guarda dónde
- `garrapatero/mazos`: mazos, cambios, mazo completo, tokens, posibles, sideboard, Espontáneo e imágenes nuevas (links de Scryfall).
- `garrapatero/estado`: tu progreso (por conseguir / conseguida / en el mazo, notas, copias, tokens que tienes).
- `data/decks.js` e `img/n/` solo sirven como punto de partida: después de la primera carga, todo se edita desde la página.

## Editar desde la página (solo admin)
- **Inicio → + Nuevo mazo:** nombre, comandante (buscado en Scryfall) y, si quieres, la lista pegada.
- **En cada mazo:** Editar mazo (nombre, colores, cómo se juega, orden de pestañas, eliminar), + Cambio (entra / sale / grupo / por qué), + Cartas (buscar o pegar lista), + Token, + Posible, + Sideboard.
- Posibles y sideboard se pueden pasar a cambio o moverse entre sí. Espontáneo se puede pasar a los posibles de un mazo.
- Las cartas nuevas usan la imagen de Scryfall de la impresión que elijas; el precio es el de la impresión más barata.

Cada vez que subas cambios de código, sube el número de `?v=` en index.html (ej. 20261207b → 20261208a) para que los navegadores no usen la versión vieja guardada.

Si cambias código (commit), los datos no se tocan: viven en Firestore. Las reglas no cambian: cubren los dos documentos.
