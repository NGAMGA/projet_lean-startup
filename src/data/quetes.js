
import { ajouterXP as ajouterXPGamification } from "./gamification.js";
import { trouverCommerce } from "./commerces.js";

const AVENTURES = [
  {
    titre: "Le mystère des boutiques",
    emoji: "🗝️",
    introduction:
      "Une mystérieuse aventure commence à Rennes. Quatre missions t'attendent pour découvrir les pépites cachées des commerces locaux.",
  },
  {
    titre: "La chasse aux pépites locales",
    emoji: "💎",
    introduction:
      "De nouvelles découvertes t'attendent ! Pars explorer les commerces rennais et relève les défis de cette semaine.",
  },
  {
    titre: "Le secret des artisans",
    emoji: "🔎",
    introduction:
      "Certains trésors se trouvent juste au coin de la rue. Ouvre les portes des commerces locaux pour résoudre cette aventure.",
  },
  {
    titre: "L'expédition des quartiers",
    emoji: "🧭",
    introduction:
      "Cette semaine, change tes habitudes et pars à la découverte de nouveaux commerces dans les quartiers de Rennes.",
  },
];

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

function aventureActuelle(semaine) {
  const [annee, mois, jour] = semaine.split("-").map(Number);
  const numero = Math.floor(
    Date.UTC(annee, mois - 1, jour) / (7 * 24 * 60 * 60 * 1000),
  );

  return AVENTURES[numero % AVENTURES.length];
}

// Les bonus XP utilisent le même système que les achats.
export function ajouterXP(etat, xp) {
  return ajouterXPGamification(etat, xp);
}

export function getQuetesHebdo(etat) {
  const semaine = semaineActuelle();
  const historique = etat.historique || [];

  const achats = historique.filter(
    (achat) => semaineActuelle(new Date(achat.date)) === semaine,
  );

  const commercesAchetes = new Set(
    achats.map((achat) => achat.shopId),
  );

  const familles = new Set(
    achats
      .map((achat) => trouverCommerce(achat.shopId)?.famille)
      .filter(Boolean),
  );

  const debutSemaine = new Date(`${semaine}T00:00:00`).getTime();

  const commercesDejaConnus = new Set(
    historique
      .filter(
        (achat) => new Date(achat.date).getTime() < debutSemaine,
      )
      .map((achat) => achat.shopId),
  );

  const achatsNouveaux = achats.filter(
    (achat) => !commercesDejaConnus.has(achat.shopId),
  );

  const nouvelleBoutique = new Set(
    achatsNouveaux.map((achat) => achat.shopId),
  );

  const ancienneSemaine = etat.quetesHebdo?.semaine;

  const missionsDejaValidees =
    ancienneSemaine === semaine
      ? etat.quetesHebdo?.validees || []
      : [];

  const missions = [
    {
      id: "achat",
      numero: "01",
      titre: "Le premier indice",
      emoji: "🗝️",
      description:
        "Effectue ton premier achat de la semaine dans un commerce partenaire.",
      instructions: [
        "Découvre les commerces partenaires de Roka.",
        "Choisis librement une boutique.",
        "Effectue un achat pour terminer cette mission.",
      ],
      progression: Math.min(achats.length, 1),
      objectif: 1,
      condition: achats.length >= 1,
    },
    {
      id: "categories",
      numero: "02",
      titre: "Deux univers, une ville",
      emoji: "🧭",
      description:
        "Effectue des achats dans deux catégories de commerces différentes.",
      instructions: [
        "Choisis une première catégorie de commerce.",
        "Effectue un achat.",
        "Découvre une autre catégorie et effectue un nouvel achat.",
      ],
      progression: Math.min(familles.size, 2),
      objectif: 2,
      condition: familles.size >= 2,
    },
    {
      id: "boutiques",
      numero: "03",
      titre: "Le grand tour",
      emoji: "🏘️",
      description:
        "Effectue des achats dans trois commerces partenaires différents.",
      instructions: [
        "Choisis un premier commerce partenaire.",
        "Découvre deux autres commerces différents.",
        "Effectue un achat dans chacun des trois commerces.",
      ],
      progression: Math.min(commercesAchetes.size, 3),
      objectif: 3,
      condition: commercesAchetes.size >= 3,
    },
    {
      id: "nouvelle-boutique",
      numero: "04",
      titre: "Une nouvelle découverte",
      emoji: "✨",
      description:
        "Effectue un achat dans un commerce que tu n'avais encore jamais visité.",
      instructions: [
        "Trouve un commerce partenaire que tu n'as jamais visité.",
        "Découvre ses produits ou ses services.",
        "Effectue un achat dans ce commerce.",
      ],
      progression: Math.min(nouvelleBoutique.size, 1),
      objectif: 1,
      condition: nouvelleBoutique.size >= 1,
    },
  ];

  // Déblocage des missions dans l'ordre.
  let missionPrecedenteTerminee = true;

  const quetes = missions.map((mission) => {
    const dejaValidee = missionsDejaValidees.includes(mission.id);
    const debloquee = missionPrecedenteTerminee;

    const faite =
      dejaValidee || (debloquee && mission.condition);

    if (!faite) {
      missionPrecedenteTerminee = false;
    }

    return {
      ...mission,
      debloquee,
      faite,
      progression: faite
        ? mission.objectif
        : debloquee
          ? mission.progression
          : 0,
    };
  });

  const nombreFaites = quetes.filter((q) => q.faite).length;

  return {
    semaine,
    aventure: aventureActuelle(semaine),
    serie: etat.serieQuetes?.nombre || 0,
    boucliers: etat.boucliers || 0,
    achats,
    nombreFaites,
    nombreMissionsTerminees: nombreFaites,
    quetes,
  };
}

