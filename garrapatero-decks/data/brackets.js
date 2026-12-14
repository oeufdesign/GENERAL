/* Commander Brackets (beta) — actualización oficial del 14 de diciembre de 2026.
   Fuente: https://magic.wizards.com/en/news/announcements/commander-brackets-beta-update-december-14-2026
   Para actualizar: cambia "fecha" y las listas de Game Changers por categoría.
   Las cartas prohibidas NO van aquí: la app las lee de Scryfall (banned:commander), que siempre está al día. */
window.GP_BRACKETS = {
  fecha: "14 dic. 2026",
  nombres: { 1: "Exhibition", 2: "Battlecruiser", 3: "Clash", 4: "High-Power", 5: "Unlimited" },
  reglas: {
    1: "Temático y flexible. Sin Game Changers, sin varios turnos extra, sin combos de dos cartas, sin destrucción masiva de tierras. ~9 turnos.",
    2: "Partidas largas e incrementales. Sin Game Changers, sin varios turnos extra, sin combos de dos cartas, sin destrucción masiva de tierras. ~8 turnos.",
    3: "Más interacción y consistencia. Hasta 3 Game Changers, ninguno de maná rápido. Sin varios turnos extra, sin combos de dos cartas, sin destrucción masiva de tierras. ~7 turnos.",
    4: "Mazos explosivos y afinados. Hasta 6 Game Changers, máximo 3 de maná rápido. Se permiten turnos extra y combos de dos cartas. Sin destrucción masiva de tierras. ~5 turnos.",
    5: "Sin restricciones (incluye cEDH)."
  },
  // Sol Ring no cuenta como Game Changer ni como maná rápido.
  gameChangers: {
    "Disrupción": ["Aura Shards", "Braids, Cabal Minion", "Cyclonic Rift", "Drannith Magistrate", "Farewell", "Fierce Guardianship", "Force of Will", "Glacial Chasm", "Grand Arbiter Augustin IV", "Humility", "Narset, Parter of Veils", "Notion Thief", "Opposition Agent", "Orcish Bowmasters", "Teferi's Protection", "Tergrid, God of Fright", "The Tabernacle at Pendrell Vale"],
    "Tutores": ["Crop Rotation", "Demonic Consultation", "Demonic Tutor", "Enlightened Tutor", "Entomb", "Gamble", "Gifts Ungiven", "Imperial Seal", "Intuition", "Mystical Tutor", "Natural Order", "Survival of the Fittest", "Tainted Pact", "Vampiric Tutor", "Worldly Tutor"],
    "Ventaja de recursos": ["Bolas's Citadel", "Field of the Dead", "Griselbrand", "Jeska's Will", "Mana Drain", "Necropotence", "Rhystic Study", "Seedborn Muse", "Smothering Tithe", "Sylvan Primordial", "The One Ring"],
    "Maná rápido": ["Ancient Tomb", "Chrome Mox", "Gaea's Cradle", "Gemstone Caverns", "Grim Monolith", "Lion's Eye Diamond", "Mana Vault", "Mishra's Workshop", "Mox Amber", "Mox Diamond", "Mox Opal", "Serra's Sanctum"],
    "Piezas de combo": ["Ad Nauseam", "Displacer Kitten", "Thassa's Oracle", "Underworld Breach"]
  }
};
