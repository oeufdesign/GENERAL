# Garrapatero Decks — instrucciones para Claude

Léelo completo antes de tocar cualquier archivo de esta carpeta.

## Qué es
Página estática (HTML + JS sin framework ni build) para llevar mis mazos de Magic: The Gathering (Commander).
- Publicada en GitHub Pages: https://oeufdesign.github.io/GENERAL/garrapatero-decks/
  (repo `oeufdesign/GENERAL`, carpeta `garrapatero-decks/`).
- Datos en Firebase (proyecto `garrapaterodecks`): login con Google + Firestore.
- Roles (en `firebase-config.js` y `firestore.rules`, deben coincidir):
  - **Dueño** `oeufdesign@gmail.com`: edita todo, borra mazos, y es el único con Respaldo e Historial.
  - **Editores** (`editors`, hoy `studtahoma@gmail.com`): editan mazos y progreso; no borran mazos ni ven Respaldo ni Historial. `labels` en firebase-config.js define cómo aparece cada quien al iniciar sesión.
  - Cualquier otra persona: solo lectura (por mazo, "Lo que falta" + "Mazo completo").

## Archivos
- `index.html` — esqueleto de la página. Enlaza CSS y JS con `?v=AAAAMMDDx`.
- `js/app.js` — toda la app: vistas, editor, buscador de Scryfall, sincronización con Firebase.
- `css/site.css` — estilo base (papel envejecido, sepia, tipografías IM Fell / Source Serif / Courier Prime).
- `css/auth.css` — sesión, botones de edición, diálogos, buscador, visor de carta grande.
- `firebase-config.js` — config pública de Firebase + `adminEmail`. No es secreta; la seguridad está en las reglas.
- `firestore.rules` — copia de las reglas publicadas en Firebase (lectura pública, escritura solo del admin).
- `data/decks.js` — **solo semilla**: los mazos iniciales. Después de la primera carga, los mazos viven en Firestore y se editan desde la página. Cambiar este archivo NO cambia los mazos publicados.
- `data/sprites.js` + `img/sp/*.jpg` — hojas de miniaturas de las cartas originales.
- `img/n/*.jpg` — imágenes de cartas originales (420×585). Las cartas nuevas usan URLs de Scryfall guardadas en Firestore.
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` — la garrapata vitruviana.

## Datos (Firestore)
- `garrapatero/mazos` → `{ data: "<JSON>" }` con `{ decks, extra, imgs }`.
  - Mazo: `id, title, sub, commander, cs (slug), colors (WUBRG), how[], wish, cards[{n,s,g,q?,basic?}], changes[{g, d, items[{in,is,out,os,why,usd,st,ig,og}]}], tokens[{n,s,pt,q,from[]}], optional[{n,s,why,usd,g}], side[...]`.
  - `imgs`: slug → URL de Scryfall para cartas que no están en `img/n/`.
- `garrapatero/estado` → `{ data: "<JSON>" }` con el progreso: `status[deckId][nombreCarta] = need|have|done`, `notes`, `copies`, `tokens`, `extra`.
- El progreso se guarda **por id de mazo y nombre exacto de carta**. No renombres ids ni cambies cómo se llaman los campos sin migrar los datos.
- `garrapatero_historial/{auto}` → `{ doc: "mazos"|"estado", data, by, at }`: copia de cómo estaba un documento **antes** de que alguien lo cambiara (máx. una cada 10 min por documento y sesión). Solo el dueño la lee; nadie la edita ni la borra. La pestaña Historial (solo dueño) permite filtrar por usuario y restaurar.
- Cada guardado escribe también `by` (correo de quien guardó) en el documento.
- Límite de las reglas: cada documento < 900.000 caracteres.

## Reglas al hacer cambios
1. Edita directamente los archivos de esta carpeta. No me pidas que copie y pegue código.
2. **Cada vez que cambies JS o CSS, sube el número de `?v=` en `index.html`** (ej. `20261207b` → `20261208a`) en todos los enlaces. Si no, los navegadores siguen usando la versión vieja.
3. No cambies `firebase-config.js` ni `firestore.rules` a menos que te lo pida. Si cambias las reglas (por ejemplo para agregar un editor: va en las dos), recuérdame publicarlas en la consola de Firebase → Firestore → Reglas.
4. Mantén el estilo visual (sepia, papel, cobre, tipografías existentes) y textos en español, concretos.
5. La vista de invitado (sin sesión) muestra por mazo: "Lo que falta" + "Mazo completo". Nada de botones de edición, notas, posibles ni sideboard.
6. Sin dependencias nuevas ni paso de build: todo debe funcionar subiendo los archivos tal cual a GitHub Pages.
7. Antes de terminar, revisa que `js/app.js` no tenga errores de sintaxis (por ejemplo `node --check js/app.js`, si hay terminal).
8. Al final dime en una lista corta **qué archivos cambiaste**, para hacer el commit.

## Publicar
Yo hago el commit y el push a `oeufdesign/GENERAL` (carpeta `garrapatero-decks/`). GitHub Pages tarda 1–2 minutos. Para verlo: Cmd+Shift+R.
