/*
  COMMERCES DE RENNES (PROTOTYPE)

  Noms, types et adresses : commerces indépendants réels de Rennes
  (sources : Unidivers, Mappy, Gault&Millau, Justacote, annuaires en ligne).

  À VÉRIFIER AVANT LA DÉMO :
  - lat / lng : coordonnées APPROXIMATIVES. Google Maps > clic droit sur la
    boutique > clic sur les chiffres pour les copier.
  - horaires : INDICATIFS pour la démo (certains viennent d'annuaires en ligne).
  - cashback : taux unique de 5 %, SIMULÉ. Ces commerçants n'ont pas validé de
    partenariat avec Roka.

  Pour ajouter un commerce : copie un bloc et change les valeurs.
  famille : une des 6 catégories de FAMILLES (sert aux filtres).
  quartier : sert à la recherche (ex. "Sainte-Anne").
  mots : produits vendus, pour que la recherche trouve "collier", "vinyle"...
*/

// Les 6 catégories affichées dans l'onglet Boutiques
export const FAMILLES = ["Mode", "Livres", "Disques", "Jouets", "Bijoux", "Épiceries"];

// Position simulée de l'utilisatrice (place de la République, Rennes)
export const USER_POS = { lat: 48.1098, lng: -1.6786, nom: "Place de la République" };

// Construit une table d'horaires : jours (0 = dimanche … 6 = samedi)
const h = (jours, ouvre, ferme) =>
  Object.fromEntries(jours.map((j) => [j, [ouvre, ferme]]));

