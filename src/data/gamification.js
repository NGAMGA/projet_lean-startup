
/*
  RÈGLES DE JEU (MVP)

  Tout est regroupé ici pour pouvoir ajuster le barème facilement.
  Le cashback est SIMULÉ : aucun vrai paiement n'est effectué.

  Règles de l'équipe :
  - 1 achat = 25 XP fixes.
  - Le cashback vaut 5 % du montant de l'achat, versé en euros sur le solde.
  - Les points de fidélité dépendent du montant dépensé.
  - Combo : un achat dans un autre commerce le même jour double les points.
  - Les 3 premiers niveaux demandent 250 XP chacun, puis 500 XP.
  - Un booster est offert à chaque passage de niveau.
*/

import { trouverCommerce } from "./commerces.js";

// Les "points" (appelés "liens" dans le code) : 100 points = un bon de 5 €.
export const VALEUR_BON_LIENS = 100;

export const REGLES = {
  cashbackPct: 5,
  pointsParEuro: 1,
  xpParAchat: 25,
  comboMultiplicateur: 2,
  bonusParcours: 50,
};

// Les niveaux sont conservés pour le calcul des XP et l'attribution des boosters.
export const NIVEAUX = [
  { niveau: 1, nom: "Curieuse", xpRequis: 0, gain: {} },
  { niveau: 2, nom: "Flâneuse", xpRequis: 250, gain: { boosters: 1 } },
  { niveau: 3, nom: "Exploratrice", xpRequis: 500, gain: { boosters: 1 } },
  { niveau: 4, nom: "Guide du quartier", xpRequis: 750, gain: { boosters: 1 } },
  { niveau: 5, nom: "Ambassadrice", xpRequis: 1250, gain: { boosters: 1 } },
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

// Barre de progression : "180 / 250 XP" donne 72 %.
export function progression(xp) {
  const suivant = niveauSuivant(xp);
  if (!suivant) return 100;
  return Math.min(100, Math.round((xp / suivant.xpRequis) * 100));
}

/* ---------- Parcours (quêtes) ---------- */

export const PARCOURS = [
  {
    id: "centre",
    nom: "Centre historique",
    description: "Pousse les portes du cœur de Rennes.",
    emoji: "🏛️",
    badge: "Gardien du centre",
    etapes: ["librairie-saint-germain", "its-only", "la-bijouterie-ethique", "olives-et-saveurs"],
  },
  {
    id: "livres",
    nom: "Les chemins de la lecture",
    description: "Quatre librairies indépendantes à explorer.",
    emoji: "📚",
    badge: "Rat de bibliothèque",
    etapes: ["librairie-le-failler", "la-courte-echelle", "librairie-saint-germain", "librairie-greenwich"],
  },
  {
    id: "trouvailles",
    nom: "Chasse aux trouvailles",
    description: "Mode, bijoux et vinyles : les pépites de Rennes.",
    emoji: "🛍️",
    badge: "Chineuse",
    etapes: ["beau-jour", "antoine-et-colette", "atelier-septentrion", "groove-rennes"],
  },
  {
    id: "gourmand",
    nom: "Tour gourmand",
    description: "Les épiceries fines à goûter.",
    emoji: "🧺",
    badge: "Fin gourmet",
    etapes: ["olives-et-saveurs", "delizioso", "les-sucres-sales"],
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

// Le parcours en cours le plus avancé.
export function queteDuMoment(visites) {
  const enCours = PARCOURS
    .map((p) => ({ parcours: p, av: avancementParcours(p, visites) }))
    .filter((x) => !x.av.termine)
    .sort((a, b) => b.av.faites / b.av.total - a.av.faites / a.av.total);

  return enCours[0] || null;
}

/* ---------- Badges (calculés, pas stockés) ---------- */

export function badgesDe(etat) {
  const badges = [];

  if (Object.values(etat.visites).some((v) => v > 0)) {
    badges.push({ id: "premier-pas", nom: "Premier pas", emoji: "👣" });
  }

  if (etat.xp >= NIVEAUX[2].xpRequis) {
    badges.push({ id: "exploratrice", nom: "Exploratrice", emoji: "🧭" });
  }

  for (const p of PARCOURS) {
    if (avancementParcours(p, etat.visites).termine) {
      badges.push({ id: p.id, nom: p.badge, emoji: p.emoji });
    }
  }

  if (etat.xp >= NIVEAUX[3].xpRequis) {
    badges.push({ id: "guide", nom: "Guide du quartier", emoji: "🗺️" });
  }

  return badges;
}

/* ---------- Combo du jour ---------- */

export function jourISO() {
  return new Date().toLocaleDateString("sv-SE");
}

// Commerces où l'on a déjà acheté aujourd'hui.
export function comboDuJour(etat) {
  return etat.combo.date === jourISO() ? etat.combo.shops : [];
}

// Le combo est actif si on a déjà acheté aujourd'hui dans un AUTRE commerce.
export function comboActif(etat, shopId) {
  return comboDuJour(etat).some((id) => id !== shopId);
}

/* ---------- État de départ (profil de démo : Louise) ---------- */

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
    visites: {},
    historique: [],
    combo: { date: jourISO(), shops: [] },
    niveauxAtteints: [1],
  };
}

/* ---------- Calculs (fonctions pures) ---------- */

const arrondi2 = (n) => Math.round(n * 100) / 100;

function appliquerGains(etat, { liens = 0, xp = 0, boosters = 0, solde = 0 }) {
  let s = {
    ...etat,
    solde: arrondi2(etat.solde + solde),
    liens: etat.liens + liens,
    xp: etat.xp + xp,
    boosters: etat.boosters + boosters,
  };

  const niveauxGagnes = [];

  for (const n of NIVEAUX) {
    if (s.xp >= n.xpRequis && !s.niveauxAtteints.includes(n.niveau)) {
      s = {
        ...s,
        niveauxAtteints: [...s.niveauxAtteints, n.niveau],
        boosters: s.boosters + (n.gain.boosters || 0),
      };

      niveauxGagnes.push(n);
    }
  }

  return { etat: s, niveauxGagnes };
}

// Simule le passage en caisse chez un commerçant.
export function appliquerAchat(etat, shopId, montant) {
  const c = trouverCommerce(shopId);
  const montantOk = arrondi2(Math.max(0, montant));
  const aujourdhui = comboDuJour(etat);
  const combo = comboActif(etat, shopId);
  const multiplicateur = combo ? REGLES.comboMultiplicateur : 1;
  const nouvelleBoutique = !((etat.visites[shopId] || 0) > 0);

  const cashbackEuros = arrondi2((montantOk * REGLES.cashbackPct) / 100);

  // Les points dépendent du montant et du combo.
  const pointsBase = Math.max(1, Math.round(montantOk * REGLES.pointsParEuro));
  const points = pointsBase * multiplicateur;

  // Les XP sont fixes pour chaque achat.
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

  const bonusParcours = parcoursTermines.length * REGLES.bonusParcours;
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
    combo: { date: jourISO(), shops: shopsAujourdhui },
    historique: [entree, ...etat.historique],
  };

  const { etat: apres, niveauxGagnes } = appliquerGains(base, {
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
    },
  };
}

