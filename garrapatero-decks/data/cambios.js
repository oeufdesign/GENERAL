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
    "id": "2026-12-08-coleccion",
    "nota": "Cartas de mi vitrina que entran a Sauron, Riku y Éowyn",
    "ops": [
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Rise of the Dark Realms",
        "sale": "Deep Analysis",
        "grupo": "De mi colección",
        "estado": "have",
        "porque": "Todas las criaturas de todos los cementerios entran bajo tu control, sin sacrificar las tuyas. Remate del plan de cementerio."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Torment of Hailfire",
        "sale": "Decree of Pain",
        "grupo": "De mi colección",
        "estado": "have",
        "porque": "Remate con X: por cada repetición, cada rival pierde 3 vidas a menos que sacrifique un permanente que no sea tierra o descarte una carta."
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Inferno Titan",
        "sale": "Hydra Omnivore",
        "grupo": "De mi colección",
        "estado": "have",
        "porque": "Mismo coste que la Hydra, pero hace 3 de daño repartido al entrar y al atacar. Riku copia eso."
      },
      {
        "op": "cambio",
        "deck": "eowyn",
        "entra": "Ajani Goldmane",
        "sale": "Heirloom Blade",
        "grupo": "De mi colección",
        "estado": "have",
        "porque": "Su −1 pone un contador +1/+1 y vigilancia a todo el ejército; el equipo solo potenciaba a una criatura."
      }
    ]
  },
  {
    "id": "2026-12-09-deshacer",
    "nota": "Deshace cambios que en físico quedaron distintos (Riku y Sauron)",
    "ops": [
      {
        "op": "quitar",
        "deck": "riku",
        "carta": "Inferno Titan"
      },
      {
        "op": "quitar",
        "deck": "riku",
        "carta": "Frontier Siege"
      },
      {
        "op": "quitar",
        "deck": "sauron",
        "carta": "Torment of Hailfire"
      },
      {
        "op": "quitar",
        "deck": "sauron",
        "carta": "Phyrexian Delver"
      }
    ]
  },
  {
    "id": "2026-12-09-ajustes",
    "nota": "Riku: Titán por Vow of Lightning; Frontier Siege irá por Channeler Initiate. Sauron: Hailfire por Cavern-Hoard; Delver pendiente sin salida definida",
    "ops": [
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Inferno Titan",
        "sale": "Vow of Lightning",
        "grupo": "De mi colección",
        "estado": "done",
        "porque": "Hace 3 de daño repartido al entrar y al atacar. Riku copia eso. Por ahora ocupa el espacio de Vow of Lightning."
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Frontier Siege",
        "sale": "Channeler Initiate",
        "grupo": "Robo y motor",
        "estado": "need",
        "porque": "Khans: GG extra en cada una de tus fases principales. Dragons: tus criaturas voladoras pelean al entrar. Cuando llegue, sale Channeler Initiate."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Torment of Hailfire",
        "sale": "Cavern-Hoard Dragon",
        "grupo": "De mi colección",
        "estado": "done",
        "porque": "Remate con X: por cada repetición, cada rival pierde 3 vidas a menos que sacrifique un permanente que no sea tierra o descarte una carta."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Phyrexian Delver",
        "sale": null,
        "grupo": "Fuera los tesoros",
        "estado": "need",
        "porque": "Reanima una criatura al entrar. Falta decidir qué sale (antes era Cavern-Hoard Dragon)."
      }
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
  },
  {
    "id": "2026-12-09-keys-korvold",
    "nota": "Cambia Loot y Arcades por The Master of Keys y Korvold (por comprar)",
    "ops": [
      {
        "op": "mazo",
        "deck": "llaves",
        "reemplaza": "loot",
        "title": "Llaves de Esper",
        "sub": "Por comprar · encantamientos que vuelven",
        "commander": "The Master of Keys",
        "colors": "WUB",
        "wish": true,
        "wishValue": 49,
        "how": [
          "Llenas el cementerio (Mindwrack Harpy, Ripples of Undeath, Tale of Tamiyo) y The Master of Keys le da escape a todos tus encantamientos: los rejuegas exiliando 3 cartas.",
          "Cada encantamiento que entra dispara el paquete 'eerie': Entity Tracker roba, Balemurk Leech drena, Doomwake Giant encoge a los rivales, Sigil of the Empty Throne crea ángeles 4/4.",
          "Mucha remoción en forma de encantamiento (Grasp of Fate, Seals, Unable to Scream) que puedes reusar desde el cementerio."
        ],
        "lista": "Burnished Hart\nShadow Kin\nInquisitive Glimmer\nMesa Enchantress\nStarfield Mystic\nDoomwake Giant\nGhostly Dancers\nScrabbling Skullcrab\nVictor, Valgavoth's Seneschal\nEntity Tracker\nSoaring Lightbringer\nFear of Impostors\nAminatou, Veil Piercer\nMindwrack Harpy\nGremlin Tamer\nNashi, Searcher in the Dark\nBalemurk Leech\nSkullsnap Nuisance\nAlseid of Life's Bounty\nSpirited Companion\nFact or Fiction\nOtherworldly Gaze\nNegate\nDespark\nGlimmerburst\nFeed the Swarm\nAustere Command\nSevinne's Reclamation\nTreasure Cruise\nRavenform\nCut Your Losses\nCurse of the Swine\nEverflowing Chalice\nCommander's Sphere\nModel of Unity\nAzorius Signet\nSoul-Guide Lantern\nSol Ring\nKeys to the House\nThe Bath Song\nDefiled Crypt\nUnderwater Tunnel\nMeat Locker\nAbdel Adrian, Gorion's Ward\nDerelict Attic\nBlind Obedience\nMirrormade\nSigil of the Empty Throne\nGrasp of Fate\nCemetery Tampering\nThe Tale of Tamiyo\nSeal of Cleansing\nCacophony Unleashed\nAll That Glitters\nSeal of Removal\nUnable to Scream\nThe Eldest Reborn\nRipples of Undeath\nMonologue Tax\nRestricted Office\nEvolving Wilds\nTainted Field\nTainted Isle\nCommand Tower\nExotic Orchard\nMyriad Landscape\nField of Ruin\nRoadside Reliquary\nTemple of Silence\nTemple of Enlightenment\nDimir Aqueduct\nSunken Hollow\n11 Island\n9 Plains\n7 Swamp"
      },
      {
        "op": "mazo",
        "deck": "korvold",
        "reemplaza": "arcades",
        "title": "Korvold, sacrificio en Jund",
        "sub": "Por comprar · sacrificar para robar",
        "commander": "Korvold, Fae-Cursed King",
        "colors": "BRG",
        "wish": true,
        "wishValue": 53,
        "how": [
          "Cada vez que sacrificas un permanente, Korvold crece y robas una carta.",
          "Combustible: tierras (Harrow, Springbloom Druid, Sakura-Tribe Elder), tesoros, comida y pistas (Tireless Provisioner, Tireless Tracker) y criaturas.",
          "Mayhem Devil hace daño por cada sacrificio de cualquier jugador; Meren, Victimize y Dread Return traen de vuelta lo que sacrificas."
        ],
        "lista": "Mayhem Devil\nIgnoble Hierarch\nTireless Provisioner\nTireless Tracker\nJuri, Master of the Revue\nWasteland Raider\nMeren of Clan Nel Toth\nWoe Strider\nUndercity Scrounger\nDockside Chef\nPhyrexian Vivisector\nBraids, Cabal Minion\nAron, Benalia's Ruin\nBloodsoaked Champion\nMold Folk\nRot Shambler\nFear of the Dark\nChain Devil\nImpulsive Pilferer\nTimeless Witness\nSpringbloom Druid\nSatyr Wayfinder\nDune Chanter\nSakura-Tribe Elder\nWandertale Mentor\nPitiless Plunderer\nAutumn's Veil\nVillage Rites\nRoiling Regrowth\nHarrow\nRiveteers Charm\nPutrefy\nWindgrace's Judgment\nGrisly Salvage\nEldritch Evolution\nFarseek\nLich-Knights' Conquest\nTaste of Death\nMany Partings\nVictimize\nLively Dirge\nDread Return\nBrass's Bounty\nFaithless Looting\nCasualties of War\nBygone Marvels\nSwiftfoot Boots\nHeaped Harvest\nSol Ring\nArcane Signet\nCommander's Sphere\nMind Stone\nWayfarer's Bauble\nCulling Dais\nGhost Lantern\nShiny Impetus\nThe Mending of Dominaria\nBinding the Old Gods\nDeathreap Ritual\nMoldervine Reclamation\nChthonian Nightmare\nAwakening Zone\nKher Keep\nCommand Tower\nKessig Wolf Run\nEvolving Wilds\nRogue's Passage\nTramway Station\nSmoldering Marsh\nTainted Peak\nViridescent Bog\nGrim Backwoods\nGolgari Rot Farm\nTemple of Abandon\nMossfire Valley\nCinder Glade\nTwisted Landscape\nHidden Nursery\n9 Forest\n8 Swamp\n4 Mountain"
      }
    ]
  },
  {
    "id": "2026-12-09-keys-korvold-cambios",
    "nota": "Mejoras y posibles para Llaves de Esper y Korvold",
    "ops": [
      {
        "op": "cambio",
        "deck": "llaves",
        "entra": "Starfield of Nyx",
        "sale": "Abdel Adrian, Gorion's Ward",
        "grupo": "Motor",
        "porque": "Cada mantenimiento regresa un encantamiento del cementerio al campo. Con The Master of Keys es valor infinito. (~9 USD)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "llaves",
        "entra": "Archon of Sun's Grace",
        "sale": "Gremlin Tamer",
        "grupo": "Encantamientos",
        "porque": "Pegaso 2/2 volador por cada encantamiento que entra: mejor que el gremlin 1/1.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "llaves",
        "entra": "Treacherous Blessing",
        "sale": "Skullsnap Nuisance",
        "grupo": "Robo",
        "porque": "Roba 3 al entrar. Pierdes 1 vida por hechizo, pero si va al cementerio la puedes rejugar con escape.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "llaves",
        "entra": "Omen of the Sea",
        "sale": "Burnished Hart",
        "grupo": "Robo",
        "porque": "Encantamiento con flash que mira 2 y luego se sacrifica para scry: barato y dispara eerie.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "llaves",
        "entra": "Search for Azcanta",
        "sale": "Cut Your Losses",
        "grupo": "Robo",
        "porque": "Surveil cada turno (llena el cementerio para escape) y se transforma en tierra que busca hechizos.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "llaves",
        "entra": "Propaganda",
        "sale": "Keys to the House",
        "grupo": "Protección",
        "porque": "Cada rival paga 2 por criatura para atacarte. Te da tiempo para el motor.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "llaves",
        "entra": "Ghostly Prison",
        "sale": "Model of Unity",
        "grupo": "Protección",
        "porque": "Igual que Propaganda pero en blanco. Las dos juntas frenan a las mesas agresivas. (~7 USD)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "llaves",
        "entra": "Hall of Heliod's Generosity",
        "sale": "Field of Ruin",
        "grupo": "Tierras",
        "porque": "Tierra que pone un encantamiento del cementerio encima de tu biblioteca. (~10 USD)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "llaves",
        "entra": "Orzhov Signet",
        "sale": "Island",
        "grupo": "Maná",
        "porque": "39 tierras es mucho: una tierra menos y una roca más.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "llaves",
        "entra": "Dimir Signet",
        "sale": "Plains",
        "grupo": "Maná",
        "porque": "Igual: queda en 37 tierras con más rocas.",
        "estado": "need"
      },
      {
        "op": "posible",
        "deck": "llaves",
        "carta": "Sphere of Safety",
        "porque": "Protección escalable: rivales pagan por cada encantamiento tuyo."
      },
      {
        "op": "posible",
        "deck": "llaves",
        "carta": "Enduring Innocence",
        "porque": "Roba cuando entran criaturas pequeñas y vuelve como encantamiento al morir."
      },
      {
        "op": "posible",
        "deck": "llaves",
        "carta": "Enduring Curiosity",
        "porque": "Roba con cada criatura que hace daño y vuelve como encantamiento al morir."
      },
      {
        "op": "posible",
        "deck": "llaves",
        "carta": "Animate Dead",
        "porque": "Reanimación que es un encantamiento: con escape la reusas."
      },
      {
        "op": "posible",
        "deck": "llaves",
        "carta": "Phyrexian Arena",
        "porque": "Una carta extra cada turno."
      },
      {
        "op": "posible",
        "deck": "llaves",
        "carta": "Mystic Remora",
        "porque": "Robo explosivo al inicio de la partida; luego lo dejas ir y lo traes con escape."
      },
      {
        "op": "posible",
        "deck": "llaves",
        "carta": "Necropotence",
        "porque": "Robo brutal pagando vida. Muy cara."
      },
      {
        "op": "posible",
        "deck": "llaves",
        "carta": "Smothering Tithe",
        "porque": "Tesoros cada vez que un rival roba y no paga 2. Muy cara."
      },
      {
        "op": "posible",
        "deck": "llaves",
        "carta": "Rhystic Study",
        "porque": "Robas cada vez que un rival lanza algo y no paga 1. Muy cara."
      },
      {
        "op": "cambio",
        "deck": "korvold",
        "entra": "Viscera Seer",
        "sale": "Aron, Benalia's Ruin",
        "grupo": "Sacrificio",
        "porque": "Aron es blanco/negro: no se puede jugar en Jund. Viscera Seer es un sacrificio gratis que dispara a Korvold.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "korvold",
        "entra": "Blood Artist",
        "sale": "Mold Folk",
        "grupo": "Sacrificio",
        "porque": "Drena 1 por cada criatura que muere, de cualquier jugador.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "korvold",
        "entra": "Zulaport Cutthroat",
        "sale": "Phyrexian Vivisector",
        "grupo": "Sacrificio",
        "porque": "Drena a todos los rivales cada vez que muere una criatura tuya.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "korvold",
        "entra": "Goblin Bombardment",
        "sale": "Culling Dais",
        "grupo": "Sacrificio",
        "porque": "Sacrificio gratis que hace 1 de daño: remata partidas con muchas fichas.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "korvold",
        "entra": "Deadly Dispute",
        "sale": "Shiny Impetus",
        "grupo": "Robo",
        "porque": "Sacrificas, robas 2 y te da un tesoro para sacrificar después.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "korvold",
        "entra": "Skullclamp",
        "sale": "Kher Keep",
        "grupo": "Robo",
        "porque": "Robas 2 cada vez que muere la criatura equipada. Con fichas es de lo mejor que hay.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "korvold",
        "entra": "Mahadi, Emporium Master",
        "sale": "Wandertale Mentor",
        "grupo": "Tesoros",
        "porque": "Un tesoro por cada criatura que murió en el turno: más cosas para sacrificar.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "korvold",
        "entra": "Ophiomancer",
        "sale": "Ghost Lantern",
        "grupo": "Sacrificio",
        "porque": "Una serpiente con toque mortal cada mantenimiento: carne fresca para sacrificar.",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "korvold",
        "entra": "Academy Manufactor",
        "sale": "Fear of the Dark",
        "grupo": "Tesoros",
        "porque": "Cada tesoro, comida o pista sale de a tres. Con Tireless Provisioner y Tracker es una locura. (~8 USD)",
        "estado": "need"
      },
      {
        "op": "posible",
        "deck": "korvold",
        "carta": "Ashnod's Altar",
        "porque": "Sacrificar criatura = 2 manás. Base de muchos combos."
      },
      {
        "op": "posible",
        "deck": "korvold",
        "carta": "Phyrexian Altar",
        "porque": "Sacrificar criatura = 1 maná de cualquier color. Muy cara."
      },
      {
        "op": "posible",
        "deck": "korvold",
        "carta": "Grave Pact",
        "porque": "Cada criatura tuya que muere obliga a los rivales a sacrificar una."
      },
      {
        "op": "posible",
        "deck": "korvold",
        "carta": "Dictate of Erebos",
        "porque": "Lo mismo que Grave Pact, con flash."
      },
      {
        "op": "posible",
        "deck": "korvold",
        "carta": "Crucible of Worlds",
        "porque": "Juegas tierras desde el cementerio: sacrificas tierras una y otra vez."
      },
      {
        "op": "posible",
        "deck": "korvold",
        "carta": "Life from the Loam",
        "porque": "Regresa 3 tierras del cementerio a la mano, y se repite con dredge."
      },
      {
        "op": "posible",
        "deck": "korvold",
        "carta": "Bitterblossom",
        "porque": "Una hada 1/1 voladora cada turno: sacrificio gratis eterno."
      },
      {
        "op": "posible",
        "deck": "korvold",
        "carta": "Second Harvest",
        "porque": "Duplica todas tus fichas de una."
      },
      {
        "op": "posible",
        "deck": "korvold",
        "carta": "Tergrid, God of Fright",
        "porque": "Te quedas con lo que los rivales sacrifican o descartan."
      },
      {
        "op": "posible",
        "deck": "korvold",
        "carta": "Toxic Deluge",
        "porque": "El mejor barrido negro; pagas vida en vez de maná."
      }
    ]
  },
  {
    "id": "2026-12-11-sythis",
    "nota": "Sythis reemplaza a Korvold; sale Llaves de Esper",
    "ops": [
      {
        "op": "borrarMazo",
        "deck": "llaves"
      },
      {
        "op": "mazo",
        "deck": "sythis",
        "reemplaza": "korvold",
        "title": "Sythis, encantamientos",
        "sub": "Por comprar · robar con cada encantamiento",
        "commander": "Sythis, Harvest's Hand",
        "colors": "GW",
        "wish": true,
        "wishValue": 117,
        "how": [
          "Cada encantamiento que lanzas te hace robar y ganar vida (Sythis, Enchantress's Presence, Mesa Enchantress, Eidolon of Blossoms, Setessan Champion).",
          "Las auras de maná (Wild Growth, Overgrowth, Fertile Ground) y Sanctum Weaver aceleran muchísimo.",
          "Te proteges con Ghostly Prison, Sterling Grove y Destiny Spinner; cierras con auras en una criatura (Ancestral Mask, Ethereal Armor, Rancor) o con ángeles de Sigil of the Empty Throne."
        ],
        "lista": "Ajani's Chosen\nAlseid of Life's Bounty\nArasta of the Endless Web\nArchon of Sun's Grace\nAuramancer\nCelestial Ancient\nDestiny Spinner\nEidolon of Blossoms\nGenerous Visitor\nHeliod's Pilgrim\nHerald of the Pantheon\nJukai Naturalist\nKami of Transience\nMesa Enchantress\nMichiko's Reign of Truth\nMoon-Blessed Cleric\nSanctum Weaver\nSatyr Enchanter\nSetessan Champion\nSpirited Companion\nStarfield Mystic\nStarnheim Courser\nTrelasarra, Moon Dancer\nWeaver of Harmony\nBrilliant Restoration\nCultivate\nOpen the Armory\nResurgent Belief\nWinds of Rath\nBeast Within\nKarametra's Blessing\nRite of Harmony\nSwords to Plowshares\nAbundant Growth\nAll That Glitters\nAncestral Mask\nBanishing Light\nChains of Custody\nCleric Class\nDarksteel Mutation\nDefenders of Humanity\nEnchantress's Presence\nEthereal Armor\nFertile Ground\nFont of Fertility\nGhostly Prison\nGift of Paradise\nHyena Umbra\nKenrith's Transformation\nLignify\nMeticulous Excavation\nOblivion Ring\nOvergrowth\nRancor\nSeal of Cleansing\nSeal of Primordium\nSigil of the Empty Throne\nSolitary Confinement\nSoul Snare\nSterling Grove\nWhip Silk\nWild Growth\nWolfwillow Haven\nDecanter of Endless Water\nSol Ring\nBlossoming Sands\nBotanical Plaza\nCanopy Vista\nCommand Tower\nEvolving Wilds\nRadiant Grove\nSelesnya Sanctuary\nTemple of Plenty\n11 Forest\n15 Plains"
      }
    ]
  },
  {
    "id": "2026-12-11-sythis-cambios",
    "nota": "Mejoras y posibles para Sythis (precios Card Kingdom)",
    "ops": [
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Verduran Enchantress",
        "sale": "Generous Visitor",
        "grupo": "Robo",
        "porque": "Otra encantadora: robas con cada encantamiento. (CK ~3 USD)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Utopia Sprawl",
        "sale": "Soul Snare",
        "grupo": "Maná",
        "porque": "Aura de 1 maná que duplica un Forest. (CK ~2,8)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Trace of Abundance",
        "sale": "Whip Silk",
        "grupo": "Maná",
        "porque": "Aura barata: el terreno da un maná extra de cualquier color y tiene shroud. (CK ~1,3)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Nyx Lotus",
        "sale": "Kami of Transience",
        "grupo": "Maná",
        "porque": "Da tanto maná como tu devoción al verde o al blanco: en este mazo, muchísimo. (CK ~6,5)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Mirari's Wake",
        "sale": "Brilliant Restoration",
        "grupo": "Motor",
        "porque": "Duplica el maná de tus tierras y les da +1/+1 a tus criaturas. Brilliant Restoration cuesta 8. (CK ~6)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Sphere of Safety",
        "sale": "Defenders of Humanity",
        "grupo": "Protección",
        "porque": "Los rivales pagan por cada encantamiento tuyo para atacarte: con este mazo es casi imposible. (CK ~6,5)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Enduring Innocence",
        "sale": "Starnheim Courser",
        "grupo": "Robo",
        "porque": "Robas cuando entran criaturas pequeñas, y vuelve como encantamiento al morir. (CK ~5)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Kor Spiritdancer",
        "sale": "Moon-Blessed Cleric",
        "grupo": "Robo",
        "porque": "Robas con cada aura y crece +2/+2 por aura. (CK ~1,5)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Elspeth Conquers Death",
        "sale": "Winds of Rath",
        "grupo": "Remoción",
        "porque": "Exilia lo más caro del rival y luego reanima algo tuyo. (CK ~1,5)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Snake Umbra",
        "sale": "Chains of Custody",
        "grupo": "Robo",
        "porque": "Robas cada vez que la criatura encantada hace daño, y la protege. (CK ~2)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Sunpetal Grove",
        "sale": "Plains",
        "grupo": "Tierras",
        "porque": "Tierra de dos colores sin entrar girada. (CK ~0,7)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Scattered Groves",
        "sale": "Plains",
        "grupo": "Tierras",
        "porque": "Tierra de dos colores que se puede ciclar. (CK ~0,5)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Fortified Village",
        "sale": "Plains",
        "grupo": "Tierras",
        "porque": "Tierra de dos colores. (CK ~0,5)",
        "estado": "need"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Argothian Enchantress",
        "porque": "La mejor encantadora: robas con cada encantamiento y tiene shroud. (CK ~75)"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Femeref Enchantress",
        "porque": "Robas cada vez que un encantamiento va al cementerio. (CK ~13)"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Starfield of Nyx",
        "porque": "Regresa un encantamiento del cementerio cada turno. (CK ~12)"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Hall of Heliod's Generosity",
        "porque": "Tierra que recupera encantamientos. (CK ~18)"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Idyllic Tutor",
        "porque": "Busca el encantamiento que necesites. (CK ~17)"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Sanctum of Eternity",
        "porque": "Tierra que devuelve tu comandante a la mano para relanzarlo. (CK ~14)"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Sigarda's Aid",
        "porque": "Auras con flash y equipos que se pegan solos. (CK ~24)"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Aura Shards",
        "porque": "Cada criatura que entra destruye un artefacto o encantamiento rival. (CK ~21)"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Bear Umbra",
        "porque": "Al atacar, destapa todas tus tierras. (CK ~16)"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Doubling Season",
        "porque": "Duplica fichas y contadores. (CK ~43)"
      },
      {
        "op": "posible",
        "deck": "sythis",
        "carta": "Smothering Tithe",
        "porque": "Tesoros cada vez que un rival roba y no paga 2. (CK ~75)"
      }
    ]
  },
  {
    "id": "2026-12-14-deshacer",
    "nota": "Deshace cambios que en físico quedaron distintos (Jodah y Sauron)",
    "ops": [
      {
        "op": "quitar",
        "deck": "jodah",
        "carta": "Swords to Plowshares"
      },
      {
        "op": "quitar",
        "deck": "jodah",
        "carta": "Zacama, Primal Calamity"
      },
      {
        "op": "quitar",
        "deck": "sauron",
        "carta": "Victimize"
      },
      {
        "op": "quitar",
        "deck": "sauron",
        "carta": "Phyrexian Delver"
      },
      {
        "op": "quitar",
        "deck": "sauron",
        "carta": "Blood for Bones"
      }
    ]
  },
  {
    "id": "2026-12-14-ajustes",
    "nota": "Jodah: Anguished Unmaking, Swords por Yawgmoth's, Zacama por Piru. Sauron: Delver y Yawgmoth's en lugar de Victimize y Blood for Bones",
    "ops": [
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Anguished Unmaking",
        "sale": "Mortify",
        "grupo": "Interacción",
        "estado": "done",
        "porque": "Exilia cualquier permanente que no sea tierra; Mortify solo destruía criaturas o encantamientos."
      },
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Swords to Plowshares",
        "sale": "Yawgmoth's Vile Offering",
        "grupo": "Interacción",
        "estado": "done",
        "porque": "Remoción de 1 maná. Yawgmoth's pasa a Sauron."
      },
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Zacama, Primal Calamity",
        "sale": "Piru, the Volatile",
        "grupo": "Remate grande",
        "estado": "have",
        "porque": "Remate legendario de 9 que destapa tus tierras y destruye cosas. Piru cuesta 8 y pide RWB cada mantenimiento. Odric se queda."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Phyrexian Delver",
        "sale": "Smaug, Wicked Worm",
        "grupo": "Más reanimación",
        "estado": "need",
        "porque": "Al entrar reanima la criatura que quieras de tu cementerio. Reemplaza el plan de Victimize."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Yawgmoth's Vile Offering",
        "sale": "Rampaging War Mammoth",
        "grupo": "Más reanimación",
        "estado": "have",
        "porque": "Reanima de cualquier cementerio y destruye una criatura o planeswalker. Viene de Jodah. Reemplaza el plan de Blood for Bones."
      }
    ]
  },
  {
    "id": "2026-12-14-sauron-death-a",
    "nota": "Sauron: sale Phyrexian Delver del plan",
    "ops": [
      {
        "op": "quitar",
        "deck": "sauron",
        "carta": "Phyrexian Delver"
      }
    ]
  },
  {
    "id": "2026-12-14-sauron-death-b",
    "nota": "Sauron: Death Is Irrelevant en lugar de Phyrexian Delver",
    "ops": [
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Death Is Irrelevant",
        "sale": "Smaug, Wicked Worm",
        "grupo": "Más reanimación",
        "estado": "have",
        "porque": "Al final de cada turno reanima una criatura de cualquier cementerio como criatura artefacto, y tus criaturas artefacto son indestructibles: sobreviven a tus propios barridos. Reemplaza el plan de Phyrexian Delver."
      }
    ]
  },
  {
    "id": "2026-12-14-riku-rite-bivouac",
    "nota": "Riku: Rite of Replication y Frontier Bivouac ya están en el mazo (estaban en posibles)",
    "ops": [
      {
        "op": "quitarPosible",
        "deck": "riku",
        "carta": "Rite of Replication"
      },
      {
        "op": "quitarPosible",
        "deck": "riku",
        "carta": "Frontier Bivouac"
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Rite of Replication",
        "sale": "Hydra Omnivore",
        "grupo": "Criaturas para copiar",
        "estado": "done",
        "porque": "Copia una criatura; con kicker, cinco copias. Riku también copia el hechizo."
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Frontier Bivouac",
        "sale": "Rupture Spire",
        "grupo": "Ya hecho",
        "estado": "done",
        "porque": "Tierra de los tres colores que no cobra maná extra al entrar."
      }
    ]
  },
  {
    "id": "2026-12-14-riku-saboteur-a",
    "nota": "Riku: sale Mystic Snake del plan",
    "ops": [
      {
        "op": "quitar",
        "deck": "riku",
        "carta": "Mystic Snake"
      }
    ]
  },
  {
    "id": "2026-12-14-riku-saboteur-b",
    "nota": "Riku: Dominion Saboteur por Colossal Might, ya en el mazo",
    "ops": [
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Dominion Saboteur",
        "sale": "Colossal Might",
        "grupo": "Criaturas para copiar",
        "estado": "done",
        "porque": "Clon: entra como copia de cualquier criatura o artefacto (no legendaria) con sus contadores. Repite efectos al entrar y Riku lo duplica. Reemplaza el plan de Mystic Snake."
      }
    ]
  },
  {
    "id": "2026-12-15-niv-mazo",
    "nota": "Mazo nuevo por comprar: Niv-Mizzet, Parun",
    "ops": [
      {
        "op": "mazo",
        "deck": "niv",
        "title": "Niv-Mizzet, hechizos",
        "sub": "Por comprar · robar y quemar",
        "commander": "Niv-Mizzet, Parun",
        "colors": "UR",
        "wish": true,
        "combo": true,
        "wishValue": 98,
        "how": [
          "Cada carta que robas hace 1 de daño (Niv) y cada instantáneo o conjuro que lanzas te hace robar: bucles de robo y daño.",
          "Curiosity u Ophidian Eye sobre Niv (o Niv-Mizzet, the Firemind) es un combo infinito: por eso cuenta como bracket 4.",
          "Contrahechizos (Counterspell, Negate, Dispel) para proteger el motor; Guttersnipe, Kessig Flamebreather y Electrostatic Field castigan cada hechizo."
        ],
        "lista": "Abrade\nAetherize\nArcane Signet\nArtistic Refusal\nBalmor, Battlemage Captain\nBaral and Kari Zev\nBeacon Bolt\nBig Score\nBlink of an Eye\nBrainstorm\nCathartic Reunion\nChemister's Insight\nClear the Mind\nCommand Tower\nCommander's Sphere\nCounterspell\nCrackling Drake\nCuriosity\nDecanter of Endless Water\nDispel\nDivination\nElectrostatic Field\nEvolving Wilds\nFaithless Looting\nFateful Showdown\nFiremind's Research\nFrantic Search\nGoblin Electromancer\nGuttersnipe\nHighland Lake\nInto the Roil\nIonize\n16 Island\nIzzet Boilerworks\nIzzet Charm\nIzzet Cluestone\nIzzet Guildgate\nIzzet Locket\nIzzet Signet\nKessig Flamebreather\nMeeting of Minds\nMizzium Mortars\nMolten Tributary\n10 Mountain\nMurmuring Mystic\nMystic Retrieval\nNajal, the Storm Runner\nNegate\nNiv-Mizzet, the Firemind\nOphidian Eye\nOpt\nOvika, Enigma Goliath\nPreordain\nPsychosis Crawler\nRal, Storm Conduit\nRavenform\nRewind\nSky Diamond\nSol Ring\nStasis Field\nSwiftwater Cliffs\nTalisman of Creativity\nTalrand, Sky Summoner\nTandem Lookout\nTemple of Epiphany\nThermo-Alchemist\nThird Path Iconoclast\nThrill of Possibility\nTormenting Voice\nTreasure Cruise\nTriskaidekaphile\nUnwind\nWizard Class\nYoung Pyromancer\nZhalfirin Shapecraft"
      }
    ]
  },
  {
    "id": "2026-12-15-niv-cambios",
    "nota": "Mejoras y posibles para Niv-Mizzet (precios Card Kingdom)",
    "ops": [
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Ponder",
        "sale": "Divination",
        "grupo": "Robo",
        "porque": "Filtro de 1 maná mucho mejor que Divination. (CK ~4)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Arcane Denial",
        "sale": "Clear the Mind",
        "grupo": "Contrahechizos",
        "porque": "Contrahechizo de 2 que además te hace robar. (CK ~4)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Expressive Iteration",
        "sale": "Thrill of Possibility",
        "grupo": "Robo",
        "porque": "Ves 3 cartas por 2 manás y juegas una desde el exilio. (CK ~0,4)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Windfall",
        "sale": "Tormenting Voice",
        "grupo": "Robo",
        "porque": "Todos descartan y roban: con Niv cada carta robada hace daño. (CK ~7,5)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Psychic Corrosion",
        "sale": "Cathartic Reunion",
        "grupo": "Remate",
        "porque": "Cada carta que robas muele 2 a cada rival: otra forma de ganar. (CK ~6,5)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Thought Vessel",
        "sale": "Sky Diamond",
        "grupo": "Maná",
        "porque": "Roca que entra sin girar y te quita el límite de mano. (CK ~3,5)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Sulfur Falls",
        "sale": "Izzet Guildgate",
        "grupo": "Tierras",
        "porque": "Tierra de dos colores que casi nunca entra girada. (CK ~0,6)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Shivan Reef",
        "sale": "Island",
        "grupo": "Tierras",
        "porque": "Tierra de dos colores sin entrar girada. (CK ~0,7)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Spirebluff Canal",
        "sale": "Mountain",
        "grupo": "Tierras",
        "porque": "Tierra de dos colores sin entrar girada. (CK ~5,5)",
        "estado": "need"
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Reliquary Tower",
        "sale": "Island",
        "grupo": "Tierras",
        "porque": "Sin límite de mano: con tanto robo, no descartas al final del turno. (CK ~4,5)",
        "estado": "need"
      },
      {
        "op": "posible",
        "deck": "niv",
        "carta": "Swan Song",
        "porque": "Contrahechizo de 1 maná para encantamientos, instantáneos y conjuros. (CK ~18)"
      },
      {
        "op": "posible",
        "deck": "niv",
        "carta": "Jace's Archivist",
        "porque": "Todos descartan y roban cada turno: con Niv, mucho daño. (CK ~13)"
      },
      {
        "op": "posible",
        "deck": "niv",
        "carta": "Steam Vents",
        "porque": "La mejor tierra de dos colores. (CK ~11)"
      },
      {
        "op": "posible",
        "deck": "niv",
        "carta": "Fiery Islet",
        "porque": "Tierra de dos colores que se sacrifica para robar. (CK ~5,5)"
      }
    ]
  },
  {
    "id": "2026-12-15-espiritus-tokens",
    "nota": "Espíritus: token Spirit 1/1 y posibles (sin cambios nuevos)",
    "ops": [
      {
        "op": "token",
        "deck": "espiritus",
        "n": "Spirit",
        "s": "tok-spirit-1-1-tema",
        "img": "https://cards.scryfall.io/normal/front/0/8/082c3bad-3fea-4c3f-8263-4b16139bb32a.jpg?1783937532",
        "pt": "1/1",
        "q": "varios",
        "from": [
          "Honden of Life's Web",
          "Sokenzan, Crucible of Defiance"
        ]
      },
      {
        "op": "posible",
        "deck": "espiritus",
        "carta": "Sanctum of All",
        "porque": "Busca Shrines y duplica sus disparos: tus Honden hacen el doble. (CK ~2)"
      },
      {
        "op": "posible",
        "deck": "espiritus",
        "carta": "Jugan, the Rising Star",
        "porque": "El quinto dragón espíritu de Kamigawa: al morir reparte cinco contadores +1/+1. (CK ~0,5)"
      },
      {
        "op": "posible",
        "deck": "espiritus",
        "carta": "Myojin of Cleansing Fire",
        "porque": "Espíritu que limpia la mesa de criaturas sin tocar las tuyas indestructibles. (CK ~3,5)"
      },
      {
        "op": "posible",
        "deck": "espiritus",
        "carta": "Myojin of Night's Reach",
        "porque": "Espíritu que hace descartar la mano a todos los rivales. (CK ~0,5)"
      },
      {
        "op": "posible",
        "deck": "espiritus",
        "carta": "Unburial Rites",
        "porque": "Reanimación barata con flashback. (CK ~0,4)"
      },
      {
        "op": "posible",
        "deck": "espiritus",
        "carta": "Kaya's Ghostform",
        "porque": "Protege a un dragón espíritu: si muere, vuelve. (CK ~2,8)"
      },
      {
        "op": "posible",
        "deck": "espiritus",
        "carta": "Lightning Greaves",
        "porque": "Prisa y protección para O-Kagachi. (CK ~5,5)"
      }
    ]
  },
  {
    "id": "2026-12-16-sauron-a",
    "nota": "Sauron: alinear con el mazo físico (Blood Crypt, Knollspine) y rehacer Death Is Irrelevant",
    "ops": [
      {
        "op": "quitar",
        "deck": "sauron",
        "carta": "Death Is Irrelevant"
      },
      {
        "op": "carta",
        "deck": "sauron",
        "entra": "Blood Crypt",
        "sale": "Goblin-town"
      }
    ]
  },
  {
    "id": "2026-12-16-sauron-b",
    "nota": "Sauron: Knollspine por Smaug (ya en el mazo) y Death Is Irrelevant por Knollspine",
    "ops": [
      {
        "op": "carta",
        "deck": "sauron",
        "entra": "Knollspine Dragon",
        "sale": "Smaug, Wicked Worm"
      }
    ]
  },
  {
    "id": "2026-12-16-sauron-c",
    "nota": "Sauron: Death Is Irrelevant sale ahora por Knollspine Dragon",
    "ops": [
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Death Is Irrelevant",
        "sale": "Knollspine Dragon",
        "grupo": "Más reanimación",
        "estado": "have",
        "porque": "Al final de cada turno reanima una criatura de cualquier cementerio como criatura artefacto, y tus criaturas artefacto son indestructibles. Smaug ya había salido; Knollspine ocupaba su lugar."
      }
    ]
  },
  {
    "id": "2026-12-16-sauron-d",
    "nota": "Sauron: Entomb, Massacre Wurm y Rune-Scarred Demon pasan de posibles a cambios; combo Griselbrand + Sheoldred en posibles",
    "ops": [
      {
        "op": "quitarPosible",
        "deck": "sauron",
        "carta": "Entomb"
      },
      {
        "op": "quitarPosible",
        "deck": "sauron",
        "carta": "Massacre Wurm"
      },
      {
        "op": "quitarPosible",
        "deck": "sauron",
        "carta": "Rune-Scarred Demon"
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Entomb",
        "sale": "Thrill of Possibility",
        "grupo": "Más reanimación",
        "estado": "need",
        "porque": "Busca la criatura que quieras y la pone directo en el cementerio para reanimarla. Es Game Changer: el mazo pasa a bracket 3. (CK ~20)"
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Massacre Wurm",
        "sale": "Fiery Inscription",
        "grupo": "Blancos para reanimar",
        "estado": "have",
        "porque": "Al entrar, las criaturas rivales tienen -2/-2 y pierden 2 vidas por cada una que muera. Gran blanco para reanimar. (CK ~6)"
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Rune-Scarred Demon",
        "sale": "Lidless Gaze",
        "grupo": "Blancos para reanimar",
        "estado": "need",
        "porque": "Al entrar busca cualquier carta. Reanimado, es un tutor con un 6/6 volador. (CK ~1,8)"
      },
      {
        "op": "posible",
        "deck": "sauron",
        "carta": "Griselbrand",
        "grupo": "Combo (bracket 4)",
        "porque": "COMBO con Sheoldred, the Apocalypse: pagas 7 vidas, robas 7 y Sheoldred te devuelve 14: robas todo el mazo ganando vida. Griselbrand es Game Changer y el combo de dos cartas pone el mazo en bracket 4. Ideal para reanimar. (CK ~45)"
      },
      {
        "op": "posible",
        "deck": "sauron",
        "carta": "Sheoldred, the Apocalypse",
        "grupo": "Combo (bracket 4)",
        "porque": "COMBO con Griselbrand (ver arriba). Sola: ganas 2 vidas cada vez que robas y cada rival pierde 2 cuando roba. (CK ~90)"
      }
    ]
  },
  {
    "id": "2026-12-16-compras",
    "nota": "Cartas compradas el 16 dic.: Riku, Éowyn y Jodah",
    "ops": [
      {
        "op": "estado",
        "deck": "jodah",
        "carta": "Plaza of Heroes",
        "estado": "have"
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Esika's Chariot",
        "sale": "Jedit Ojanen of Efrava",
        "grupo": "Criaturas para copiar",
        "estado": "have",
        "porque": "Entra con dos gatos 2/2 y al atacar copia una ficha tuya: copia las fichas que hace Riku y repite sus efectos al entrar cada turno."
      },
      {
        "op": "quitarPosible",
        "deck": "riku",
        "carta": "Clever Impersonator"
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Clever Impersonator",
        "sale": "Intet, the Dreamer",
        "grupo": "Criaturas para copiar",
        "estado": "have",
        "porque": "Clon de cualquier permanente que no sea tierra: copia lo mejor de la mesa y Riku lo duplica."
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Ezuri's Predation",
        "sale": "Savage Twister",
        "grupo": "Barridos",
        "estado": "have",
        "porque": "Creas un 4/4 por cada criatura rival y cada uno pelea con una: barrido de un solo lado. Riku la puede copiar. Savage Twister mataba también tus criaturas."
      },
      {
        "op": "cambio",
        "deck": "eowyn",
        "entra": "Settle the Wreckage",
        "sale": "Supreme Verdict",
        "grupo": "Búsqueda y removal",
        "estado": "have",
        "porque": "Exilia todas las criaturas que te atacan: barrido de un solo lado. Supreme Verdict mataba también tus humanos y fichas."
      },
      {
        "op": "cambio",
        "deck": "eowyn",
        "entra": "Vanquisher's Banner",
        "sale": "Sunset Revelry",
        "grupo": "Fuerza en combate",
        "estado": "have",
        "porque": "Eliges Human: tus humanos tienen +1/+1 y robas cada vez que lanzas uno."
      }
    ]
  },
  {
    "id": "2026-12-16-samut-estado",
    "nota": "Jodah: Samut, Voice of Dissent ya comprada",
    "ops": [
      {
        "op": "estado",
        "deck": "jodah",
        "carta": "Samut, Voice of Dissent",
        "estado": "have"
      }
    ]
  },
  {
    "id": "2026-12-16-compras-2",
    "nota": "Compras del 16 dic. (2): Riku y Éowyn",
    "ops": [
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Swiftfoot Boots",
        "sale": "Prophetic Prism",
        "grupo": "Protección",
        "estado": "have",
        "porque": "Hexproof y prisa para Riku: es el motor del mazo y no tenía ninguna protección."
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Rapid Hybridization",
        "sale": "Call the Skybreaker",
        "grupo": "Remoción",
        "estado": "have",
        "porque": "Instantáneo de 1 maná: convierte una criatura en un 3/3. Riku lo copia: dos amenazas fuera. Call the Skybreaker costaba 7."
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Glorybringer",
        "sale": "Krosan Tusker",
        "grupo": "Criaturas para copiar",
        "estado": "have",
        "porque": "Dragón rojo con prisa que quema una criatura cada vez que ataca. Más rojo para el mazo."
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Combustible Gearhulk",
        "sale": "Deadwood Treefolk",
        "grupo": "Criaturas para copiar",
        "estado": "have",
        "porque": "Al entrar, el rival elige: robas 3 o recibe daño. Con Riku se repite."
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Blasphemous Act",
        "sale": "Chain Reaction",
        "grupo": "Barridos",
        "estado": "have",
        "porque": "Barrido de emergencia que casi siempre cuesta 1 maná. Mejor que Chain Reaction, que también mataba tus criaturas."
      },
      {
        "op": "estado",
        "deck": "eowyn",
        "carta": "Éowyn, Fearless Knight",
        "estado": "have"
      },
      {
        "op": "cambio",
        "deck": "eowyn",
        "entra": "Swiftfoot Boots",
        "sale": "Wayfarer's Bauble",
        "grupo": "Protección",
        "estado": "have",
        "porque": "Hexproof y prisa para Éowyn: la protege de remoción y la deja atacar apenas entra."
      }
    ]
  },
  {
    "id": "2026-12-16-sauron-notion",
    "nota": "Sauron: vuelve Notion Thief por Darklight Phoenix",
    "ops": [
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Notion Thief",
        "sale": "Darklight Phoenix",
        "grupo": "Disrupción",
        "estado": "have",
        "porque": "Flash: cada carta extra que un rival robe la robas tú. Es Game Changer: con Entomb, Sauron queda con 2 (bracket 3)."
      }
    ]
  },
  {
    "id": "2026-12-16-posibles",
    "nota": "Posibles: Cavern-Hoard Dragon (Mr. House), Emeritus of Woe (Sauron), Mr. Spock (Niv-Mizzet)",
    "ops": [
      {
        "op": "posible",
        "deck": "mr-house",
        "carta": "Cavern-Hoard Dragon",
        "porque": "Ya la tienes (sobró de Sauron). Volador con prisa y trample; se abarata por los artefactos del rival y al pegar te da un tesoro por cada artefacto suyo. Más tesoros = más dados para Mr. House."
      },
      {
        "op": "posible",
        "deck": "sauron",
        "carta": "Emeritus of Woe",
        "porque": "Entra 'preparada': lanzas una copia de Demonic Tutor y buscas cualquier carta. Se vuelve a preparar si mueren 2+ criaturas en tu turno. No es Game Changer según Scryfall. (CK ~18)"
      },
      {
        "op": "posible",
        "deck": "niv",
        "carta": "Mr. Spock, Science Officer",
        "porque": "Cada vez que robarías una carta, robas dos: con Niv-Mizzet cada robo hace daño, así que duplica el daño y el robo."
      }
    ]
  },
  {
    "id": "2026-12-17-riku-a",
    "nota": "Riku: se deshacen Panharmonicon←Vow of Flight y Frontier Siege←Channeler Initiate para reacomodarlos",
    "ops": [
      {
        "op": "quitar",
        "deck": "riku",
        "carta": "Panharmonicon"
      },
      {
        "op": "quitar",
        "deck": "riku",
        "carta": "Frontier Siege"
      }
    ]
  },
  {
    "id": "2026-12-17-riku-b",
    "nota": "Riku: Tireless Provisioner, Koma, Frontier Siege y Panharmonicon reacomodados",
    "ops": [
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Frontier Siege",
        "sale": "Vow of Flight",
        "grupo": "Robo y motor",
        "estado": "have",
        "porque": "Modo Khans: {G}{G} al inicio de cada fase principal tuya, 4 de maná extra por turno para pagar las copias de Riku."
      },
      {
      "op": "cambio",
      "deck": "riku",
      "entra": "Tireless Provisioner",
      "sale": "Channeler Initiate",
      "grupo": "Criaturas para copiar",
      "estado": "have",
      "porque": "Cada tierra que entra te da un Treasure (de cualquier color). Con Cultivate, Kodama's Reach, Wood Elves y compañía es maná extra; copiada con Riku son 2 tesoros por tierra."
    },
      {
      "op": "cambio",
      "deck": "riku",
      "entra": "Koma, Cosmos Serpent",
      "sale": "Champion of Rhonas",
      "grupo": "Criaturas para copiar",
      "estado": "have",
      "porque": "Combo de valor: Dominion Saboteur entra como Koma no legendario, Riku copia el Saboteur y Esika's Chariot copia la ficha. Una serpiente 3/3 por Koma en cada mantenimiento. No es Game Changer."
    },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Panharmonicon",
        "sale": "Armillary Sphere",
        "grupo": "Robo y motor",
        "estado": "need",
        "porque": "Duplica los triggers de entrar, incluido el de Riku: dos copias por criatura. Sphere sobra con Frontier Siege y Springbloom."
      }
    ]
  },
  {
    "id": "2026-12-17-thought-vessel",
    "nota": "Thought Vessel pasa de Éowyn a Niv-Mizzet; Éowyn recibe Fellwar Stone",
    "ops": [
      {
      "op": "cambio",
      "deck": "eowyn",
      "entra": "Fellwar Stone",
      "sale": "Thought Vessel",
      "grupo": "Maná",
      "estado": "have",
      "porque": "Thought Vessel se va para Niv-Mizzet. Fellwar Stone también cuesta 2 y entra sin girar; da cualquier color que puedan producir las tierras de tus rivales. (~1–2 USD)"
    },
      {
        "op": "estado",
        "deck": "niv",
        "carta": "Thought Vessel",
        "estado": "have"
      }
    ]
  },
  {
    "id": "2026-12-17-riku-adrix",
    "nota": "Riku: Adrix and Nev como posible",
    "ops": [
      {
        "op": "posible",
        "deck": "riku",
        "carta": "Adrix and Nev, Twincasters",
        "porque": "Duplica tus fichas: cada copia de Riku, Esika's Chariot o Rite of Replication sale doble sin pagar más. Es legendaria, así que Riku no la copia. No es Game Changer. (~8 USD en Scryfall, ~10 en tienda)"
      }
    ]
  },
  {
    "id": "2026-12-17-sythis-niv-a",
    "nota": "Sythis: vuelve Winds of Rath (se deshace ECD). Niv: Mr. Spock sale de posibles",
    "ops": [
      {
        "op": "quitar",
        "deck": "sythis",
        "carta": "Elspeth Conquers Death"
      },
      {
        "op": "quitarPosible",
        "deck": "niv",
        "carta": "Mr. Spock, Science Officer"
      }
    ]
  },
  {
    "id": "2026-12-17-sythis-niv-b",
    "nota": "Sythis: ECD por Trelasarra. Niv: Mr. Spock y Anthropological Mission",
    "ops": [
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Elspeth Conquers Death",
        "sale": "Trelasarra, Moon Dancer",
        "grupo": "Remoción",
        "estado": "need",
        "porque": "Exilia un permanente caro del rival y luego te devuelve una criatura. Sale Trelasarra (no es encantamiento) para no perder Winds of Rath, el único barrido del mazo."
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Mr. Spock, Science Officer",
        "sale": "Izzet Cluestone",
        "grupo": "Robo",
        "estado": "need",
        "porque": "Cada vez que robarías una carta, robas dos: con Niv-Mizzet duplica el robo y el daño."
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Anthropological Mission",
        "sale": "Izzet Locket",
        "grupo": "Robo",
        "estado": "have",
        "porque": "Cada hechizo que no es criatura te hace robar (y descartar hasta tener 3 contadores): más robos para Niv. De tu colección."
      }
    ]
  },
  {
    "id": "2026-12-17-coleccion",
    "nota": "De la colección: Wizard's Staff (Niv), Roads Go Ever, Ever On y Crested Sunmare (Sythis)",
    "ops": [
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Wizard's Staff",
        "sale": "Commander's Sphere",
        "grupo": "Robo",
        "estado": "have",
        "porque": "Equipada en Niv, sus habilidades se disparan dos veces: cada hechizo roba 2 y cada carta robada hace 2 de daño. Cuesta 2 y equipar 2. De tu colección."
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Roads Go Ever, Ever On",
        "sale": "Decanter of Endless Water",
        "grupo": "Maná",
        "estado": "have",
        "porque": "Saga de 2 maná que trae dos Plains: ramp que además es encantamiento (roba con Sythis y vuelve con Resurgent Belief). Decanter era la única roca de 3 que no es encantamiento. De tu colección."
      },
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Crested Sunmare",
        "sale": "Michiko's Reign of Truth",
        "grupo": "Ejército",
        "estado": "have",
        "porque": "Cada paso final en que ganaste vida crea un caballo 5/5, y los caballos son indestructibles. Sythis te da vida con cada encantamiento. De tu colección."
      }
    ]
  },
  {
    "id": "2026-12-18-jodah-mana",
    "nota": "Jodah: arreglo de maná (Watery Grave, Temple Garden, Stomping Ground, Birds, Chromatic Lantern, Relic of Legends, Three Visits) y Boros Charm conseguido",
    "ops": [
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Watery Grave",
        "sale": "Plains",
        "grupo": "Maná",
        "estado": "have",
        "porque": "Tierra azul/negra que entra sin girar (pagando 2 vidas) y tiene tipos Island y Swamp: Farseek la puede buscar. Sobraban Plains."
      },
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Birds of Paradise",
        "sale": "Instrument of the Bards",
        "grupo": "Maná",
        "estado": "have",
        "porque": "Maná de cualquier color desde el turno 2. Instrument era demasiado lento."
      },
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Chromatic Lantern",
        "sale": "Thran Temporal Gateway",
        "grupo": "Maná",
        "estado": "have",
        "porque": "Todas tus tierras dan maná de cualquier color: resuelve el {W}{U}{B}{R}{G} de Jodah."
      },
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Three Visits",
        "sale": "Rising of the Day",
        "grupo": "Maná",
        "estado": "need",
        "porque": "Busca un Forest sin girar, incluidas Overgrown Tomb y las shocklands con tipo Forest."
      },
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Relic of Legends",
        "sale": "Day of Destiny",
        "grupo": "Maná",
        "estado": "have",
        "porque": "Gira una criatura legendaria para maná de cualquier color. Day of Destiny sobraba: Jodah ya da +X/+X."
      },
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Temple Garden",
        "sale": "Plains",
        "grupo": "Maná",
        "estado": "have",
        "porque": "Verde/blanca sin girar (pagando 2 vidas). Tiene tipo Forest: Three Visits y Nature's Lore la pueden buscar."
      },
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Stomping Ground",
        "sale": "Forest",
        "grupo": "Maná",
        "estado": "have",
        "porque": "Roja/verde sin girar (pagando 2 vidas). Tiene tipos Mountain y Forest: Farseek, Three Visits y Nature's Lore la pueden buscar."
      },
      {
        "op": "estado",
        "deck": "jodah",
        "carta": "Boros Charm",
        "estado": "have"
      }
    ]
  },
  {
    "id": "2026-12-18-riku-adrix",
    "nota": "Riku: Adrix and Nev pasa de posible a cambio (conseguida)",
    "ops": [
      {
        "op": "quitarPosible",
        "deck": "riku",
        "carta": "Adrix and Nev, Twincasters"
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Adrix and Nev, Twincasters",
        "sale": "Avatar of Fury",
        "grupo": "Criaturas para copiar",
        "estado": "have",
        "porque": "Duplica todas tus fichas: cada copia de Riku, Esika's Chariot o Rite of Replication sale doble. Avatar of Fury no tiene efecto al entrar, así que Riku no le sacaba nada."
      }
    ]
  },
  {
    "id": "2026-12-18-sauron-gy-a",
    "nota": "Sauron: Buried Alive sale de posibles",
    "ops": [
      {
        "op": "quitarPosible",
        "deck": "sauron",
        "carta": "Buried Alive"
      }
    ]
  },
  {
    "id": "2026-12-18-sauron-gy-b",
    "nota": "Sauron: más cartas para llenar el cementerio",
    "ops": [
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Buried Alive",
        "sale": "Mirror Universe Intrusion",
        "grupo": "Llenar el cementerio",
        "estado": "need",
        "porque": "Mete 3 criaturas al cementerio por 3 maná. No es Game Changer."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Unmarked Grave",
        "sale": "Goblin Cratermaker",
        "grupo": "Llenar el cementerio",
        "estado": "need",
        "porque": "Entomb de 2 maná: cualquier carta no legendaria al cementerio."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Stitcher's Supplier",
        "sale": "Moria Marauder",
        "grupo": "Llenar el cementerio",
        "estado": "need",
        "porque": "1 maná: pone 3 cartas al cementerio al entrar y 3 más al morir."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Bitter Reunion",
        "sale": "Uglúk of the White Hand",
        "grupo": "Llenar el cementerio",
        "estado": "need",
        "porque": "Descarta una criatura grande y roba 2; después se sacrifica para dar prisa a lo que reviviste."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Glimpse the Unthinkable",
        "sale": "Subjugate the Hobbits",
        "grupo": "Llenar el cementerio",
        "estado": "need",
        "porque": "Apuntándote a ti: 10 cartas al cementerio por 2 maná."
      }
    ]
  },
  {
    "id": "2026-12-18-sauron-curva",
    "nota": "Sauron: bajar la curva con reanimación barata",
    "ops": [
      {
        "op": "quitarPosible",
        "deck": "sauron",
        "carta": "Animate Dead"
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Animate Dead",
        "sale": "Too Greedily, Too Deep",
        "grupo": "Reanimación barata",
        "estado": "need",
        "porque": "Revive cualquier criatura de cualquier cementerio por 2 maná. Too Greedily hacía lo mismo por 7."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Persist",
        "sale": "Ghastly Conscription",
        "grupo": "Reanimación barata",
        "estado": "need",
        "porque": "2 maná: revive una criatura no legendaria (Titanes, Massacre Wurm, Rune-Scarred Demon). Ghastly Conscription costaba 7."
      }
    ]
  },
  {
    "id": "2026-12-18-sauron-compras",
    "nota": "Sauron: conseguidas Stitcher's Supplier, Animate Dead, Glimpse the Unthinkable y Bitter Reunion",
    "ops": [
      {
        "op": "estado",
        "deck": "sauron",
        "carta": "Stitcher's Supplier",
        "estado": "have"
      },
      {
        "op": "estado",
        "deck": "sauron",
        "carta": "Animate Dead",
        "estado": "have"
      },
      {
        "op": "estado",
        "deck": "sauron",
        "carta": "Glimpse the Unthinkable",
        "estado": "have"
      },
      {
        "op": "estado",
        "deck": "sauron",
        "carta": "Bitter Reunion",
        "estado": "have"
      }
    ]
  },
  {
    "id": "2026-12-19-tritones",
    "nota": "Nuevo mazo: Merfolk Regiment (Nauctis, preventa) con 13 cartas de spoiler",
    "ops": [
      {
        "op": "mazo",
        "deck": "tritones",
        "title": "Regimiento Tritón",
        "sub": "Bant · tritones que se giran y convoke · preventa Nauctis (sale 5 feb 2027)",
        "commander": "Captain Hanno Corolean",
        "colors": "WUG",
        "wish": true,
        "wishValue": 49.99,
        "how": [
          "Llena la mesa de tritones: Hanno les da bonus y al final del turno busca otro.",
          "Gira tus tritones para pagar hechizos con convoke y activar a Kumena, Reven's Strategist y compañía.",
          "Las cartas nuevas son spoilers: su texto viene de la filtración y puede cambiar."
        ],
        "lista": "1 Cold-Eyed Selkie\n1 Deepchannel Duelist\n1 Deeproot Elite\n1 Deeproot Historian\n1 Eclipsed Merrow\n1 Emperor Mihail II\n1 Floodpits Drowner\n1 Hakbal of the Surging Soul\n1 Kumena, Tyrant of Orazca\n1 Masked Vandal\n1 Master of the Pearl Trident\n1 Meanders Guide\n1 Merfolk Mistbinder\n1 Merfolk Sovereign\n1 Merrow Reejerey\n1 Mirror Entity\n1 Mist Dancer\n1 Omni-Changeling\n1 Prime Speaker Zegana\n1 Realmwalker\n1 Seafloor Oracle\n1 Singer of Swift Rivers\n1 Stonybrook Banneret\n1 Svyelun of Sea and Sky\n1 Sygg, River Guide\n1 Tatyova, Benthic Druid\n1 Thieving Skydiver\n1 Tishana's Tidebinder\n1 Tishana, Voice of Thunder\n1 True-Name Nemesis\n1 Vodalian Hexcatcher\n1 Vodalian Wave-Knight\n1 Benefactor's Draught\n1 Meeting of Minds\n1 Path to Exile\n1 Swords to Plowshares\n1 Austere Command\n1 Chart a Course\n1 Cleansing Nova\n1 Farseek\n1 Nature's Lore\n1 Three Visits\n1 Deeproot Pilgrimage\n1 Deeproot Waters\n1 Merrow Commerce\n1 Arcane Signet\n1 Herald's Horn\n1 Patchwork Banner\n1 Sol Ring\n1 Vanquisher's Banner\n1 Canopy Vista\n1 Command Tower\n1 Eclipsed Realms\n1 Exotic Orchard\n1 Irrigated Farmland\n1 Prairie Stream\n1 Rain-Slicked Copse\n1 Scattered Groves\n1 Secluded Courtyard\n1 Sodden Verdure\n1 Unclaimed Territory\n1 Wanderwine Hub\n8 Forest\n9 Island\n8 Plains",
        "spoilers": [
          {
            "n": "Captain Hanno Corolean",
            "tipo": "Legendary Creature — Merfolk",
            "txt": "Comandante. Les da un bonus a tus tritones y al final del turno busca un tritón. Tiene un requisito de girar que es una desventaja."
          },
          {
            "n": "Bala, Hammer of Halsia",
            "tipo": "Creature — Leviathan",
            "txt": "Una criatura enorme. Schooling (mecánica nueva): cada vez que lanzas un hechizo, convierte sus contadores +1/+1 en fichas de pez 1/1."
          },
          {
            "n": "Reven's Strategist",
            "tipo": "Creature — Merfolk Advisor",
            "txt": "Gira dos tritones sin girar (puede ser él mismo) para darle Myriad a cualquier criatura."
          },
          {
            "n": "Seasoned Swordsmer",
            "tipo": "Creature — Merfolk",
            "txt": "Ramp en blanco: se gira para dar maná. Con Dive se vuelve imbloqueable."
          },
          {
            "n": "Tideturner Lyrist",
            "tipo": "Creature — Merfolk",
            "txt": "Entra durante el paso de declarar atacantes, redirige una criatura atacante y la vuelve imbloqueable."
          },
          {
            "n": "Wildwater Druid",
            "tipo": "Creature — Merfolk Druid",
            "txt": "3/3. Al entrar, convierte un artefacto o encantamiento de un rival en una Isla."
          },
          {
            "n": "Commander's Rally",
            "tipo": "Sorcery",
            "coste": "7",
            "txt": "Hechizo de reanimación de 7 maná. Texto completo por confirmar."
          },
          {
            "n": "Synchronized Swim",
            "tipo": "Sorcery",
            "coste": "7 · Convoke",
            "txt": "Convoke. Endereza hasta dos criaturas objetivo. Cada una obtiene +2/+2 hasta el final del turno."
          },
          {
            "n": "Maratheon Spectacle",
            "tipo": "Enchantment",
            "coste": "(6)(W)",
            "txt": "Convoke. Al comienzo de cada mantenimiento, crea una ficha de criatura Tritón 1/1."
          },
          {
            "n": "Sea's Tithe",
            "tipo": "Enchantment",
            "txt": "Destello. Convierte en Isla a un comandante o a un permanente que no sea criatura con valor de maná 4 o menos."
          },
          {
            "n": "Pelagic Standard",
            "tipo": "Kindred Artifact — Merfolk",
            "coste": "2",
            "txt": "Roca de 2 maná que ayuda a lanzar tritones. Su segunda habilidad se dispara cuando entran tritones."
          },
          {
            "n": "Diluvian Gyreblade",
            "tipo": "Kindred Artifact — Merfolk Equipment",
            "coste": "(2)(W)",
            "txt": "Equipo que se equipa gratis y da Dive."
          },
          {
            "n": "Turbulent Fields",
            "tipo": "Land",
            "txt": "Tierra Selesnya (verde/blanca). Entra sin girar si controlas 8 o más tierras. Se puede buscar."
          }
        ]
      }
    ]
  },
  {
    "id": "2026-12-19-tritones-posibles",
    "nota": "Tritones: mejoras para comprar antes de que salga Nauctis",
    "ops": [
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Lord of Atlantis",
        "porque": "El señor tritón clásico y no viene en el mazo: +1/+1 e islandwalk a los demás tritones. (~13 USD)"
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Herald of Secret Streams",
        "porque": "Tus criaturas con contadores +1/+1 no se pueden bloquear: con Kumena y Schooling. (~12 USD)"
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Chord of Calling",
        "porque": "Busca cualquier criatura en instantáneo y se paga con convoke. (~7 USD)"
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Lullmage Mentor",
        "porque": "Gira 7 tritones para contrarrestar cualquier hechizo. (~8 USD)"
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Kindred Discovery",
        "porque": "Robas una carta cada vez que entra o ataca un tritón. (~6,5 USD)"
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Merrow Harbinger",
        "porque": "Busca un tritón al entrar. (~3 USD)"
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Arcane Adaptation",
        "porque": "Todas tus criaturas son tritones. (~3,5 USD)"
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Stonybrook Schoolmaster",
        "porque": "Cada vez que se gira crea un tritón 1/1: convoke la gira gratis."
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Fallowsage",
        "porque": "Robas cada vez que se gira."
      }
    ]
  },
  {
    "id": "2026-12-19-sueltas",
    "nota": "Cartas sueltas: Arcane Signet (Sythis), Witch's Cottage (Sauron), Narset's Reversal (Niv)",
    "ops": [
      {
        "op": "cambio",
        "deck": "sythis",
        "entra": "Arcane Signet",
        "sale": "Spirited Companion",
        "grupo": "Maná",
        "estado": "have",
        "porque": "Era el único mazo sin Arcane Signet: roca de 2 que da verde o blanco. Spirited Companion solo robaba una carta."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Witch's Cottage",
        "sale": "Swamp",
        "grupo": "Llenar el cementerio",
        "estado": "have",
        "porque": "Tierra negra que entra sin girar con 3 Swamps más; al entrar así pone una criatura de tu cementerio encima de tu biblioteca."
      },
      {
        "op": "cambio",
        "deck": "niv",
        "entra": "Narset's Reversal",
        "sale": "Zhalfirin Shapecraft",
        "grupo": "Robo",
        "estado": "have",
        "porque": "Copia un instantáneo o conjuro (tuyo o de un rival) y devuelve el original a la mano: dos hechizos más para Niv, o sea más robo y más daño."
      }
    ]
  },
  {
    "id": "2026-12-20-steam-vents-a",
    "nota": "Steam Vents sale de Niv-Mizzet (vuelve la Island)",
    "ops": [
      {
        "op": "quitar",
        "deck": "niv",
        "carta": "Steam Vents"
      }
    ]
  },
  {
    "id": "2026-12-20-steam-vents-b",
    "nota": "Steam Vents pasa a Jodah; Godless Shrine guardada para Mr. House",
    "ops": [
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Steam Vents",
        "sale": "Plains",
        "grupo": "Maná",
        "estado": "have",
        "porque": "Azul/roja sin girar (pagando 2 vidas), con tipos Island y Mountain: Farseek la busca. Jodah la necesita más que Niv, que con dos colores se mueve bien. Quedan 3 básicas de cada tipo."
      },
      {
        "op": "cambio",
        "deck": "mr-house",
        "entra": "Godless Shrine",
        "sale": "Plains",
        "grupo": "Maná",
        "estado": "have",
        "porque": "Blanca/negra sin girar (pagando 2 vidas). Ya la tienes guardada para este mazo."
      }
    ]
  },
  {
    "id": "2026-12-20-havi-a",
    "nota": "Jodah: Havi sale de posibles",
    "ops": [
      {
        "op": "quitarPosible",
        "deck": "jodah",
        "carta": "Havi, the All-Father"
      }
    ]
  },
  {
    "id": "2026-12-20-havi-b",
    "nota": "Jodah: Havi, the All-Father por Odric",
    "ops": [
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Havi, the All-Father",
        "sale": "Odric, Lunarch Marshal",
        "grupo": "Motor legendario",
        "estado": "have",
        "porque": "6/6 de valor de maná 6: buena para disparar a Jodah. Cada vez que muere una legendaria tuya revive otra de menor costo, y con 4 cartas históricas en el cementerio es indestructible. Odric casi no hacía nada en este mazo."
      }
    ]
  },
  {
    "id": "2026-12-20-havi-c",
    "nota": "Jodah: se deshace Havi por Odric (vuelve Odric)",
    "ops": [
      {
        "op": "quitar",
        "deck": "jodah",
        "carta": "Havi, the All-Father"
      }
    ]
  },
  {
    "id": "2026-12-20-havi-d",
    "nota": "Jodah: Havi, the All-Father por Nashi",
    "ops": [
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Havi, the All-Father",
        "sale": "Nashi, Moon's Legacy",
        "grupo": "Motor legendario",
        "estado": "have",
        "porque": "6/6 de valor de maná 6: buena para disparar a Jodah. Cada vez que muere una legendaria tuya revive otra de menor costo, y con 4 cartas históricas en el cementerio es indestructible. Nashi dependía de atacar y de tener legendarias en el cementerio."
      }
    ]
  },
  {
    "id": "2026-12-20-sauron-blood",
    "nota": "Sauron: Blood for Bones por Siege-Gang Commander",
    "ops": [
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Blood for Bones",
        "sale": "Siege-Gang Commander",
        "grupo": "Reanimación barata",
        "estado": "have",
        "porque": "4 maná: sacrificas una criatura (orcos, fichas, Stitcher's Supplier), revives una del cementerio y otra vuelve a tu mano. Siege-Gang no ayudaba al plan de cementerio."
      }
    ]
  },
  {
    "id": "2026-12-20-eowyn-dup-a",
    "nota": "Éowyn: se deshace Mass Appeal por Court of Ire (Court of Ire se queda)",
    "ops": [
      {
        "op": "quitar",
        "deck": "eowyn",
        "carta": "Mass Appeal"
      }
    ]
  },
  {
    "id": "2026-12-20-eowyn-dup-b",
    "nota": "Éowyn: Mass Appeal ocupa el espacio de la carta repetida",
    "ops": [
      {
        "op": "cambio",
        "deck": "eowyn",
        "entra": "Mass Appeal",
        "sale": "Carta por identificar",
        "grupo": "Robo",
        "estado": "need",
        "porque": "El espacio de 'Carta por identificar' era un Harsh Mentor repetido. Mass Appeal entra ahí y Court of Ire se queda: el monarca le sirve más a Éowyn que Earthquake, que también mata a tus criaturas."
      }
    ]
  },
  {
    "id": "2026-12-21-edric-a",
    "nota": "Riku: Phantasmal Image sale de posibles",
    "ops": [
      {
        "op": "quitarPosible",
        "deck": "riku",
        "carta": "Phantasmal Image"
      }
    ]
  },
  {
    "id": "2026-12-21-edric-b",
    "nota": "Edric pasa de Riku a Jodah; Phantasmal Image entra en Riku",
    "ops": [
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Edric, Spymaster of Trest",
        "sale": "Kellan Joins Up",
        "grupo": "Motor legendario",
        "estado": "have",
        "porque": "Robas cada vez que una criatura tuya le hace daño de combate a un rival, y a los rivales les conviene más pegarse entre ellos que a ti. Legendaria de 3: Jodah la puede revelar. Viene de Riku."
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Phantasmal Image",
        "sale": "Edric, Spymaster of Trest",
        "grupo": "Criaturas para copiar",
        "estado": "need",
        "porque": "2 maná: entra como copia de la mejor criatura de la mesa y dispara a Riku. Con Panharmonicon se duplican el efecto de entrar de lo que copia y el trigger de Riku. Edric pasa a Jodah."
      }
    ]
  },
  {
    "id": "2026-12-21-riku-tierras-a",
    "nota": "Riku: Spark Double sale de posibles",
    "ops": [
      {
        "op": "quitarPosible",
        "deck": "riku",
        "carta": "Spark Double"
      }
    ]
  },
  {
    "id": "2026-12-21-riku-tierras-b",
    "nota": "Riku: de 40 a 38 tierras (Spark Double y Reclamation Sage)",
    "ops": [
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Spark Double",
        "sale": "Temple of the False God",
        "grupo": "Criaturas para copiar",
        "estado": "need",
        "porque": "Copia cualquier criatura tuya y la copia no es legendaria (sirve con Koma, Adrix y Edric). Dispara a Riku. Temple of the False God no da maná hasta 5 tierras."
      },
      {
        "op": "cambio",
        "deck": "riku",
        "entra": "Reclamation Sage",
        "sale": "Forest",
        "grupo": "Criaturas para copiar",
        "estado": "need",
        "porque": "Al entrar destruye un artefacto o encantamiento; con la copia de Riku son dos, y con Panharmonicon cuatro. Riku tenía 40 tierras con mucho ramp: queda en 38."
      }
    ]
  },
  {
    "id": "2026-12-21-jodah-kellan-a",
    "nota": "Jodah: se deshace Edric por Kellan Joins Up (vuelve Kellan Joins Up)",
    "ops": [
      {
        "op": "quitar",
        "deck": "jodah",
        "carta": "Edric, Spymaster of Trest"
      }
    ]
  },
  {
    "id": "2026-12-21-jodah-kellan-b",
    "nota": "Jodah: Edric por Kamahl's Druidic Vow",
    "ops": [
      {
        "op": "cambio",
        "deck": "jodah",
        "entra": "Edric, Spymaster of Trest",
        "sale": "Kamahl's Druidic Vow",
        "grupo": "Motor legendario",
        "estado": "have",
        "porque": "Robas cada vez que una criatura tuya le hace daño de combate a un rival, y a los rivales les conviene más pegarse entre ellos. Kamahl's Druidic Vow es mala para Jodah: si la revela la cascada se lanza con X = 0 y no hace nada."
      }
    ]
  },
  {
    "id": "2026-12-29-sauron-bombas",
    "nota": "Sauron: Archon of Cruelty, descartes con valor y bombas baratas como posibles",
    "ops": [
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Archon of Cruelty",
        "sale": "Scourge of the Throne",
        "grupo": "Bombas para reanimar",
        "estado": "need",
        "porque": "Cada vez que entra o ataca: un rival sacrifica una criatura, descarta y pierde 3; tú robas y ganas 3. (~3 USD)"
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Thrill of Possibility",
        "sale": "Armus, Skin of Evil",
        "grupo": "Llenar el cementerio",
        "estado": "have",
        "porque": "2 maná: descartas una criatura grande y robas 2. Ya la tienes."
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Unexpected Windfall",
        "sale": "Decree of Pain",
        "grupo": "Llenar el cementerio",
        "estado": "need",
        "porque": "Descartas una criatura grande, robas 2 y creas 2 tesoros: cementerio y ramp a la vez. Ya tienes Blasphemous Act y Languish como barridos. (~2 USD)"
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Big Score",
        "sale": "Worn Powerstone",
        "grupo": "Llenar el cementerio",
        "estado": "need",
        "porque": "Igual que Unexpected Windfall y además instantáneo. Los tesoros reemplazan el maná de Worn Powerstone. (~0,5 USD)"
      },
      {
        "op": "posible",
        "deck": "sauron",
        "carta": "Burning-Rune Demon",
        "porque": "Al entrar busca 2 cartas distintas: una a tu mano y la otra a tu cementerio (ahí va la bomba para reanimar). (~5 USD)"
      },
      {
        "op": "posible",
        "deck": "sauron",
        "carta": "Doom Whisperer",
        "porque": "6/6 volador con arrollar por 5. Paga 2 vidas: surveil 2, o sea llena tu cementerio cuando quieras. (~4 USD)"
      },
      {
        "op": "posible",
        "deck": "sauron",
        "carta": "Archfiend of Despair",
        "porque": "Los rivales no pueden ganar vida y al final de cada turno pierden otra vez lo que perdieron. (~4 USD)"
      },
      {
        "op": "posible",
        "deck": "sauron",
        "carta": "Junji, the Midnight Sky",
        "porque": "Volador con amenaza; cuando muere, revive una criatura no dragón de cualquier cementerio o hace descartar 2 y perder 2. (~0,6 USD)"
      },
      {
        "op": "posible",
        "deck": "sauron",
        "carta": "Sepulchral Primordial",
        "porque": "Al entrar trae una criatura del cementerio de cada rival a tu lado. (~0,4 USD)"
      }
    ]
  },
  {
    "id": "2026-12-29-sauron-bombas-2",
    "nota": "Sauron: Drakuseth, Body Double y Dragonlord Silumgar",
    "ops": [
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Drakuseth, Maw of Flames",
        "sale": "Gríma, Saruman's Footman",
        "grupo": "Bombas para reanimar",
        "estado": "need",
        "porque": "Cada vez que ataca hace 4 de daño a un objetivo y 3 a otros dos. Con Anger en el cementerio lo revives y atacas ese turno. (~0,5 USD)"
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Body Double",
        "sale": "Treason of Isengard",
        "grupo": "Bombas para reanimar",
        "estado": "need",
        "porque": "5 maná: entra como copia de cualquier criatura de cualquier cementerio. Otra forma de revivir, que además copia las bombas de los rivales. (~0,3 USD)"
      },
      {
        "op": "cambio",
        "deck": "sauron",
        "entra": "Dragonlord Silumgar",
        "sale": "Grishnákh, Brash Instigator",
        "grupo": "Bombas para reanimar",
        "estado": "need",
        "porque": "Volador con toque mortal; al entrar le robas a un rival la mejor criatura o planeswalker mientras lo controles. (~4 USD)"
      }
    ]
  },
  {
    "id": "2027-01-01-tritones-oficial",
    "nota": "Tritones: texto oficial de las cartas nuevas (filtración completa) y 3 posibles",
    "ops": [
      {
        "op": "spoiler",
        "n": "Captain Hanno Corolean",
        "coste": "{1}{G}{W}{U}",
        "tipo": "Legendary Creature — Merfolk Warrior · 3/3",
        "txt": "Los otros Tritones que controlas obtienen +1/+1. Al comienzo de tu paso final, si Captain Hanno Corolean está girado, mira las seis cartas de arriba de tu biblioteca. Puedes poner en el campo una carta de permanente Tritón de valor de maná 3 o menos. Pon el resto en el fondo en orden aleatorio."
      },
      {
        "op": "spoiler",
        "n": "Bala, Hammer of Halsia",
        "coste": "{5}{G}{W}{U}",
        "tipo": "Legendary Creature — Leviathan · 9/9",
        "txt": "Cuando Bala entra, pon dos contadores +1/+1 en cada otra criatura que controlas. Cada otra criatura que no sea ficha que controlas tiene schooling (cada vez que lanzas un hechizo, puedes quitarle un contador +1/+1 para crear una ficha de Pez azul 1/1)."
      },
      {
        "op": "spoiler",
        "n": "Commander's Rally",
        "coste": "{5}{W}{W}",
        "tipo": "Sorcery",
        "txt": "Cada jugador devuelve de su cementerio al campo todas las cartas de criatura que comparten un tipo de criatura con su comandante."
      },
      {
        "op": "spoiler",
        "n": "Diluvian Gyreblade",
        "coste": "{2}{W}",
        "tipo": "Kindred Artifact — Merfolk Equipment",
        "txt": "Cuando entra, anéxalo a un Tritón que controles; esa criatura bucea (no puede ser bloqueada hasta que haga daño de combate atacando). Cuando la criatura equipada le hace daño de combate a un jugador, crea esa cantidad de fichas de Tritón azul 1/1. Equipar {2}."
      },
      {
        "op": "spoiler",
        "n": "Maratheon Spectacle",
        "coste": "{6}{W} (según filtración)",
        "tipo": "Enchantment",
        "txt": "Convoke. Al comienzo de cada mantenimiento, crea una ficha de criatura Tritón 1/1."
      },
      {
        "op": "spoiler",
        "n": "Seasoned Swordsmer",
        "coste": "{2}{W}",
        "tipo": "Creature — Merfolk Warrior · 2/2",
        "txt": "Al inicio del combate en tu turno, puedes girar un Tritón sin girar que controles; si lo haces, esta criatura bucea. Cuando le hace daño de combate a un jugador que controla más tierras que tú, puedes buscar una Plains básica y ponerla en el campo girada."
      },
      {
        "op": "spoiler",
        "n": "Reven's Strategist",
        "coste": "{2}{U}",
        "tipo": "Creature — Merfolk Advisor · 2/4",
        "txt": "Al inicio del combate en tu turno, puedes girar dos Tritones sin girar que controles. Cuando lo haces, la criatura objetivo gana myriad hasta el final del turno (al atacar, crea copias atacando a cada otro oponente; se exilian al final del combate)."
      },
      {
        "op": "spoiler",
        "n": "Tideturner Lyrist",
        "coste": "{1}{U}",
        "tipo": "Creature — Merfolk Bard · 2/1",
        "txt": "Destello. Cuando entra durante el paso de declarar atacantes, puedes cambiar a qué jugador o permanente ataca una criatura atacante objetivo, y puedes hacer que esa criatura bucee."
      },
      {
        "op": "spoiler",
        "n": "Sea's Tithe",
        "coste": "{1}{U}",
        "tipo": "Enchantment — Aura",
        "txt": "Destello. Encantar un permanente de un oponente con valor de maná 4 o menos. El permanente encantado es una tierra Isla incolora sin otros tipos ni habilidades."
      },
      {
        "op": "spoiler",
        "n": "Pelagic Standard",
        "coste": "{1}{G}",
        "tipo": "Kindred Artifact — Merfolk",
        "txt": "{T}: agrega un maná de cualquier color; gástalo solo en hechizos de Tritón. Cuando entra una criatura Tritón tuya, pon un contador +1/+1 en un comandante objetivo que controles."
      },
      {
        "op": "spoiler",
        "n": "Wildwater Druid",
        "coste": "{2}{G}",
        "tipo": "Creature — Merfolk Druid · 3/3",
        "txt": "Cuando entra, por cada jugador, elige hasta un artefacto o encantamiento que no sea criatura que controle. Esos permanentes se ponen boca abajo: son tierras Isla sin otros tipos ni habilidades."
      },
      {
        "op": "spoiler",
        "n": "Synchronized Swim",
        "coste": "{5}{G}{U}",
        "tipo": "Sorcery",
        "txt": "Convoke. Roba una carta por cada criatura que controlas."
      },
      {
        "op": "spoiler",
        "n": "Turbulent Fields",
        "coste": "",
        "tipo": "Land — Forest Plains",
        "txt": "{T}: agrega {G} o {W}. Entra girada a menos que tus oponentes controlen ocho o más tierras."
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Springleaf Drum",
        "porque": "Gira a Hanno (o a cualquier tritón) para dar maná: así Hanno está girado en tu paso final y busca un tritón gratis. (~0,5 USD)"
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Adept Watershaper",
        "porque": "Tritón 3/4: tus otras criaturas giradas son indestructibles. Protege contra barridos en un mazo que gira todo. (~1 USD)"
      },
      {
        "op": "posible",
        "deck": "tritones",
        "carta": "Kopala, Warden of Waves",
        "porque": "Los hechizos y habilidades de rivales que apunten a tus tritones cuestan {2} más."
      }
    ]
  }
];
