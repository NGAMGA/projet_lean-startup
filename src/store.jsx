
import { createContext, useContext, useEffect, useState } from "react";
import {
  appliquerAchat,
  ouvrirBooster,
  etatInitial,
} from "./data/gamification.js";
import {
  ajouterXP,
  majQuetesHebdo,
  validerParrainageDemo,
} from "./data/quetes.js";

const CLE = "roka-demo-v1";
const COMMERCE_TEST = "atelier-septentrion";

function completerEtat(etat) {
  const {
    achatsEnAttente: anciennesDemandes,
    ...etatSansAttente
  } = etat;

  const mouvementsExistants = Array.isArray(etat.mouvementsSolde)
    ? etat.mouvementsSolde
    : (etat.historique || [])
        .filter((achat) => Number(achat.cashback) > 0)
        .map((achat) => ({
          id: `ancien-achat-${achat.id}`,
          type: "achat",
          libelle: "Cashback sur achat",
          montant: Number(achat.cashback),
          date: achat.date,
        }));

  return {
    ...etatSansAttente,
    mouvementsSolde: mouvementsExistants,
    boucliers: Math.min(1, Math.max(0, Number(etat.boucliers) || 0)),
    serieQuetes: etat.serieQuetes || {
      nombre: 0,
      derniereSemaine: null,
      semaineVerifiee: null,
    },
    campagneCommercant: etat.campagneCommercant || null,
    participationCampagne: etat.participationCampagne || null,
  };
}

function charger() {
  try {
    const brut = localStorage.getItem(CLE);

    if (brut) {
      const e = JSON.parse(brut);

      if (e && e.version === 3) {
        const etatComplet = completerEtat(e);
        return completerEtat(majQuetesHebdo(etatComplet));
      }
    }
  } catch {
    /* stockage indisponible */
  }

  return completerEtat(etatInitial());
}

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [etat, setEtat] = useState(charger);
  const [boosterOuvert, setBoosterOuvert] = useState(false);
  const [simulation, setSimulation] = useState({
    ouverte: false,
    shopId: null,
  });

  useEffect(() => {
    try {
      localStorage.setItem(CLE, JSON.stringify(etat));
    } catch {
      /* stockage indisponible */
    }
  }, [etat]);

  const valeur = {
    etat,

    boosterOuvert,
    ouvrirBoosters: () => setBoosterOuvert(true),
    fermerBoosters: () => setBoosterOuvert(false),

    simulation,
    ouvrirSimulation: (shopId = null) =>
      setSimulation({ ouverte: true, shopId }),
    fermerSimulation: () =>
      setSimulation({ ouverte: false, shopId: null }),

    acheter: (shopId, montant) => {
      const r = appliquerAchat(etat, shopId, montant);

      let nouvelEtat = r.etat;
      let bonusQuete = 0;

      // La progression de la campagne est mise à jour immédiatement.
      const campagne = nouvelEtat.campagneCommercant;
      const participation = nouvelEtat.participationCampagne;

      if (
        campagne?.active &&
        campagne.shopId === shopId &&
        participation?.campagneId === campagne.id
      ) {
        const achatsValides = participation.achatsValides + 1;
        const objectifAtteint = achatsValides >= campagne.objectif;
        const recompenseRecue =
          participation.recompenseRecue || objectifAtteint;

        if (objectifAtteint && !participation.recompenseRecue) {
          bonusQuete = campagne.recompenseXP;
        }

        nouvelEtat = {
          ...nouvelEtat,
          participationCampagne: {
            ...participation,
            achatsValides,
            recompenseRecue,
            terminee: objectifAtteint,
          },
        };

        if (bonusQuete > 0) {
          nouvelEtat = ajouterXP(nouvelEtat, bonusQuete);
        }
      }

      // Les missions hebdomadaires sont recalculées après chaque achat.
      nouvelEtat = majQuetesHebdo(nouvelEtat);

      setEtat(nouvelEtat);

      return {
        ...r.recap,
        bonusQuete,
      };
    },

    rejoindreCampagne: () => {
      const campagne = etat.campagneCommercant;

      if (!campagne?.active) return;

      if (
        etat.participationCampagne?.campagneId === campagne.id
      ) {
        return;
      }

      setEtat((ancien) => ({
        ...ancien,
        participationCampagne: {
          campagneId: campagne.id,
          achatsValides: 0,
          recompenseRecue: false,
          terminee: false,
          rejointLe: new Date().toISOString(),
        },
      }));
    },

    creerCampagne: ({ titre, description, objectif, recompenseXP }) => {
      const campagne = {
        id: `campagne-${Date.now()}`,
        shopId: COMMERCE_TEST,
        titre,
        description,
        objectif: Number(objectif),
        recompenseXP: Number(recompenseXP),
        active: true,
        creeeLe: new Date().toISOString(),
      };

      setEtat((ancien) => ({
        ...ancien,
        campagneCommercant: campagne,
        participationCampagne: null,
      }));

      return campagne;
    },

    desactiverCampagne: () => {
      setEtat((ancien) => ({
        ...ancien,
        campagneCommercant: ancien.campagneCommercant
          ? {
              ...ancien.campagneCommercant,
              active: false,
            }
          : null,
      }));
    },

    validerParrainage: () => {
      setEtat((ancien) => validerParrainageDemo(ancien));
    },

    ouvrirUnBooster: () => {
      const r = ouvrirBooster(etat);

      if (!r) return null;

      setEtat(r.etat);
      return r;
    },

    reinitialiser: () =>
      setEtat(completerEtat(etatInitial())),
  };

  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  return useContext(Ctx);
}
