
import { createContext, useContext, useEffect, useState } from "react";
import { appliquerAchat, ouvrirBooster, etatInitial } from "./data/gamification.js";
import { majQuetesHebdo, validerParrainageDemo } from "./data/quetes.js";

const CLE = "roka-demo-v1";

function charger() {
  try {
    const brut = localStorage.getItem(CLE);
    if (brut) {
      const e = JSON.parse(brut);
      if (e && e.version === 3) return majQuetesHebdo(e);
    }
  } catch {
    /* stockage indisponible */
  }

  return etatInitial();
}

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [etat, setEtat] = useState(charger);
  const [boosterOuvert, setBoosterOuvert] = useState(false);
  const [simulation, setSimulation] = useState({ ouverte: false, shopId: null });

  useEffect(() => {
    try {
      localStorage.setItem(CLE, JSON.stringify(etat));
    } catch {
      /* ignoré */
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
      const nouvelEtat = majQuetesHebdo(r.etat);

      setEtat(nouvelEtat);
      return r.recap;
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

    donnerBooster: () =>
      setEtat((e) => ({ ...e, boosters: e.boosters + 1 })),

    reinitialiser: () => setEtat(etatInitial()),
  };

  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  return useContext(Ctx);
}
