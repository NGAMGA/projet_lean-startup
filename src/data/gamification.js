/*
  RÈGLES DE JEU (MVP)

  Tout est regroupé ici pour pouvoir ajuster le barème facilement.
  Le cashback est SIMULÉ : aucun vrai paiement n'est effectué.

  Principe de la maquette : les XP viennent des découvertes, des parcours et
  des combos, JAMAIS du montant dépensé. Le cashback (en "liens") vient,
  lui, du montant dépensé.
*/
import { trouverCommerce } from "./commerces.js";

export const LIENS_PAR_EURO = 20; // 20 liens = 1 € (100 liens = un bon de 5 €)
export const VALEUR_BON_LIENS = 100;

export const REGLES = {
  xpNouvelleBoutique: 50,
  xpAchat: 10,
  xpParcoursTermine: 100,
  boosterParcoursTermine: 1,
  comboParPalier: 5, // % de réduction par boutique déjà visitée aujourd'hui
  comboMax: 3, // réduction maximale : 15 %
};

export const NIVEAUX = [
  { niveau: 1, nom: "Curieuse", xpRequis: 0, recompense: "Bienvenue dans l'aventure !", gain: {} },
  { niveau: 2, nom: "Flâneuse", xpRequis: 200, recompense: "1 booster offert", gain: { boosters: 1 } },
  { niveau: 3, nom: "Exploratrice", xpRequis: 500, recompense: "Le badge Exploratrice et 1 booster", gain: { boosters: 1 } },
  { niveau: 4, nom: "Guide du quartier", xpRequis: 1000, recompense: "Un bon de 5 € et le titre Guide du quartier", gain: { liens: 100 } },
  { niveau: 5, nom: "Ambassadrice", xpRequis: 2000, recompense: "Un bon de 10 € et 2 boosters", gain: { liens: 200, boosters: 2 } },
];

export function niveauActuel(xp) {
  let courant = NIVEAUX[0];
  for (const n of NIVEAUX) if (xp >= n.xpRequis) courant = n;
  return courant;
}

export function niveauSuivant(xp) {
  return NIVEAUX.find((n) => n.xpRequis > xp) || null;
}

// Même logique que la maquette : "620 / 1000 XP" et une barre à 62 %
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
    etapes: ["boulangerie-hoche", "thierry-bouvier", "librairie-saint-germain", "librairie-greenwich"],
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
    id: "gourmand",
    nom: "Tour gourmand",
    description: "Les meilleures boulangeries du quartier.",
    emoji: "🥐",
    badge: "Fin gourmet",
    etapes: ["boulangerie-hoche", "grand-pere-jules", "la-tete-enfarinee", "boulangerie-respire"],
  },
];

export function avancementParcours(parcours, visites) {
  const visitee = (id) => (visites[id] || 0) > 0;
  const faites = parcours.etapes.filter(visitee).length;
  const prochaine = parcours.etapes.find((id) => !visitee(id)) || null;
  return { faites, total: parcours.etapes.length, prochaine, termine: faites === parcours.etapes.length };
}

// Le parcours en cours le plus avancé
export function queteDuMoment(visites) {
  const enCours = PARCOURS.map((p) => ({ parcours: p, av: avancementParcours(p, visites) }))
    .filter((x) => !x.av.termine)
    .sort((a, b) => b.av.faites / b.av.total - a.av.faites / a.av.total);
  return enCours[0] || null;
}

/* ---------- Badges (calculés, pas stockés) ---------- */

export function badgesDe(etat) {
  const badges = [];
  if (Object.values(etat.visites).some((v) => v > 0)) badges.push({ id: "premier-pas", nom: "Premier pas", emoji: "👣" });
  if (etat.xp >= NIVEAUX[2].xpRequis) badges.push({ id: "exploratrice", nom: "Exploratrice", emoji: "🧭" });
  for (const p of PARCOURS) {
    if (avancementParcours(p, etat.visites).termine) badges.push({ id: p.id, nom: p.badge, emoji: p.emoji });
  }
  if (etat.xp >= NIVEAUX[3].xpRequis) badges.push({ id: "guide", nom: "Guide du quartier", emoji: "🗺️" });
  return badges;
}

/* ---------- Combo du jour ---------- */

export function jourISO() {
  return new Date().toLocaleDateString("sv-SE"); // AAAA-MM-JJ, heure locale
}

export function comboDuJour(etat) {
  return etat.combo.date === jourISO() ? etat.combo.shops : [];
}

export function reductionCombo(nbBoutiquesAujourdhui) {
  return Math.min(nbBoutiquesAujourdhui, REGLES.comboMax) * REGLES.comboParPalier;
}

/* ---------- État de départ (profil de démo : Léa M.) ---------- */