/* ---------- Boosters ---------- */

export const LOOT = [
  { poids: 35, titre: "+20 points", detail: "Un petit coup de pouce", gain: { liens: 20 }, rarete: "Commun", emoji: "🪙" },
  { poids: 25, titre: "+30 XP", detail: "Direction la prochaine récompense", gain: { xp: 30 }, rarete: "Commun", emoji: "⚡" },
  { poids: 15, titre: "+1 € de cashback", detail: "Directement sur ton solde", gain: { solde: 1 }, rarete: "Rare", emoji: "💶" },
  { poids: 15, titre: "+50 points", detail: "Joli butin !", gain: { liens: 50 }, rarete: "Rare", emoji: "💎" },
  { poids: 6, titre: "+100 XP", detail: "Un beau bond en avant", gain: { xp: 100 }, rarete: "Rare", emoji: "🚀" },
  { poids: 4, titre: "+3 € de cashback", detail: "Le jackpot du jour !", gain: { solde: 3 }, rarete: "Épique", emoji: "🎟️" },
];

export function ouvrirBooster(etat) {
  if (etat.boosters < 1) return null;

  const total = LOOT.reduce((t, l) => t + l.poids, 0);
  let tirage = Math.random() * total;
  let loot = LOOT[0];

  for (const l of LOOT) {
    tirage -= l.poids;
    if (tirage <= 0) {
      loot = l;
      break;
    }
  }

  const { etat: apres, niveauxGagnes } = appliquerGains(
    { ...etat, boosters: etat.boosters - 1 },
    loot.gain,
  );

  return { etat: apres, loot, niveauxGagnes };
}