export function majQuetesHebdo(etat) {
  const infos = getQuetesHebdo(etat);
  const semaine = infos.semaine;

  const ancienneSemaine = etat.quetesHebdo?.semaine;

  const ancienEtat =
    ancienneSemaine === semaine
      ? etat.quetesHebdo
      : {
          semaine,
          validees: [],
          bonusSerie: false,
          boostersAttribues: 0,
        };

  let serie = etat.serieQuetes || {
    nombre: 0,
    derniereSemaine: null,
    semaineVerifiee: null,
  };

  let boucliers = etat.boucliers || 0;

  // Vérifie si une semaine a été manquée.
  if (serie.semaineVerifiee !== semaine) {
    const derniereSemaineAttendue = semainePrecedente(semaine);

    if (
      serie.derniereSemaine &&
      serie.derniereSemaine !== derniereSemaineAttendue
    ) {
      if (boucliers > 0) {
        boucliers -= 1;

        serie = {
          ...serie,
          derniereSemaine: derniereSemaineAttendue,
        };
      } else {
        serie = {
          ...serie,
          nombre: 0,
          derniereSemaine: null,
        };
      }
    }

    serie = {
      ...serie,
      semaineVerifiee: semaine,
    };
  }

  // Une mission principale terminée suffit à prolonger la série.
  const auMoinsUneQuete = infos.quetes.some((q) => q.faite);

  const bonusSerie =
    auMoinsUneQuete && !ancienEtat.bonusSerie;

  if (bonusSerie) {
    const consecutive =
      serie.derniereSemaine === semainePrecedente(semaine);

    serie = {
      ...serie,
      nombre: consecutive ? serie.nombre + 1 : 1,
      derniereSemaine: semaine,
      semaineVerifiee: semaine,
    };
  }

  // On mémorise chaque mission terminée une seule fois.
  const missionsTerminees = infos.quetes
    .filter((q) => q.faite)
    .map((q) => q.id);

  const validees = [
    ...new Set([
      ...(ancienEtat.validees || []),
      ...missionsTerminees,
    ]),
  ];

  // Un booster est attribué pour chaque mission terminée.
  const nombreBoostersDus = validees.length;
  const boostersDejaAttribues = ancienEtat.boostersAttribues || 0;

  const nouveauxBoosters = Math.max(
    0,
    nombreBoostersDus - boostersDejaAttribues,
  );

  return {
    ...etat,
    boosters: (etat.boosters || 0) + nouveauxBoosters,
    boucliers,
    serieQuetes: serie,
    quetesHebdo: {
      semaine,
      validees,
      bonusSerie: ancienEtat.bonusSerie || bonusSerie,
      boostersAttribues: Math.max(
        boostersDejaAttribues,
        nombreBoostersDus,
      ),
    },
  };
}

// Conservé pour ne pas casser l'ancien appel dans store.jsx.
export function validerParrainageDemo(etat) {
  return etat;
}


