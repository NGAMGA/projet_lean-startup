

/*
  RÈGLES DE JEU (MVP)

  - 1 achat = 25 XP fixes.
  - Cashback de 5 % sur les achats.
  - Les points de fidélité dépendent du montant dépensé.
  - Un achat dans un autre commerce le même jour double les points.
  - Les niveaux restent internes : ils ne sont pas affichés à l'utilisateur.
  - Chaque passage de niveau attribue une récompense.
  - Les boosters restent indépendants des niveaux.
*/

import { trouverCommerce } from "./commerces.js";

export const VALEUR_BON_LIENS = 100;

export const REGLES = {
  cashbackPct: 5,
  pointsParEuro: 1,
  xpParAchat: 25,
  comboMultiplicateur: 2,
  bonusParcours: 50,
};

export const NIVEAUX = [
  { niveau: 1, nom: "Curieuse", xpRequis: 0, gain: {} },
  {
    niveau: 2,
    nom: "Flâneuse",
    xpRequis: 250,
    gain: { solde: 1 },
  },
  {
    niveau: 3,
    nom: "Exploratrice",
    xpRequis: 500,
    gain: { xp: 50 },
  },
  {
    niveau: 4,
    nom: "Guide du quartier",
    xpRequis: 750,
    gain: { solde: 2 },
  },
  {
    niveau: 5,
    nom: "Ambassadrice",
    xpRequis: 1250,
    gain: { xp: 100 },
  },
];

export function niveauActuel(xp) {
  let courant = NIVEAUX[0];

  for (const n of NIVEAUX) {
    if (xp >= n.xpRequis) courant = n;
  }

  return courant;
}

export function niveauSuivant(xp) {
  return NIVEAUX.find((n) => n.xpRequis > xp) || null;
}

export function progression(xp) {
  const courant = niveauActuel(xp);
  const suivant = niveauSuivant(xp);

  if (!suivant) return 100;

  const xpDansNiveau = xp - courant.xpRequis;
  const xpNecessaires = suivant.xpRequis - courant.xpRequis;

  return Math.min(
    100,
    Math.max(0, Math.round((xpDansNiveau / xpNecessaires) * 100)),
  );
}

/* ---------- Parcours ---------- */

export const PARCOURS = [
  {
    id: "centre",
    nom: "Centre historique",
    description: "Pousse les portes du cœur de Rennes.",
    emoji: "🏛️",
    badge: "Gardien du centre",
    etapes: [
      "librairie-saint-germain",
      "its-only",
      "la-bijouterie-ethique",
      "olives-et-saveurs",
    ],
  },
  {
    id: "livres",
    nom: "Les chemins de la lecture",
    description: "Quatre librairies indépendantes à explorer.",
    emoji: "📚",
    badge: "Rat de bibliothèque",
    etapes: [
      "librairie-le-failler",
      "la-courte-echelle",
      "librairie-saint-germain",
      "librairie-greenwich",
    ],
  },
  {
    id: "trouvailles",
    nom: "Chasse aux trouvailles",
    description: "Mode, bijoux et vinyles : les pépites de Rennes.",
    emoji: "🛍️",
    badge: "Chineuse",
    etapes: [
      "beau-jour",
      "antoine-et-colette",
      "atelier-septentrion",
      "groove-rennes",
    ],
  },
  {
    id: "gourmand",
    nom: "Tour gourmand",
    description: "Les épiceries fines à goûter.",
    emoji: "🧺",
    badge: "Fin gourmet",
    etapes: [
      "olives-et-saveurs",
      "delizioso",
      "les-sucres-sales",
    ],
  },
];

export function avancementParcours(parcours, visites) {
  const visitee = (id) => (visites[id] || 0) > 0;
  const faites = parcours.etapes.filter(visitee).length;
  const prochaine = parcours.etapes.find((id) => !visitee(id)) || null;

  return {
    faites,
    total: parcours.etapes.length,
    prochaine,
    termine: faites === parcours.etapes.length,
  };
}

export function queteDuMoment(visites) {
  const enCours = PARCOURS
    .map((p) => ({
      parcours: p,
      av: avancementParcours(p, visites),
    }))
    .filter((x) => !x.av.termine)
    .sort(
      (a, b) =>
        b.av.faites / b.av.total - a.av.faites / a.av.total,
    );

  return enCours[0] || null;
}

/* ---------- Badges ---------- */