export const commerces = [
  /* ---------------- Livres ---------------- */
  {
    id: "librairie-le-failler",
    nom: "Librairie Le Failler",
    famille: "Livres",
    categorie: "Librairie",
    quartier: "Saint-Georges",
    adresse: "8 rue Saint-Georges, 35000 Rennes",
    lat: 48.1133,
    lng: -1.6744,
    cashback: 5,
    mots: "livres romans bandes dessinées bd essais littérature auteurs café",
    description:
      "Grande librairie indépendante de l'hyper-centre, avec un espace café et des rencontres d'auteurs.",
    horaires: h([1, 2, 3, 4, 5, 6], "10:00", "19:00"),
  },
  {
    id: "la-courte-echelle",
    nom: "La Courte Échelle",
    famille: "Livres",
    categorie: "Librairie jeunesse",
    quartier: "République",
    adresse: "26-30 rue Vasselot, 35000 Rennes",
    lat: 48.1096,
    lng: -1.68,
    cashback: 5,
    mots: "livres jeunesse enfants albums jouets éducatifs loisirs créatifs",
    description:
      "Librairie 100 % jeunesse, indépendante, sur deux étages, près de la place de la République.",
    horaires: h([2, 3, 4, 5, 6], "10:00", "19:00"),
  },
  {
    id: "librairie-saint-germain",
    nom: "Librairie Saint-Germain",
    famille: "Livres",
    categorie: "Librairie",
    quartier: "Mairie",
    adresse: "6 rue Nationale, 35000 Rennes",
    lat: 48.1136,
    lng: -1.6793,
    cashback: 5,
    mots: "livres romans essais littérature",
    description:
      "Librairie historique de la rue Nationale, ouverte depuis 1850 et fidèle à son indépendance.",
    horaires: h([1, 2, 3, 4, 5, 6], "09:30", "19:00"),
  },
  {
    id: "librairie-greenwich",
    nom: "Librairie Greenwich",
    famille: "Livres",
    categorie: "Librairie VO",
    quartier: "Mairie",
    adresse: "1 rue Jean Jaurès, 35000 Rennes",
    lat: 48.1117,
    lng: -1.6791,
    cashback: 5,
    mots: "livres anglais version originale vo langues étrangères",
    description: "Librairie historique du centre, spécialisée dans les livres en version originale.",
    horaires: h([2, 3, 4, 5, 6], "10:00", "19:00"),
  },

  /* ---------------- Disques ---------------- */
  {
    id: "its-only",
    nom: "It's Only",
    famille: "Disques",
    categorie: "Disquaire",
    quartier: "Mairie",
    adresse: "3 rue Jean Jaurès, 35000 Rennes",
    lat: 48.1118,
    lng: -1.6789,
    cashback: 5,
    mots: "disques vinyles vinyl cd musique rock",
    description: "Disquaire indépendant du centre de Rennes, pour les amateurs de vinyles.",
    horaires: h([2, 3, 4, 5, 6], "11:00", "19:00"),
  },
  {
    id: "groove-rennes",
    nom: "Groove Rennes",
    famille: "Disques",
    categorie: "Disquaire",
    quartier: "Sainte-Anne",
    adresse: "2 rue de la Motte-Fablet, 35000 Rennes",
    lat: 48.1147,
    lng: -1.6822,
    cashback: 5,
    mots: "disques vinyles vinyl musique soul funk",
    description: "Disquaire indépendant de la rue de la Motte-Fablet.",
    horaires: h([2, 3, 4, 5, 6], "11:00", "19:00"),
  },
  {
    id: "rockin-bones",
    nom: "Rockin' Bones",
    famille: "Disques",
    categorie: "Disquaire",
    quartier: "Sainte-Anne",
    adresse: "7 rue de la Motte-Fablet, 35000 Rennes",
    lat: 48.1148,
    lng: -1.6826,
    cashback: 5,
    mots: "disques vinyles vinyl musique rock punk",
    description: "Disquaire indépendant installé dans une cour, en face de Groove Rennes.",
    horaires: h([2, 3, 4, 5, 6], "11:00", "19:00"),
  },

  /* ---------------- Jouets ---------------- */
  {
    id: "le-temple-du-jeu",
    nom: "Le Temple du Jeu",
    famille: "Jouets",
    categorie: "Jouets et jeux",
    quartier: "Saint-Georges",
    adresse: "14 rue du Capitaine Alfred Dreyfus, 35000 Rennes",
    lat: 48.1127,
    lng: -1.6757,
    cashback: 5,
    mots: "jouets jeux jeux de société puzzles cadeaux enfants",
    description: "Magasin de jouets et de jeux du centre-ville.",
    // Horaires issus d'un annuaire en ligne (lun-sam 10h-12h30 et 13h30-19h)
    horaires: h([1, 2, 3, 4, 5, 6], "10:00", "19:00"),
  },
  {
    id: "la-maison-de-zazou",
    nom: "La Maison de Zazou",
    famille: "Jouets",
    categorie: "Jouets et loisirs",
    quartier: "Halles",
    adresse: "12 rue Bertrand, 35000 Rennes",
    lat: 48.1121,
    lng: -1.6812,
    cashback: 5,
    mots: "jouets peluches puzzles jeux de construction jouets en bois déguisements puériculture bébé cadeaux",
    description:
      "Jeux et jouets pour tous âges : peluches, jeux de société, puzzles, jouets en bois, déguisements.",
    // Horaires issus d'un annuaire en ligne (lun 10h30-19h, mar-sam 10h-19h)
    horaires: h([1, 2, 3, 4, 5, 6], "10:00", "19:00"),
  },

  /* ---------------- Bijoux ---------------- */
  {
    id: "atelier-septentrion",
    nom: "Atelier Septentrion",
    famille: "Bijoux",
    categorie: "Bijouterie créateur",
    quartier: "République",
    adresse: "12 rue Victor Hugo, 35000 Rennes",
    lat: 48.1109,
    lng: -1.681,
    cashback: 5,
    mots: "bijoux bijouterie bague bagues collier colliers bracelet bracelets boucles d'oreilles chevalière argent or cadeau",
    description:
      "Boutique-atelier de bijoux : chevalières, bagues, colliers, bracelets, boucles d'oreilles. Réparation de bijoux.",
    // Horaires issus d'un annuaire en ligne (mar-sam 11h-19h)
    horaires: h([2, 3, 4, 5, 6], "11:00", "19:00"),
  },
  {
    id: "la-bijouterie-ethique",
    nom: "La Bijouterie Éthique",
    famille: "Bijoux",
    categorie: "Bijouterie éthique",
    quartier: "Mairie",
    adresse: "8 rue d'Argentré, 35000 Rennes",
    lat: 48.1122,
    lng: -1.6772,
    cashback: 5,
    mots: "bijoux bijouterie bague bagues collier colliers pendentif pendentifs boucles d'oreilles montre alliance or argent éthique cadeau",
    description:
      "Bijoux créés à l'atelier : bagues, boucles d'oreilles, pendentifs, alliances en or équitable.",
    // Horaires indicatifs (mar-sam 10h30-19h)
    horaires: h([2, 3, 4, 5, 6], "10:30", "19:00"),
  },

  /* ---------------- Mode ---------------- */
  {
    id: "beau-jour",
    nom: "Beau Jour",
    famille: "Mode",
    categorie: "Mode responsable",
    quartier: "République",
    adresse: "9 rue Victor Hugo, 35000 Rennes",
    lat: 48.1108,
    lng: -1.6808,
    cashback: 5,
    mots: "vêtements mode femme homme enfant chaussures accessoires sac maroquinerie bijoux fantaisie collier déco éthique",
    description:
      "Vêtements, chaussures et accessoires de marques éthiques et écoresponsables, avec des créateurs locaux.",
    // Horaires issus d'un annuaire en ligne (lun 14h-19h, mar-sam 10h30-19h)
    horaires: { 1: ["14:00", "19:00"], ...h([2, 3, 4, 5, 6], "10:30", "19:00") },
  },
  {
    id: "antoine-et-colette",
    nom: "Antoine & Colette",
    famille: "Mode",
    categorie: "Friperie vintage",
    quartier: "Sainte-Anne",
    adresse: "21 rue Poullain-Duparc, 35000 Rennes",
    lat: 48.1137,
    lng: -1.6808,
    cashback: 5,
    mots: "friperie vintage seconde main vêtements vestes sacs bagagerie années 70 80",
    description: "Friperie spécialisée dans les années 70-80 : vestes, sacs, bagagerie.",
    horaires: h([2, 3, 4, 5, 6], "11:00", "19:00"),
  },
  {
    id: "tout-flamme",
    nom: "Tout Flamme",
    famille: "Mode",
    categorie: "Friperie",
    quartier: "Sainte-Anne",
    adresse: "39 rue Poullain-Duparc, 35000 Rennes",
    lat: 48.1139,
    lng: -1.6813,
    cashback: 5,
    mots: "friperie vintage seconde main vêtements pièces coups de coeur",
    description: "Friperie qui mise sur les coups de cœur : des pièces choisies, pas un stock anonyme.",
    horaires: h([2, 3, 4, 5, 6], "11:00", "19:00"),
  },
  {
    id: "la-vague-friperie",
    nom: "La Vague Friperie",
    famille: "Mode",
    categorie: "Friperie",
    quartier: "Parlement",
    adresse: "6 rue Édith-Cavell, 35000 Rennes",
    lat: 48.1121,
    lng: -1.6835,
    cashback: 5,
    mots: "friperie vintage seconde main vêtements luxe",
    description: "Friperie à la sélection soignée, du vintage au plus luxueux.",
    horaires: h([2, 3, 4, 5, 6], "11:00", "19:00"),
  },

  /* ---------------- Épiceries ---------------- */
  {
    id: "olives-et-saveurs",
    nom: "Olives et Saveurs",
    famille: "Épiceries",
    categorie: "Épicerie fine",
    quartier: "Halles",
    adresse: "Halles centrales, place Honoré Commeurec, 35000 Rennes",
    lat: 48.1127,
    lng: -1.6787,
    cashback: 5,
    mots: "épicerie fine épices huile huiles olives conserves sauces produits traiteur cadeau gourmand",
    description: "Épicerie fine des Halles centrales : épices Roellinger, huiles, conserves et sauces.",
    horaires: h([2, 3, 4, 5, 6], "08:00", "19:00"),
  },
  {
    id: "delizioso",
    nom: "Delizioso",
    famille: "Épiceries",
    categorie: "Épicerie fine",
    quartier: "Sainte-Anne",
    adresse: "14 rue d'Antrain, 35000 Rennes",
    lat: 48.116,
    lng: -1.6825,
    cashback: 5,
    mots: "épicerie fine produits italiens pâtes huile cadeau gourmand",
    description: "Épicerie fine de la rue d'Antrain.",
    horaires: h([2, 3, 4, 5, 6], "10:00", "19:00"),
  },
  {
    id: "les-sucres-sales",
    nom: "Les Sucrés Salés de Saint-Hélier",
    famille: "Épiceries",
    categorie: "Épicerie fine",
    quartier: "Saint-Hélier",
    adresse: "79 rue Saint-Hélier, 35000 Rennes",
    lat: 48.1055,
    lng: -1.6685,
    cashback: 5,
    mots: "épicerie fine produits gourmands cadeau",
    description: "Épicerie fine de quartier, rue Saint-Hélier.",
    horaires: h([2, 3, 4, 5, 6], "09:30", "19:00"),
  },
];