export function etatInitial() {
  return {
    version: 1,
    membreId: "LM-2610-0042",
    prenom: "Léa",
    nom: "Léa M.",
    membreDepuis: "octobre",
    xp: 620,
    liens: 340, // 3 bons de 5 € + 40 liens
    boosters: 2,
    visites: { "boulangerie-hoche": 1, "thierry-bouvier": 2, "librairie-le-failler": 1 },
    historique: [],
    combo: { date: jourISO(), shops: ["thierry-bouvier"] },
    niveauxAtteints: [1, 2, 3],
  };
}

/* ---------- Calculs (fonctions pures : elles ne modifient pas l'état reçu) ---------- */

const arrondi2 = (n) => Math.round(n * 100) / 100;

function appliquerGains(etat, { liens = 0, xp = 0, boosters = 0 }) {
  let s = { ...etat, liens: etat.liens + liens, xp: etat.xp + xp, boosters: etat.boosters + boosters };
  const niveauxGagnes = [];
  for (const n of NIVEAUX) {
    if (s.xp >= n.xpRequis && !s.niveauxAtteints.includes(n.niveau)) {
      s = {
        ...s,
        niveauxAtteints: [...s.niveauxAtteints, n.niveau],
        liens: s.liens + (n.gain.liens || 0),
        boosters: s.boosters + (n.gain.boosters || 0),
      };
      niveauxGagnes.push(n);
    }
  }
  return { etat: s, niveauxGagnes };
}

// Simule le passage en caisse chez un commerçant
export function appliquerAchat(etat, shopId, montant) {
  const c = trouverCommerce(shopId);
  const montantOk = arrondi2(Math.max(0, montant));
  const aujourdhui = comboDuJour(etat);
  const dejaVuAujourdhui = aujourdhui.includes(shopId);
  const nouvelleBoutique = !((etat.visites[shopId] || 0) > 0);

  const reductionPct = dejaVuAujourdhui ? 0 : reductionCombo(aujourdhui.length);
  const paye = arrondi2(montantOk * (1 - reductionPct / 100));
  const cashbackEuros = arrondi2((paye * c.cashback) / 100);
  const liensGagnes = Math.round(cashbackEuros * LIENS_PAR_EURO);
  const xpAchat = nouvelleBoutique ? REGLES.xpNouvelleBoutique : REGLES.xpAchat;

  const visites = { ...etat.visites, [shopId]: (etat.visites[shopId] || 0) + 1 };
  const parcoursTermines = PARCOURS.filter(
    (p) => !avancementParcours(p, etat.visites).termine && avancementParcours(p, visites).termine,
  );
  const xpParcours = parcoursTermines.length * REGLES.xpParcoursTermine;
  const boostersParcours = parcoursTermines.length * REGLES.boosterParcoursTermine;

  const shopsAujourdhui = dejaVuAujourdhui ? aujourdhui : [...aujourdhui, shopId];
  const entree = {
    id: Date.now(),
    shopId,
    montant: montantOk,
    paye,
    reductionPct,
    liens: liensGagnes,
    xp: xpAchat + xpParcours,
    date: new Date().toISOString(),
  };

  const base = {
    ...etat,
    visites,
    combo: { date: jourISO(), shops: shopsAujourdhui },
    historique: [entree, ...etat.historique],
  };
  const { etat: apres, niveauxGagnes } = appliquerGains(base, {
    liens: liensGagnes,
    xp: xpAchat + xpParcours,
    boosters: boostersParcours,
  });

  return {
    etat: apres,
    recap: {
      commerce: c,
      montant: montantOk,
      paye,
      reductionPct,
      cashbackEuros,
      liens: liensGagnes,
      xpAchat,
      nouvelleBoutique,
      parcoursTermines,
      xpParcours,
      niveauxGagnes,
      comboApres: shopsAujourdhui.length,
    },
  };
}

/* ---------- Boosters ---------- */

export const LOOT = [
  { poids: 40, titre: "+20 liens", detail: "Un petit coup de pouce", gain: { liens: 20 }, rarete: "Commun", emoji: "🪙" },
  { poids: 25, titre: "+30 XP", detail: "Direction le niveau suivant", gain: { xp: 30 }, rarete: "Commun", emoji: "⚡" },
  { poids: 20, titre: "+50 liens", detail: "Joli butin !", gain: { liens: 50 }, rarete: "Rare", emoji: "💎" },
  { poids: 10, titre: "+100 XP", detail: "Un gros bond en avant", gain: { xp: 100 }, rarete: "Rare", emoji: "🚀" },
  { poids: 5, titre: "Un bon de 5 €", detail: "100 liens d'un coup", gain: { liens: 100 }, rarete: "Épique", emoji: "🎟️" },
];

export function ouvrirBooster(etat) {
  if (etat.boosters < 1) return null;
  const total = LOOT.reduce((t, l) => t + l.poids, 0);
  let tirage = Math.random() * total;
  let loot = LOOT[0];
  for (const l of LOOT) {
    tirage -= l.poids;
    if (tirage <= 0) { loot = l; break; }
  }
  const { etat: apres, niveauxGagnes } = appliquerGains({ ...etat, boosters: etat.boosters - 1 }, loot.gain);
  return { etat: apres, loot, niveauxGagnes };
}