export function badgesDe(etat) {
  const badges = [];

  if (Object.values(etat.visites).some((v) => v > 0)) {
    badges.push({
      id: "premier-pas",
      nom: "Premier pas",
      emoji: "👣",
    });
  }

  if (etat.xp >= NIVEAUX[2].xpRequis) {
    badges.push({
      id: "exploratrice",
      nom: "Exploratrice",
      emoji: "🧭",
    });
  }

  for (const p of PARCOURS) {
    if (avancementParcours(p, etat.visites).termine) {
      badges.push({
        id: p.id,
        nom: p.badge,
        emoji: p.emoji,
      });
    }
  }

  if (etat.xp >= NIVEAUX[3].xpRequis) {
    badges.push({
      id: "guide",
      nom: "Guide du quartier",
      emoji: "🗺️",
    });
  }

  return badges;
}

/* ---------- Combo du jour ---------- */

export function jourISO() {
  return new Date().toLocaleDateString("sv-SE");
}

export function comboDuJour(etat) {
  return etat.combo.date === jourISO() ? etat.combo.shops : [];
}

export function comboActif(etat, shopId) {
  return comboDuJour(etat).some((id) => id !== shopId);
}

/* ---------- État initial ---------- */

export function etatInitial() {
  return {
    version: 3,
    membreId: "LM-2610-0042",
    prenom: "Louise",
    nom: "Louise M.",
    membreDepuis: "octobre",
    xp: 0,
    solde: 0,
    liens: 0,
    boosters: 0,
    boucliers: 0,
    visites: {},
    historique: [],
    combo: {
      date: jourISO(),
      shops: [],
    },
    niveauxAtteints: [1],
    serieQuetes: {
      nombre: 0,
      derniereSemaine: null,
      semaineVerifiee: null,
    },
  };
}

/* ---------- Calcul des gains ---------- */

const arrondi2 = (n) => Math.round(n * 100) / 100;

function appliquerGains(
  etat,
  { liens = 0, xp = 0, boosters = 0, solde = 0, boucliers = 0 },
) {
  let s = {
    ...etat,
    solde: arrondi2((etat.solde || 0) + solde),
    liens: (etat.liens || 0) + liens,
    xp: (etat.xp || 0) + xp,
    boosters: (etat.boosters || 0) + boosters,
    boucliers: Math.min(
      1,
      (etat.boucliers || 0) + boucliers,
    ),
  };

  const niveauxGagnes = [];
  const recompensesNiveaux = [];
  const niveauxDejaAtteints = [...(s.niveauxAtteints || [1])];

  // Chaque niveau et sa récompense ne sont attribués qu'une seule fois.
  for (const n of NIVEAUX) {
    if (
      s.xp >= n.xpRequis &&
      !niveauxDejaAtteints.includes(n.niveau)
    ) {
      niveauxDejaAtteints.push(n.niveau);
      niveauxGagnes.push(n);

      const gain = n.gain || {};

      if (gain.solde) {
        s.solde = arrondi2(s.solde + gain.solde);
      }

      if (gain.xp) {
        s.xp += gain.xp;
      }

      if (gain.liens) {
        s.liens += gain.liens;
      }

      recompensesNiveaux.push({
        niveau: n.niveau,
        gain,
      });
    }
  }

  s = {
    ...s,
    niveauxAtteints: niveauxDejaAtteints,
  };

  return {
    etat: s,
    niveauxGagnes,
    recompensesNiveaux,
  };
}

/*
  Ajoute des XP en utilisant le même système de progression.
  Les bonus XP des campagnes et des boosters peuvent donc
  également déclencher une récompense de niveau.
*/
export function ajouterXP(etat, montant) {
  return appliquerGains(etat, { xp: montant }).etat;
}

/* ---------- Achat ---------- */

