
import { NIVEAUX } from "./gamification.js";
import { trouverCommerce } from "./commerces.js";

const AVENTURES = [
  {
    titre: "Le mystère des boutiques",
    emoji: "🗝️",
    introduction:
      "Une mystérieuse aventure commence à Rennes. Trois missions t'attendent pour découvrir les pépites cachées des commerces locaux.",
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

// Utilisé notamment par les récompenses des campagnes commerçants.
export function ajouterXP(etat, xp) {
  let resultat = {
    ...etat,
    xp: (etat.xp || 0) + xp,
    boosters: etat.boosters || 0,
    niveauxAtteints: etat.niveauxAtteints || [1],
  };

  // Les niveaux restent internes et ne donnent plus de boosters.
  for (const niveau of NIVEAUX) {
    if (
      resultat.xp >= niveau.xpRequis &&
      !resultat.niveauxAtteints.includes(niveau.niveau)
    ) {
      resultat = {
        ...resultat,
        niveauxAtteints: [
          ...resultat.niveauxAtteints,
          niveau.niveau,
        ],
      };
    }
  }

  return resultat;
}

export function getQuetesHebdo(etat) {
  const semaine = semaineActuelle();
  const historique = etat.historique || [];

  const achats = historique.filter(
    (achat) =>
      semaineActuelle(new Date(achat.date)) === semaine,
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

  const serie = etat.serieQuetes?.nombre || 0;

  const quetes = [
    {
      id: "achat",
      numero: "01",
      titre: "Le premier indice",
      emoji: "🗝️",
      description:
        "Trouve une boutique partenaire et effectue ton premier achat de la semaine.",
      instructions: [
        "Découvre les commerces partenaires de Roka.",
        "Choisis une boutique locale.",
        "Effectue un achat et fais-le valider.",
      ],
      progression: Math.min(achats.length, 1),
      objectif: 1,
      faite: achats.length >= 1,
    },
    {
      id: "categories",
      numero: "02",
      titre: "Deux univers, une ville",
      emoji: "🧭",
      description:
        "Découvre deux univers commerciaux différents grâce à tes achats.",
      instructions: [
        "Choisis une première catégorie de commerce.",
        "Effectue un achat dans une boutique de cette catégorie.",
        "Découvre une autre catégorie et effectue un nouvel achat.",
      ],
      progression: Math.min(familles.size, 2),
      objectif: 2,
      faite: familles.size >= 2,
    },
    {
      id: "boutiques",
      numero: "03",
      titre: "Le grand tour",
      emoji: "🏘️",
      description:
        "Pars à la découverte de trois commerces partenaires différents.",
      instructions: [
        "Choisis un premier commerce partenaire.",
        "Découvre deux autres commerces différents.",
        "Effectue un achat dans chacun d'eux.",
      ],
      progression: Math.min(commercesAchetes.size, 3),
      objectif: 3,
      faite: commercesAchetes.size >= 3,
    },
  ];

  const mystereDisponible = new Date().getDay() >= 3;

  // La quête mystère ne peut être accomplie qu'à partir du mercredi.
  const debutMystere = new Date(`${semaine}T00:00:00`);
  debutMystere.setDate(debutMystere.getDate() + 2);

  const achatsPourMystere = achatsNouveaux.filter(
    (achat) => new Date(achat.date).getTime() >= debutMystere.getTime(),
  );

  const mystere = {
    id: "mystere",
    titre: "Le détour inattendu",
    emoji: "🎁",
    description:
      "Une nouvelle découverte t'attend. Achète dans un commerce que tu n'avais encore jamais visité.",
    instructions: [
      "Trouve un commerce partenaire que tu n'as jamais visité.",
      "Découvre ce qu'il propose.",
      "Effectue un achat dans ce commerce.",
    ],
    progression: Math.min(achatsPourMystere.length, 1),
    objectif: 1,
    faite: achatsPourMystere.length > 0,
    disponible: mystereDisponible,
  };

  const nombreFaites = quetes.filter((q) => q.faite).length;

  const nombreMissionsTerminees =
    nombreFaites + (mystere.disponible && mystere.faite ? 1 : 0);

  return {
    semaine,
    aventure: aventureActuelle(semaine),
    serie,
    boucliers: etat.boucliers || 0,
    achats,
    nombreFaites,
    nombreMissionsTerminees,
    quetes,
    mystere,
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

  // Une seule quête principale accomplie suffit à valider la semaine.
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
  const missionsTerminees = [
    ...infos.quetes.filter((q) => q.faite).map((q) => q.id),
  ];

  if (infos.mystere.disponible && infos.mystere.faite) {
    missionsTerminees.push("mystere");
  }

  const validees = [
    ...new Set([
      ...(ancienEtat.validees || []),
      ...missionsTerminees,
    ]),
  ];

  // Un booster est attribué pour chaque paire de missions terminées.
  const nombreBoostersDus = Math.floor(validees.length / 2);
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



