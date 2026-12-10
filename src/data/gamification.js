/*
  RÈGLES DE GAMIFICATION (MVP)

  Tout est regroupé ici pour pouvoir ajuster le barème facilement.
  Le cashback est SIMULÉ : aucun vrai paiement n'est effectué.
*/

export const REGLES = {
  pointsParEuro: 10, // 1 € dépensé = 10 points de fidélité
  xpParAchat: 10, // XP fixe à chaque achat validé
  xpParEuro: 1, // + 1 XP par euro dépensé
  xpBonusNouveauCommerce: 25, // bonus la 1re fois dans un commerce
  delaiEntreDeuxScansMinutes: 60, // anti-abus : 1 scan / commerce / heure
};

export const NIVEAUX = [
  { niveau: 1, nom: "Curieux du coin", xpRequis: 0, recompense: "Bienvenue ! Ton aventure locale commence." },
  { niveau: 2, nom: "Explorateur local", xpRequis: 100, recompense: "1 booster offert" },
  { niveau: 3, nom: "Habitué", xpRequis: 300, recompense: "+1 % de cashback sur tes achats" },
  { niveau: 4, nom: "Ambassadeur du quartier", xpRequis: 600, recompense: "2 boosters + badge Ambassadeur" },
  { niveau: 5, nom: "Gardien du commerce local", xpRequis: 1000, recompense: "+2 % de cashback + badge Gardien" },
];

/* Niveau correspondant à un total d'XP */
export function niveauActuel(xp) {
  let courant = NIVEAUX[0];
  for (const n of NIVEAUX) {
    if (xp >= n.xpRequis) courant = n;
  }
  return courant;
}

/* Niveau suivant (null si niveau max) */
export function niveauSuivant(xp) {
  return NIVEAUX.find((n) => n.xpRequis > xp) || null;
}

/* Pourcentage de progression (0 à 100) vers le niveau suivant */
export function progression(xp) {
  const actuel = niveauActuel(xp);
  const suivant = niveauSuivant(xp);
  if (!suivant) return 100;
  const palier = suivant.xpRequis - actuel.xpRequis;
  return Math.round(((xp - actuel.xpRequis) / palier) * 100);
}

/*
  Calcule ce que gagne l'utilisateur pour un achat.
  montant : montant de l'achat en euros
  commerce : objet commerce (avec le taux "cashback")
  premiereVisite : true si c'est la 1re fois dans ce commerce
*/
export function calculerGains(montant, commerce, premiereVisite) {
  const cashback = Math.round(montant * (commerce.cashback / 100) * 100) / 100;
  const points = Math.round(montant * REGLES.pointsParEuro);
  const xp =
    REGLES.xpParAchat +
    Math.round(montant * REGLES.xpParEuro) +
    (premiereVisite ? REGLES.xpBonusNouveauCommerce : 0);
  return { cashback, points, xp };
}