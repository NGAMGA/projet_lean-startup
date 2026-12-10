/*
  COMMERCES DE RENNES (PROTOTYPE)

  Noms, types et adresses : commerces indépendants réels du centre de Rennes.
  Sources : Gault&Millau, Justacoté, Acceslibre (recoupées en ligne).

  ATTENTION :
  - Les coordonnées (lat / lng) sont APPROXIMATIVES. Pour chaque commerce :
    Google Maps > clic droit sur la boutique > cliquer sur les chiffres pour les copier.
  - Le taux de cashback est SIMULÉ pour le prototype : ces commerçants
    n'ont pas (encore) validé de partenariat.
  - Ajoute d'autres commerces en copiant un bloc.
*/

export const CENTRE_RENNES = { lat: 48.1113, lng: -1.6791 };

export const commerces = [
  {
    id: "boulangerie-hoche",
    nom: "Boulangerie Hoche",
    categorie: "Boulangerie",
    adresse: "17 rue Hoche, 35000 Rennes",
    lat: 48.1139,
    lng: -1.6777,
    cashback: 5, // % simulé
  },
  {
    id: "thierry-bouvier",
    nom: "Thierry Bouvier",
    categorie: "Pâtisserie",
    adresse: "21 rue de la Motte-Picquet, 35000 Rennes",
    lat: 48.1117,
    lng: -1.6761,
    cashback: 6,
  },
  {
    id: "librairie-le-failler",
    nom: "Librairie Le Failler",
    categorie: "Librairie",
    adresse: "8 rue Saint-Georges, 35000 Rennes",
    lat: 48.1133,
    lng: -1.6744,
    cashback: 4,
  },
  {
    id: "la-courte-echelle",
    nom: "La Courte Échelle",
    categorie: "Librairie jeunesse",
    adresse: "26-30 rue Vasselot, 35000 Rennes",
    lat: 48.1096,
    lng: -1.68,
    cashback: 4,
  },
  {
    id: "librairie-saint-germain",
    nom: "Librairie Saint-Germain",
    categorie: "Librairie",
    adresse: "6 rue Nationale, 35000 Rennes",
    lat: 48.1136,
    lng: -1.6793,
    cashback: 5,
  },
  {
    id: "boulangerie-respire",
    nom: "Boulangerie Respire",
    categorie: "Boulangerie",
    adresse: "96 rue de Saint-Brieuc, 35000 Rennes",
    lat: 48.126,
    lng: -1.67,
    cashback: 5,
  },
];

export function trouverCommerce(id) {
  return commerces.find((c) => c.id === id);
}