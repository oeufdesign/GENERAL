# Garrapatero Decks — instrucciones para Claude

Léelo completo antes de tocar cualquier archivo de esta carpeta.

## Qué es
Página estática (HTML + JS sin framework ni build) para llevar mis mazos de Magic: The Gathering (Commander).
- Publicada en GitHub Pages: https://oeufdesign.github.io/GENERAL/garrapatero-decks/
  (repo `oeufdesign/GENERAL`, carpeta `garrapatero-decks/`).
- Datos en Firebase (proyecto `garrapaterodecks`): login con Google + Firestore.
- Roles (en `firebase-config.js` y `firestore.rules`, deben coincidir):
  - **Dueño** `oeufdesign@gmail.com`: edita todo, borra mazos, y es el único con Respaldo e Historial.
  - **Editores** (`editors`, hoy `studtahoma@gmail.com` y `dalejandroperezv@gmail.com`): editan mazos y progreso; no borran mazos ni ven Respaldo ni Historial. `labels` en firebase-config.js define cómo aparece cada quien al iniciar sesión.
  - Cualquier otra persona: solo lectura (por mazo, "Lo que falta" + "Mazo completo").

## Archivos
- `index.html` — esqueleto de la página. Enlaza CSS y JS con `?v=AAAAMMDDx`.
- `js/app.js` — toda la app: vistas, editor, buscador de Scryfall, sincronización con Firebase.
- `css/site.css` — estilo base (papel envejecido, sepia, tipografías IM Fell / Source Serif / Courier Prime).
- `css/auth.css` — sesión, botones de edición, diálogos, buscador, visor de carta grande.
- `firebase-config.js` — config pública de Firebase + `adminEmail`. No es secreta; la seguridad está en las reglas.
- `firestore.rules` — copia de las reglas publicadas en Firebase (lectura pública, escritura solo del admin).
- `data/cambios.js` — lotes de cambios que escribe Claude; la app los aplica a Firestore (ver abajo).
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

## Cambiar mazos desde Claude (`data/cambios.js`)
Los mazos viven en Firestore, así que Claude **no** los cambia editando `data/decks.js`. Para meter, sacar o marcar cartas:
1. Agrega un **lote nuevo** al final de `window.GP_CAMBIOS` en `data/cambios.js`, con un `id` nuevo (ej. `2026-12-09-riku`). Nunca edites ni reutilices un lote ya aplicado.
2. Operaciones: `{op:"cambio", deck, entra, sale, grupo, porque, estado}` (estado `need|have|done`), `{op:"quitar", deck, carta}`, `{op:"estado", deck, carta, estado}`, `{op:"posible", deck, carta, porque}`, `{op:"quitarPosible", deck, carta}`, `{op:"carta", deck, entra, sale}` (reemplaza una carta en la lista sin crear un cambio; para alinear con el mazo físico), `{op:"token", deck, n, s, img, pt, q, from[]}` (img: URL de Scryfall del token), `{op:"borrarMazo", deck}` (quita el mazo y su progreso) y `{op:"mazo", deck, title, sub, commander, colors, wish, wishValue, how[], lista, reemplaza?, combo?}` (crea un mazo desde una lista de texto; con `spoilers: [{n, tipo, coste, txt, g?}]` agrega cartas que aún no están en Scryfall —se dibujan como una carta de texto y quedan en `DB.spoil`—, y el comandante puede ser uno de ellos; con `reemplaza: "<id>"` sustituye ese mazo en el mismo lugar y borra su progreso). Las operaciones sobre un mazo nuevo van en un lote posterior al que lo crea. `deck` es el id del mazo; los nombres de carta van en inglés, exactos como en Scryfall; `sale` debe existir en el mazo.
3. Sube el `?v=` en `index.html` y yo hago commit. Al abrir la app con sesión de dueño o editor, `applyPending()` en `js/app.js` busca las cartas en Scryfall y aplica cada lote **una sola vez** (los ids quedan en `aplicados` dentro de `garrapatero/mazos`), con copia en el Historial.
4. Si algo de un lote no cuadra, ese lote entero no se aplica y la app muestra el motivo.
5. Antes de escribir un lote, revisa la lista actual del mazo (lectura pública de `garrapatero/mazos`, o pídemela) y avísame qué sale antes de proponerlo.

## Precios
- Fuente: lista pública de Card Kingdom (`https://api.cardkingdom.com/api/v2/pricelist`, ≈70 MB). Se toma la versión **no foil más barata con stock** (si no hay stock, la más barata).
- Solo la sesión de dueño/editor la descarga, como mucho una vez al día (`refreshPrices()` en `js/app.js`), reescribe `usd` de cambios, posibles, sideboard y espontáneo, y `wishValue` de los mazos por comprar; guarda `ckAt` en `garrapatero/mazos`. El mapa nombre→precio queda en localStorage (`gp-ck-v1`).
- También guarda el precio de cada carta del mazo (`cards[].usd`), del comandante (`cu`) y de la carta que sale en cada cambio (`ousd`). Con eso `deckValues()` muestra el valor original, el actual (cambios "En el mazo") y con todos los cambios. Sube `CK_V` para forzar un recálculo.
- Invitados no descargan nada: leen lo guardado.
- Solo descarga con wifi/cable confirmado (`navigator.connection`) o en computador; en celulares sin ese dato (iPhone) no descarga. Usa `cache: "no-store"` para no llenar la caché; el mapa de ~0,9 MB se reemplaza en la misma clave cada día.
- Al dar precios en el chat, usa también Card Kingdom (no Scryfall, que sale más bajo).

## Versión comprador y precios por carta
- Cada carta del "Mazo completo" y del zoom muestra su precio (Card Kingdom); desde `PRICEY` (5 USD) se resalta.
- Mazos "por comprar": botón "Versión comprador" → ruta `#comprar-<id>` (`viewBuyer()`). Lista original por defecto (sin cambios; interruptor para ver con todos los cambios), ordenada de más cara a más barata. Lo marcado pasa a "Ya conseguidas" (se puede desmarcar). Se guarda en `garrapatero/estado` → `got[deckId][nombre] = 1`. Con todo conseguido la versión comprador se desactiva y ofrece quitar "Mazo por comprar".

- Reglas y Game Changers oficiales en `data/brackets.js` (actualización del 14 dic. 2026, con categorías: Disrupción, Tutores, Ventaja de recursos, Maná rápido, Piezas de combo). Cuando Wizards publique otra revisión, actualiza ese archivo (y su `fecha`, que invalida la caché).
- Estimación (`bracketOf()` en `js/app.js`): sin Game Changers → 2 (el 1 depende de la intención); 1–3 sin maná rápido → 3; 4–6, o 1–3 de maná rápido, o combo de dos cartas (casilla manual `d.combo`), o más de un turno extra → 4; más de 6, más de 3 de maná rápido o destrucción masiva de tierras → 5. Sol Ring no cuenta.
- Prohibidas: Scryfall `banned:commander` (siempre al día). Se marcan en el mazo y en los avisos del inicio. Destrucción masiva de tierras y turnos extra: `otag:mass-land-denial`, `otag:extra-turn`. Caché 7 días en `gp-br-v2`.
- "Subir de nivel" muestra Game Changers en los colores del mazo con imagen, texto, categoría y precio Card Kingdom, y botón "+ Posible". Los posibles que son Game Changers llevan una etiqueta.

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
