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
  },
  {
    "id": "2026-12-09-ranas-grolnok",
    "nota": "Reemplaza el mazo de Clement por la lista de Grolnok full ranas",
    "ops": [
      {
        "op": "mazo",
        "deck": "ranas",
        "reemplaza": "clement",
        "title": "Ranas de Grolnok",
        "sub": "Por comprar · full ranas",
        "commander": "Grolnok, the Omnivore",
        "colors": "GU",
        "wish": true,
        "wishValue": 34,
        "how": [
          "Cada rana que ataca te hace moler 3. Las tierras y permanentes que caen al cementerio quedan exiliados con un contador croak, y los puedes jugar desde ahí.",
          "El mazo es casi todo ranas: Bloomburrow para efectos al entrar (Pond Prophet, Dreamdew Entrancer, Stickytongue Sentinel) y ranas viejas como Froghemoth y Spore Frog.",
          "Si prefieres a Clement al mando, cámbialo por Grolnok y mete Dour Port-Mage (está en posibles)."
        ],
        "lista": "Bellowing Crier\nClement, the Worrywort\nClifftop Lookout\nCrocanura\nDeranged Assistant\nDoc Aurlock, Grizzled Genius\nDreamdew Entrancer\nFleet Swallower\nFrog Butler\nFroghemoth\nGalloping Lizrog\nHaze Frog\nJade Avenger\nLilysplash Mentor\nLong River Lurker\nMillikin\nMistbreath Elder\nPlaxcaster Frogling\nPoison Dart Frog\nPond Prophet\nRampant Frogantua\nSakura-Tribe Elder\nSplash Lasher\nSpore Frog\nStickytongue Sentinel\nSunshower Druid\nThree Tree Scribe\nTrollbred Guardian\nValley Mightcaller\nWillow Geist\nCroaking Counterpart\nCultivate\nDruidic Ritual\nExplore\nMulch\nOverrun\nRampant Growth\nBeast Within\nBlossoming Defense\nDispel\nFilter Out\nGrowth Spiral\nLong River's Pull\nNegate\nOtherworldly Gaze\nPolliwallop\nReality Shift\nReturn of the Wildspeaker\nThought Scour\nTurn to Frog\nWithstand Death\nArcane Signet\nCodex Shredder\nMask of Avacyn\nMind Stone\nPerpetual Timepiece\nSimic Signet\nSol Ring\nChalk Outline\nCrawling Infestation\nCrawling Sensation\nFrogify\nKasmina's Transmutation\nCommand Tower\nDreamroot Cascade\nExotic Orchard\n14 Forest\nHinterland Harbor\n12 Island\nLilypad Village\nOverflowing Basin\nRogue's Passage\nSimic Growth Chamber\nVineglimmer Snarl\nYavimaya Coast"
      }
    ]
  },
  {
    "id": "2026-12-09-ranas-posibles",
    "nota": "Posibles para el mazo de ranas (algunas caras)",
    "ops": [
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Dour Port-Mage",
        "porque": "Rana. Robas cada vez que tus criaturas salen sin morir. Clave si pasas a Clement al mando."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Kindred Discovery",
        "porque": "Eliges Frog: robas cada vez que una rana entra o ataca. El mejor robo para tribal."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Herald's Horn",
        "porque": "Eliges Frog: tus ranas cuestan 1 menos y a veces te da una carta gratis."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Vanquisher's Banner",
        "porque": "Eliges Frog: +1/+1 a tus ranas y robas al lanzar una."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Maskwood Nexus",
        "porque": "Todas tus criaturas son de todos los tipos: todo cuenta como rana."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Realmwalker",
        "porque": "Changeling. Eliges Frog y juegas ranas desde arriba de tu biblioteca."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Six",
        "porque": "Muele 3 al atacar y te da tierras; tus permanentes del cementerio ganan retrace. Gemelo perfecto de Grolnok."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Hedge Shredder",
        "porque": "Muele 2 al atacar y las tierras molidas entran al campo."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Ancient Greenwarden",
        "porque": "Juegas tierras desde el cementerio y sus triggers al entrar se duplican."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Chord of Calling",
        "porque": "Tutor instantáneo de criatura; tus ranas pagan con convoke."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Finale of Devastation",
        "porque": "Tutor que pone la criatura directo en juego; con X alto, todas ganan +X/+X."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Craterhoof Behemoth",
        "porque": "Remate: gana la partida en un ataque con la mesa llena de ranas."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Sylvan Library",
        "porque": "Ves 3 cartas por turno y eliges; robo extra pagando vida."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Rhystic Study",
        "porque": "Robas cada vez que un rival lanza un hechizo y no paga 1. Muy cara."
      },
      {
        "op": "posible",
        "deck": "ranas",
        "carta": "Cyclonic Rift",
        "porque": "Devuelve un permanente rival, o con overload todo lo de tus rivales. Muy cara."
      }
    ]
  },
  {
    "id": "2026-12-09-mr-house",
    "nota": "Reemplaza el mazo de ranas por Mr. House (por comprar)",
    "ops": [
      {
        "op": "mazo",
        "deck": "mr-house",
        "reemplaza": "ranas",
        "title": "Robots de Mr. House",
        "sub": "Por comprar · dados, robots y tesoros",
        "commander": "Mr. House, President and CEO",
        "colors": "RWB",
        "wish": true,
        "wishValue": 61,
        "how": [
          "Cada vez que sacas 4 o más en un dado, Mr. House crea un robot 3/3 artefacto; con 6 o más, también un tesoro.",
          "Su habilidad ({4}, tap) tira un dado extra por cada maná de tesoro que gastes: el motor es tesoros → más dados → más robots.",
          "Los robots son artefactos: Steel Overseer, Jor Kadeen, Losheel y Reckless Fireweaver los aprovechan. Organic Extinction limpia la mesa y tus robots sobreviven."
        ],
        "lista": "Wyll, Blade of Frontiers\nLightfoot Rogue\nMirkwood Bats\nChaos Dragon\nAcademy Manufactor\nBrazen Dwarf\nIron Mastiff\nChaos Channeler\nLosheel, Clockwork Scholar\nReckless Fireweaver\nSecuritron Squadron\nVihaan, Goldwaker\nSteel Overseer\nRuin Grinder\nAlibou, Ancient Witness\nDarksteel Juggernaut\nTeshar, Ancestor's Apostle\nJor Kadeen, the Prevailer\nPia and Kiran Nalaar\nPlundering Barbarian\nHoarding Ogre\nPatron of the Arts\nNothic\nJan Jansen, Chaos Crafter\nClay Golem\nNadier's Nightblade\nContraband Livestock\nWyll's Reversal\nDeadly Dispute\nRevivify\nSix-Sided Die\nFarideh's Fireball\nBerserker's Frenzy\nCrackling Doom\nFake Your Own Death\nChaos Warp\nCritical Hit\nDispatch\nRootborn Defenses\nMyrkul's Edict\nDanse Macabre\nAttempted Murder\nCircuits Act\nRecruitment Drive\nSlight Malfunction\nHour of Reckoning\nAustere Command\nCathartic Reunion\nOrganic Extinction\nThunderwave\nTreasure Chest\nIdol of Oblivion\nStrength-Testing Hammer\nSol Ring\nWand of Wonder\nCommander's Sphere\nSeer's Lantern\nArcane Signet\nGolem Foundry\nBarbarian Class\nNight Shift of the Living Dead\nIntangible Virtue\nPriority Boarding\nCommand Tower\nTreasure Vault\nNomad Outpost\nTemple of Triumph\nRugged Prairie\nFurycalm Snarl\nForeboding Ruins\nTainted Peak\nDesolate Mire\nFetid Heath\nIsolated Chapel\nTainted Field\nTerramorphic Expanse\nTemple of the False God\nExotic Orchard\nMyriad Landscape\n7 Mountain\n7 Plains\n6 Swamp"
      }
    ]
  },
  {
    "id": "2026-12-09-mr-house-cambios",
    "nota": "Mejoras baratas y bombas para Mr. House",
    "ops": [
      {
        "op": "cambio",
        "deck": "mr-house",
        "entra": "Professional Face-Breaker",
        "sale": "Fake Your Own Death",
        "grupo": "Más tesoros",
        "porque": "Tesoro cada vez que tus criaturas hacen daño a un jugador; con un tesoro, exilias la de arriba y la puedes jugar.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "mr-house",
        "entra": "Pitiless Plunderer",
        "sale": "Revivify",
        "grupo": "Más tesoros",
        "porque": "Tesoro cada vez que muere otra criatura tuya: los robots que cambias o pierdes se vuelven combustible.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "mr-house",
        "entra": "Mahadi, Emporium Master",
        "sale": "Rootborn Defenses",
        "grupo": "Más tesoros",
        "porque": "Al final de tu turno, un tesoro por cada criatura que murió. Barato y en tus colores.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "mr-house",
        "entra": "Vexing Puzzlebox",
        "sale": "Seer's Lantern",
        "grupo": "Más dados",
        "porque": "Da maná de cualquier color y tira un d20 cada vez; con 100 contadores trae todos los artefactos de tu biblioteca.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "mr-house",
        "entra": "Component Pouch",
        "sale": "Commander's Sphere",
        "grupo": "Más dados",
        "porque": "Tira un d20 cada turno y da dos manás de colores distintos.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "mr-house",
        "entra": "Delina, Wild Mage",
        "sale": "Teshar, Ancestor's Apostle",
        "grupo": "Más dados",
        "porque": "Tira un d20 al atacar y copia una criatura tuya; con 15+ puede repetir.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "mr-house",
        "entra": "Anim Pakal, Thousandth Moon",
        "sale": "Iron Mastiff",
        "grupo": "Robo y motor",
        "porque": "Crea gnomos artefacto al atacar: más artefactos para Steel Overseer y Jor Kadeen. Iron Mastiff te puede pegar a ti.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "mr-house",
        "entra": "Skullclamp",
        "sale": "Darksteel Juggernaut",
        "grupo": "Robo y motor",
        "porque": "Robas 2 cada vez que muere la criatura equipada. Con tokens es de lo mejor que hay.",
        "estado": "need"
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Ancient Copper Dragon",
        "porque": "La bomba ideal: d20 tesoros cada vez que pega. Muy cara."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Ancient Gold Dragon",
        "porque": "d20 dragoncitos voladores cada vez que pega."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Ancient Brass Dragon",
        "porque": "d20 al pegar: reanimas criaturas de cualquier cementerio con ese valor total."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Goldspan Dragon",
        "porque": "Tesoro al atacar y tus tesoros dan 2 manás: Mr. House tira el doble de dados."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Smothering Tithe",
        "porque": "Tesoros cada vez que un rival roba y no paga 2. Muy cara."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Wurmcoil Engine",
        "porque": "Artefacto enorme con vínculo vital que deja dos 3/3 al morir."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Hellkite Tyrant",
        "porque": "Te quedas con todos los artefactos del rival al que le pega."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Akroma's Will",
        "porque": "Remate: vuelo, doble daño, indestructible y protección para toda tu mesa de robots."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Teferi's Protection",
        "porque": "Protección total por un turno contra barridos o ataques. Muy cara."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Reckless Endeavor",
        "porque": "Barrido con 2d12 que además te da esa cantidad de tesoros."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Revel in Riches",
        "porque": "Tesoro cada vez que muere una criatura rival; con 10 tesoros, ganas."
      },
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Brass's Bounty",
        "porque": "Un tesoro por cada tierra: un turno gigante de Mr. House."
      }
    ]
  }
];
