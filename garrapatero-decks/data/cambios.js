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
  },
  {
    id: "2026-12-09-deshacer",
    nota: "Deshace cambios que en físico quedaron distintos (Riku y Sauron)",
    ops: [
      { op: "quitar", deck: "riku", carta: "Inferno Titan" },
      { op: "quitar", deck: "riku", carta: "Frontier Siege" },
      { op: "quitar", deck: "sauron", carta: "Torment of Hailfire" },
      { op: "quitar", deck: "sauron", carta: "Phyrexian Delver" }
    ]
  },
  {
    id: "2026-12-09-ajustes",
    nota: "Riku: Titán por Vow of Lightning; Frontier Siege irá por Channeler Initiate. Sauron: Hailfire por Cavern-Hoard; Delver pendiente sin salida definida",
    ops: [
      { op: "cambio", deck: "riku", entra: "Inferno Titan", sale: "Vow of Lightning", grupo: "De mi colección", estado: "done",
        porque: "Hace 3 de daño repartido al entrar y al atacar. Riku copia eso. Por ahora ocupa el espacio de Vow of Lightning." },
      { op: "cambio", deck: "riku", entra: "Frontier Siege", sale: "Channeler Initiate", grupo: "Robo y motor", estado: "need",
        porque: "Khans: GG extra en cada una de tus fases principales. Dragons: tus criaturas voladoras pelean al entrar. Cuando llegue, sale Channeler Initiate." },
      { op: "cambio", deck: "sauron", entra: "Torment of Hailfire", sale: "Cavern-Hoard Dragon", grupo: "De mi colección", estado: "done",
        porque: "Remate con X: por cada repetición, cada rival pierde 3 vidas a menos que sacrifique un permanente que no sea tierra o descarte una carta." },
      { op: "cambio", deck: "sauron", entra: "Phyrexian Delver", sale: null, grupo: "Fuera los tesoros", estado: "need",
        porque: "Reanima una criatura al entrar. Falta decidir qué sale (antes era Cavern-Hoard Dragon)." }
    ]
  },
  {
    "id": "2026-12-09-clement-mazo",
    "nota": "Mazo nuevo por comprar: Clement full ranas (lista base)",
    "ops": [
      {
        "op": "mazo",
        "deck": "clement",
        "title": "Ranas de Clement",
        "sub": "Por comprar · ranas que rebotan",
        "commander": "Clement, the Worrywort",
        "colors": "GU",
        "wish": true,
        "how": [
          "Clement devuelve a tu mano una criatura de menor coste cada vez que entra otra criatura tuya: rejuegas ranas que hacen algo al entrar.",
          "Tus ranas dan maná G o U para lanzar criaturas, así que más ranas = más maná.",
          "Dour Port-Mage convierte cada rebote en una carta robada."
        ],
        "lista": "Laboratory Maniac\nFroghemoth\nJade Avenger\nPlaxcaster Frogling\nElvish Rejuvenator\nSpore Frog\nBurrog Befuddler\nLeapfrog\nBloated Toad\nPapercraft Decoy\nSandstone Oracle\nExcavating Anurid\nWhiptongue Frog\nChub Toad\nDeepwood Denizen\nDeranged Assistant\nLlanowar Envoy\nLlanowar Stalker\nElvish Aberration\nLlanowar Empath\nSteeple Creeper\nCut Your Losses\nDivination\nFact or Fiction\nTurn to Frog\nGiant Growth\nTitanic Growth\nIncubation // Incongruity\nThirst for Meaning\nDruidic Ritual\nCompulsive Research\nWasteful Harvest\nTome Scour\nNegate\nDream Twist\nUrban Evolution\nGrapple with the Past\nMulch\nCancel\nFrogify\nJace's Erasure\nKasmina's Transmutation\nCrawling Sensation\nCrop Sigil\nCodex Shredder\nWitching Well\nUnstable Obelisk\nBrute Suit\nProphetic Prism\nInventor's Goggles\nTraveler's Amulet\nCommander's Sphere\nArcane Signet\nSol Ring\nWayfarer's Bauble\nCommand Tower\nEvolving Wilds\n23 Forest\n15 Island"
      }
    ]
  },
  {
    "id": "2026-12-09-clement-cambios",
    "nota": "Cambios propuestos para volverlo full ranas",
    "ops": [
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Dour Port-Mage",
        "sale": "Laboratory Maniac",
        "grupo": "Motor",
        "porque": "Robas cada vez que una criatura tuya sale del campo sin morir: justo lo que hace Clement al devolverlas a la mano.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Pond Prophet",
        "sale": "Jace's Erasure",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Rana de 2 que roba al entrar. Con Clement la puedes rejugar una y otra vez.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Bellowing Crier",
        "sale": "Tome Scour",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Rana de 2: roba y descarta al entrar.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Stickytongue Sentinel",
        "sale": "Mulch",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Rana de 3 que al entrar devuelve otro permanente tuyo a la mano, para rejugarlo.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Dreamdew Entrancer",
        "sale": "Cancel",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Aturde una criatura rival por 3 turnos, o si es tuya, robas 2.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Clifftop Lookout",
        "sale": "Druidic Ritual",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Rana de 3 que pone una tierra en juego al entrar.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Sunshower Druid",
        "sale": "Giant Growth",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Rana de 1: contador +1/+1 y vida al entrar. Barata para rebotar con Clement.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Splash Lasher",
        "sale": "Titanic Growth",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Rana que gira y aturde una criatura al entrar; con offspring son dos.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Treeguard Duo",
        "sale": "Brute Suit",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Al entrar, una criatura tuya gana +X/+X según cuántas criaturas tienes.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Valley Mightcaller",
        "sale": "Elvish Aberration",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Crece con cada rana que entra.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Long River Lurker",
        "sale": "Llanowar Envoy",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Tus ranas tienen ward 1 y hace imbloqueable a una criatura.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Lilysplash Mentor",
        "sale": "Steeple Creeper",
        "grupo": "Ranas que hacen algo al entrar",
        "porque": "Exilia y regresa tus criaturas para repetir sus efectos al entrar.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Universal Automaton",
        "sale": "Inventor's Goggles",
        "grupo": "Cuentan como rana",
        "porque": "Changeling de 1: cuenta como rana para Clement.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Woodland Changeling",
        "sale": "Divination",
        "grupo": "Cuentan como rana",
        "porque": "Changeling de 2: cuenta como rana.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Masked Vandal",
        "sale": "Codex Shredder",
        "grupo": "Cuentan como rana",
        "porque": "Changeling que al entrar exilia un artefacto o encantamiento rival.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Mistwalker",
        "sale": "Forest",
        "grupo": "Cuentan como rana",
        "porque": "Changeling volador de 3.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Amoeboid Changeling",
        "sale": "Forest",
        "grupo": "Cuentan como rana",
        "porque": "Puede volver rana a cualquier criatura.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Realmwalker",
        "sale": "Forest",
        "grupo": "Cuentan como rana",
        "porque": "Eliges Frog: juegas ranas desde arriba de tu biblioteca.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Chameleon Colossus",
        "sale": null,
        "grupo": "Cuentan como rana",
        "porque": "Changeling grande con protección contra negro y que duplica su fuerza.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Maskwood Nexus",
        "sale": null,
        "grupo": "Motor",
        "porque": "Todas tus criaturas son de todos los tipos: todo es rana.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "clement",
        "entra": "Lilypad Village",
        "sale": "Island",
        "grupo": "Tierras",
        "porque": "Tierra para Bloomburrow: maná azul para criaturas y surveil cuando entra una rana.",
        "estado": "need"
      }
    ]
  }
];
