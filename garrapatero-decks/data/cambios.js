/* Cambios que escribe Claude para aplicar a los mazos en Firestore.
   Al abrir la app con sesión de dueño o editor, cada lote se aplica una sola vez
   (su id queda guardado en la base de datos). Para cambios nuevos, agrega un lote
   nuevo con un id nuevo; no edites ni reutilices lotes ya aplicados.

   Operaciones:
   { op: "cambio", deck, entra, sale, grupo, porque, estado }  // estado: need | have | done
   { op: "quitar", deck, carta }                               // deshace un cambio
   { op: "estado", deck, carta, estado }                       // marca progreso
   Si algo de un lote no cuadra (carta que no está, mazo que no existe…), el lote
   entero no se aplica y la app muestra el motivo. */
window.GP_CAMBIOS = [
  {
    id: "2026-12-08-coleccion",
    nota: "Cartas de mi vitrina que entran a Sauron, Riku y Éowyn",
    ops: [
      { op: "cambio", deck: "sauron", entra: "Rise of the Dark Realms", sale: "Deep Analysis", grupo: "De mi colección", estado: "have",
        porque: "Todas las criaturas de todos los cementerios entran bajo tu control, sin sacrificar las tuyas. Remate del plan de cementerio." },
      { op: "cambio", deck: "sauron", entra: "Torment of Hailfire", sale: "Decree of Pain", grupo: "De mi colección", estado: "have",
        porque: "Remate con X: por cada repetición, cada rival pierde 3 vidas a menos que sacrifique un permanente que no sea tierra o descarte una carta." },
      { op: "cambio", deck: "riku", entra: "Inferno Titan", sale: "Hydra Omnivore", grupo: "De mi colección", estado: "have",
        porque: "Mismo coste que la Hydra, pero hace 3 de daño repartido al entrar y al atacar. Riku copia eso." },
      { op: "cambio", deck: "eowyn", entra: "Ajani Goldmane", sale: "Heirloom Blade", grupo: "De mi colección", estado: "have",
        porque: "Su −1 pone un contador +1/+1 y vigilancia a todo el ejército; el equipo solo potenciaba a una criatura." }
    ]
  }
];
