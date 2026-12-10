import { createContext, useContext, useEffect, useState } from "react";
import { appliquerAchat, ouvrirBooster, etatInitial } from "./data/gamification.js";

const CLE = "roka-demo-v1";

function charger() {
  try {
    const brut = localStorage.getItem(CLE);
    if (brut) {
      const e = JSON.parse(brut);
      if (e && e.version === 3) return e;
    }
  } catch {
    /* stockage indisponible : on repart du profil de démo */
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
    ouvrirSimulation: (shopId = null) => setSimulation({ ouverte: true, shopId }),
    fermerSimulation: () => setSimulation({ ouverte: false, shopId: null }),
    // Applique un achat et renvoie le récapitulatif à afficher
    acheter: (shopId, montant) => {
      const r = appliquerAchat(etat, shopId, montant);
      setEtat(r.etat);
      return r.recap;
    },
    // Ouvre un booster et renvoie { loot, niveauxGagnes } (ou null s'il n'en reste plus)
    ouvrirUnBooster: () => {
      const r = ouvrirBooster(etat);
      if (!r) return null;
      setEtat(r.etat);
      return r;
    },
    // Outil de test : ajoute un booster pour pouvoir le tester à volonté
    donnerBooster: () => setEtat((e) => ({ ...e, boosters: e.boosters + 1 })),
    reinitialiser: () => setEtat(etatInitial()),
  };

  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  return useContext(Ctx);
}