export function appliquerAchat(etat, shopId, montant) {
  const c = trouverCommerce(shopId);
  const montantOk = arrondi2(Math.max(0, montant));
  const aujourdhui = comboDuJour(etat);
  const combo = comboActif(etat, shopId);
  const multiplicateur = combo
    ? REGLES.comboMultiplicateur
    : 1;

  const nouvelleBoutique = !((etat.visites[shopId] || 0) > 0);

  const cashbackEuros = arrondi2(
    (montantOk * REGLES.cashbackPct) / 100,
  );

  const pointsBase = Math.max(
    1,
    Math.round(montantOk * REGLES.pointsParEuro),
  );

  const points = pointsBase * multiplicateur;
  const xpAchat = REGLES.xpParAchat;

  const visites = {
    ...etat.visites,
    [shopId]: (etat.visites[shopId] || 0) + 1,
  };

  const parcoursTermines = PARCOURS.filter(
    (p) =>
      !avancementParcours(p, etat.visites).termine &&
      avancementParcours(p, visites).termine,
  );

  const bonusParcours =
    parcoursTermines.length * REGLES.bonusParcours;

  const xpTotal = xpAchat + bonusParcours;
  const liensTotal = points + bonusParcours;

  const shopsAujourdhui = aujourdhui.includes(shopId)
    ? aujourdhui
    : [...aujourdhui, shopId];

  const entree = {
    id: Date.now(),
    shopId,
    montant: montantOk,
    paye: montantOk,
    cashback: cashbackEuros,
    liens: liensTotal,
    xp: xpTotal,
    combo,
    date: new Date().toISOString(),
  };

  const base = {
    ...etat,
    visites,
    combo: {
      date: jourISO(),
      shops: shopsAujourdhui,
    },
    historique: [entree, ...etat.historique],
  };

  const {
    etat: apres,
    niveauxGagnes,
    recompensesNiveaux,
  } = appliquerGains(base, {
    liens: liensTotal,
    solde: cashbackEuros,
    xp: xpTotal,
  });

  return {
    etat: apres,
    recap: {
      commerce: c,
      montant: montantOk,
      cashbackEuros,
      points,
      pointsBase,
      xp: xpTotal,
      xpAchat,
      combo,
      multiplicateur,
      nouvelleBoutique,
      parcoursTermines,
      bonusParcours,
      niveauxGagnes,
      recompensesNiveaux,
    },
  };
}

/* ---------- Boosters et récompenses aléatoires ---------- */

// Les poids représentent les probabilités relatives de tirage.
// Le bouclier est volontairement rare.
export const LOOT = [
  {
    poids: 33,
    titre: "+20 points",
    detail: "Un petit coup de pouce pour tes récompenses.",
    gain: { liens: 20 },
    rarete: "Commun",
    emoji: "🪙",
  },
  {
    poids: 24,
    titre: "+30 XP",
    detail: "Direction la prochaine récompense !",
    gain: { xp: 30 },
    rarete: "Commun",
    emoji: "⚡",
  },
  {
    poids: 14,
    titre: "+1 € de cashback",
    detail: "Directement ajouté à ton solde.",
    gain: { solde: 1 },
    rarete: "Rare",
    emoji: "💶",
  },
  {
    poids: 14,
    titre: "+50 points",
    detail: "Joli butin pour tes prochaines récompenses.",
    gain: { liens: 50 },
    rarete: "Rare",
    emoji: "💎",
  },
  {
    poids: 6,
    titre: "+100 XP",
    detail: "Un beau bond dans ta progression.",
    gain: { xp: 100 },
    rarete: "Rare",
    emoji: "🚀",
  },
  {
    poids: 6,
    titre: "+3 € de cashback",
    detail: "Une belle surprise directement sur ton solde.",
    gain: { solde: 3 },
    rarete: "Épique",
    emoji: "🎟️",
  },
  {
    poids: 2,
    titre: "Bouclier de série",
    detail: "Protège ta série si tu manques une semaine.",
    gain: { boucliers: 1 },
    rarete: "Épique",
    emoji: "🛡️",
  },
  {
    poids: 1,
    titre: "+4 € de cashback",
    detail: "Le jackpot Roka !",
    gain: { solde: 4 },
    rarete: "Épique",
    emoji: "🏆",
  },
];

export function ouvrirBooster(etat) {
  if (etat.boosters < 1) return null;

  // Si le joueur possède déjà un bouclier,
  // il ne peut pas en gagner un deuxième.
  const recompensesDisponibles = LOOT.filter(
    (loot) =>
      !(loot.gain.boucliers && (etat.boucliers || 0) >= 1),
  );

  const total = recompensesDisponibles.reduce(
    (somme, loot) => somme + loot.poids,
    0,
  );

  let tirage = Math.random() * total;
  let loot = recompensesDisponibles[0];

  for (const recompense of recompensesDisponibles) {
    tirage -= recompense.poids;

    if (tirage <= 0) {
      loot = recompense;
      break;
    }
  }

  const {
    etat: apres,
    niveauxGagnes,
    recompensesNiveaux,
  } = appliquerGains(
    {
      ...etat,
      boosters: etat.boosters - 1,
    },
    loot.gain,
  );

  return {
    etat: apres,
    loot,
    niveauxGagnes,
    recompensesNiveaux,
  };
}
