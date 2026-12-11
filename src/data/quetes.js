

import { NIVEAUX } from "./gamification.js";
import { trouverCommerce } from "./commerces.js";

const RECOMPENSES = {
  achat: 25,
  categories: 50,
  parrainage: 100,
  surprise: 30,
  toutes: 100,
  serie: 20,
};

export function semaineActuelle(date = new Date()) {
  const lundi = new Date(date);
  lundi.setHours(0, 0, 0, 0);
  lundi.setDate(lundi.getDate() - ((lundi.getDay() + 6) % 7));

  return `${lundi.getFullYear()}-${String(lundi.getMonth() + 1).padStart(2, "0")}-${String(lundi.getDate()).padStart(2, "0")}`;
}

function semainePrecedente(semaine) {
  const date = new Date(`${semaine}T12:00:00`);
  date.setDate(date.getDate() - 7);
  return semaineActuelle(date);
}

export function ajouterXP(etat, xp) {
  let resultat = {
    ...etat,
    xp: (etat.xp || 0) + xp,
    boosters: etat.boosters || 0,
    boucliers: etat.boucliers || 0,
    niveauxAtteints: etat.niveauxAtteints || [1],
  };

  for (const niveau of NIVEAUX) {
    if (
      resultat.xp >= niveau.xpRequis &&
      !resultat.niveauxAtteints.includes(niveau.niveau)
    ) {
      resultat = {
        ...resultat,
        niveauxAtteints: [...resultat.niveauxAtteints, niveau.niveau],
        boosters: resultat.boosters + (niveau.gain.boosters || 0),
      };
    }
  }

  return resultat;
}

export function getQuetesHebdo(etat) {
  const semaine = semaineActuelle();

  const achats = (etat.historique || []).filter(
    (achat) => semaineActuelle(new Date(achat.date)) === semaine,
  );

  const familles = new Set(
    achats
      .map((achat) => trouverCommerce(achat.shopId)?.famille)
      .filter(Boolean),
  );

  const parrainageValide = Boolean(etat.parrainagesHebdo?.[semaine]);

  return {
    semaine,
    achats,
    serie: etat.serieQuetes?.nombre || 0,
    boucliers: etat.boucliers || 0,
    quetes: [
      {
        id: "achat",
        titre: "Premier achat de la semaine",
        description: "Effectue un achat dans une boutique partenaire.",
        emoji: "🛍️",
        recompense: RECOMPENSES.achat,
        faite: achats.length >= 1,
      },
      {
        id: "categories",
        titre: "Explore deux univers",
        description: "Achète dans deux boutiques de catégories différentes.",
        emoji: "🧭",
        recompense: RECOMPENSES.categories,
        faite: familles.size >= 2,
      },
      {
        id: "parrainage",
        titre: "Fais découvrir Roka",
        description: "Parraine un ami qui effectue son premier achat dans le même commerce.",
        emoji: "🤝",
        recompense: RECOMPENSES.parrainage,
        faite: parrainageValide,
      },
    ],
    surprise: {
      titre: "La surprise de la semaine",
      description: "Effectue trois achats dans la semaine.",
      emoji: "🎁",
      recompense: RECOMPENSES.surprise,
      faite: achats.length >= 3,
    },
  };
}

export function majQuetesHebdo(etat) {
  const infos = getQuetesHebdo(etat);
  const semaine = infos.semaine;

  const ancienneSemaine = etat.quetesHebdo?.semaine;
  const ancienEtat =
    ancienneSemaine === semaine
      ? etat.quetesHebdo
      : { semaine, validees: [], bonusToutes: false, bonusSerie: false };

  let resultat = { ...etat };
  let xpGagnes = 0;

  // Vérification du passage à une nouvelle semaine.
  const serie = etat.serieQuetes || {
    nombre: 0,
    derniereSemaine: null,
    semaineVerifiee: null,
  };

  let nouvelleSerie = { ...serie };
  let boucliers = etat.boucliers || 0;

  if (serie.semaineVerifiee !== semaine) {
    const derniereSemaineAttendue = semainePrecedente(semaine);

    if (
      serie.derniereSemaine &&
      serie.derniereSemaine !== derniereSemaineAttendue
    ) {
      if (boucliers > 0) {
        // Le bouclier protège la série et est consommé.
        boucliers -= 1;
        nouvelleSerie = {
          ...nouvelleSerie,
          derniereSemaine: derniereSemaineAttendue,
        };
      } else {
        // Sans bouclier, la série est interrompue.
        nouvelleSerie = {
          ...nouvelleSerie,
          nombre: 0,
          derniereSemaine: null,
        };
      }
    }

    nouvelleSerie.semaineVerifiee = semaine;
  }

  const nouvellesValidations = infos.quetes.filter(
    (quete) => quete.faite && !ancienEtat.validees.includes(quete.id),
  );

  for (const quete of nouvellesValidations) {
    xpGagnes += quete.recompense;
  }

  const surpriseDejaValidee = ancienEtat.validees.includes("surprise");

  if (infos.surprise.faite && !surpriseDejaValidee) {
    xpGagnes += RECOMPENSES.surprise;
  }

  const toutesTerminees = infos.quetes.every((quete) => quete.faite);
  const bonusToutes = toutesTerminees && !ancienEtat.bonusToutes;

  if (bonusToutes) {
    xpGagnes += RECOMPENSES.toutes;
  }

  // Une seule quête principale suffit à valider la semaine.
  const auMoinsUneQuete = infos.quetes.some((quete) => quete.faite);
  const bonusSerie = auMoinsUneQuete && !ancienEtat.bonusSerie;

  if (bonusSerie) {
    const consecutive =
      nouvelleSerie.derniereSemaine === semainePrecedente(semaine);

    nouvelleSerie = {
      ...nouvelleSerie,
      nombre: consecutive ? nouvelleSerie.nombre + 1 : 1,
      derniereSemaine: semaine,
      semaineVerifiee: semaine,
    };

    xpGagnes += RECOMPENSES.serie;
  }

  resultat = {
    ...resultat,
    boucliers,
    serieQuetes: nouvelleSerie,
    quetesHebdo: {
      semaine,
      validees: [
        ...new Set([
          ...ancienEtat.validees,
          ...nouvellesValidations.map((quete) => quete.id),
          ...(infos.surprise.faite ? ["surprise"] : []),
        ]),
      ],
      bonusToutes: ancienEtat.bonusToutes || bonusToutes,
      bonusSerie: ancienEtat.bonusSerie || bonusSerie,
    },
  };

  if (xpGagnes > 0) {
    resultat = ajouterXP(resultat, xpGagnes);
  }

  return resultat;
}

// Démonstration du parrainage.
// L'utilisateur doit avoir acheté dans le commerce où l'achat de son ami est simulé.
export function validerParrainageDemo(etat) {
  const infos = getQuetesHebdo(etat);

  if (infos.achats.length === 0) {
    return etat;
  }

  const commerceId = infos.achats[0].shopId;

  const nouvelEtat = {
    ...etat,
    parrainagesHebdo: {
      ...(etat.parrainagesHebdo || {}),
      [infos.semaine]: commerceId,
    },
  };

  return majQuetesHebdo(nouvelEtat);
}