export function trouverCommerce(id) {
  return commerces.find((c) => c.id === id);
}

/* ---------- Recherche ---------- */

// "Épicerie" -> "epicerie" ; "colliers" -> "collier"
const normaliser = (txt) =>
  txt
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’-]/g, " ");

const racine = (mot) => (mot.length > 3 ? mot.replace(/[sx]$/, "") : mot);

// Cherche dans le nom, la catégorie, le quartier, l'adresse et les produits.
// Tous les mots tapés doivent être trouvés : "collier mairie" donne les bijouteries du quartier Mairie.
export function commerceCorrespond(c, requete) {
  const mots = normaliser(requete).split(/\s+/).filter(Boolean).map(racine);
  if (mots.length === 0) return true;
  const texte = normaliser(
    `${c.nom} ${c.famille} ${c.categorie} ${c.quartier} ${c.adresse} ${c.mots} ${c.description}`,
  );
  return mots.every((m) => texte.includes(m));
}

/* ---------- Distance et horaires ---------- */

// Distance en mètres (formule de Haversine)
export function distanceM(a, b) {
  const R = 6371000;
  const rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export function distanceDepuisMoi(c) {
  return distanceM(USER_POS, c);
}

export function formatDistance(m) {
  if (m < 1000) return `${Math.max(10, Math.round(m / 10) * 10)} m`;
  return `${(m / 1000).toFixed(1).replace(".", ",")} km`;
}

// Temps de marche (≈ 80 m par minute)
export function minutesMarche(m) {
  return Math.max(1, Math.round(m / 80));
}

const versMinutes = (hhmm) => {
  const [hh, mm] = hhmm.split(":").map(Number);
  return hh * 60 + mm;
};
const formatHeure = (hhmm) => {
  const [hh, mm] = hhmm.split(":");
  return mm === "00" ? `${Number(hh)}h` : `${Number(hh)}h${mm}`;
};

// { ouvert: true/false, label: "Ouvert" | "Ouvre à 14h" | "Fermé" }
export function statutOuverture(c, date = new Date()) {
  const plage = c.horaires[date.getDay()];
  if (!plage) return { ouvert: false, label: "Fermé aujourd'hui" };
  const maintenant = date.getHours() * 60 + date.getMinutes();
  const [ouvre, ferme] = plage;
  if (maintenant >= versMinutes(ouvre) && maintenant < versMinutes(ferme)) {
    return { ouvert: true, label: `Ouvert · ferme à ${formatHeure(ferme)}` };
  }
  if (maintenant < versMinutes(ouvre)) {
    return { ouvert: false, label: `Ouvre à ${formatHeure(ouvre)}` };
  }
  return { ouvert: false, label: "Fermé" };
}

export const commercesParDistance = [...commerces].sort(
  (a, b) => distanceDepuisMoi(a) - distanceDepuisMoi(b),
);