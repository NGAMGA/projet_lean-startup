/*
  COMMERCES DE RENNES (PROTOTYPE)

  Noms, types et adresses : commerces indépendants réels du centre de Rennes
  (sources : Gault&Millau, Justacoté, Acceslibre, Livres Hebdo).

  À VÉRIFIER AVANT LA DÉMO :
  - lat / lng : coordonnées APPROXIMATIVES. Google Maps > clic droit sur la
    boutique > clic sur les chiffres pour les copier.
  - horaires : INDICATIFS (inventés pour la démo, sauf mention contraire).
  - cashback : taux SIMULÉ. Ces commerçants n'ont pas validé de partenariat.

  Pour ajouter un commerce : copie un bloc et change les valeurs.
  famille : "Boulangerie" ou "Librairie" (sert aux filtres), à étendre si besoin.
*/

// Position simulée de l'utilisatrice (place de la République, Rennes)
export const USER_POS = { lat: 48.1098, lng: -1.6786, nom: "Place de la République" };

// Construit une table d'horaires : jours (0 = dimanche … 6 = samedi)
const h = (jours, ouvre, ferme) =>
  Object.fromEntries(jours.map((j) => [j, [ouvre, ferme]]));

export const commerces = [
  {
    id: "boulangerie-hoche",
    nom: "Boulangerie Hoche",
    famille: "Boulangerie",
    categorie: "Boulangerie",
    adresse: "17 rue Hoche, 35000 Rennes",
    lat: 48.1139,
    lng: -1.6777,
    cashback: 5,
    description:
      "Boulangerie-pâtisserie artisanale connue pour son kouign-amann, ses viennoiseries et son snacking.",
    horaires: h([1, 2, 3, 4, 5, 6], "07:00", "19:30"),
  },
  {
    id: "thierry-bouvier",
    nom: "Thierry Bouvier",
    famille: "Boulangerie",
    categorie: "Pâtisserie",
    adresse: "21 rue de la Motte-Picquet, 35000 Rennes",
    lat: 48.1117,
    lng: -1.6761,
    cashback: 6,
    description: "Pâtisserie et chocolaterie artisanales, avec une offre traiteur.",
    horaires: h([2, 3, 4, 5, 6], "09:00", "19:00"),
  },
  {
    id: "librairie-le-failler",
    nom: "Librairie Le Failler",
    famille: "Librairie",
    categorie: "Librairie",
    adresse: "8 rue Saint-Georges, 35000 Rennes",
    lat: 48.1133,
    lng: -1.6744,
    cashback: 4,
    description:
      "Grande librairie indépendante de l'hyper-centre, avec un espace café et des rencontres d'auteurs.",
    horaires: h([1, 2, 3, 4, 5, 6], "10:00", "19:00"),
  },
  {
    id: "la-courte-echelle",
    nom: "La Courte Échelle",
    famille: "Librairie",
    categorie: "Librairie jeunesse",
    adresse: "26-30 rue Vasselot, 35000 Rennes",
    lat: 48.1096,
    lng: -1.68,
    cashback: 4,
    description:
      "Librairie 100 % jeunesse, indépendante, sur deux étages, près de la place de la République.",
    horaires: h([2, 3, 4, 5, 6], "10:00", "19:00"),
  },
  {
    id: "librairie-saint-germain",
    nom: "Librairie Saint-Germain",
    famille: "Librairie",
    categorie: "Librairie",
    adresse: "6 rue Nationale, 35000 Rennes",
    lat: 48.1136,
    lng: -1.6793,
    cashback: 5,
    description:
      "Librairie historique de la rue Nationale, ouverte depuis 1850 et fidèle à son indépendance.",
    horaires: h([1, 2, 3, 4, 5, 6], "09:30", "19:00"),
  },
  {
    id: "librairie-greenwich",
    nom: "Librairie Greenwich",
    famille: "Librairie",
    categorie: "Librairie VO",
    adresse: "1 rue Jean Jaurès, 35000 Rennes",
    lat: 48.1117,
    lng: -1.6791,
    cashback: 4,
    description: "Librairie historique du centre, spécialisée dans les livres en version originale.",
    horaires: h([2, 3, 4, 5, 6], "10:00", "19:00"),
  },
  {
    id: "grand-pere-jules",
    nom: "Grand-Père Jules",
    famille: "Boulangerie",
    categorie: "Boulangerie",
    adresse: "28 rue de Nemours, 35000 Rennes",
    lat: 48.1103,
    lng: -1.6769,
    cashback: 5,
    description: "Boulangerie artisanale de la rue de Nemours, à deux pas de la place de la République.",
    // Horaires issus d'un annuaire en ligne (mar-sam 7h30-19h30)
    horaires: h([2, 3, 4, 5, 6], "07:30", "19:30"),
  },
  {
    id: "la-tete-enfarinee",
    nom: "La Tête Enfarinée",
    famille: "Boulangerie",
    categorie: "Boulangerie",
    adresse: "3 rue de Coëtquen, 35000 Rennes",
    lat: 48.1139,
    lng: -1.6827,
    cashback: 5,
    description: "Boulangerie artisanale du centre, ouverte aussi le dimanche matin.",
    // Horaires issus d'un annuaire en ligne (mar-sam 8h-18h, dim 8h-12h30)
    horaires: { ...h([2, 3, 4, 5, 6], "08:00", "18:00"), 0: ["08:00", "12:30"] },
  },
  {
    id: "boulangerie-respire",
    nom: "Boulangerie Respire",
    famille: "Boulangerie",
    categorie: "Boulangerie",
    adresse: "96 rue de Saint-Brieuc, 35000 Rennes",
    lat: 48.126,
    lng: -1.67,
    cashback: 5,
    description: "Boulangerie-pâtisserie de quartier, rue de Saint-Brieuc.",
    horaires: h([1, 2, 3, 4, 5, 6], "07:00", "19:30"),
  },
];

export const FAMILLES = [...new Set(commerces.map((c) => c.famille))];

export function trouverCommerce(id) {
  return commerces.find((c) => c.id === id);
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