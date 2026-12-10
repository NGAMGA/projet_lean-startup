import { useState } from "react";
import { Gift, PartyPopper, X } from "lucide-react";
import { useStore } from "../store.jsx";

const couleurs = {
  Commun: "bg-brand-soft text-brand",
  Rare: "bg-mint-soft text-mint",
  Épique: "grad-sun text-brand-deep",
};

function Contenu() {
  const { etat, ouvrirUnBooster, fermerBoosters } = useStore();
  const [resultat, setResultat] = useState(null);

  const ouvrir = () => {
    const r = ouvrirUnBooster();
    if (r) setResultat(r);
  };

  return (
    <div className="absolute inset-0 z-50 grid place-items-center bg-ink/65 p-6" onClick={fermerBoosters}>
      <div
        className="anim-pop relative w-full max-w-sm rounded-[2rem] bg-white p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Boosters"
      >
        <button
          onClick={fermerBoosters}
          aria-label="Fermer"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-brand-pale text-muted"
        >
          <X size={18} />
        </button>

        {resultat ? (
          <div key={resultat.loot.titre + etat.boosters} className="anim-pop">
            <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${couleurs[resultat.loot.rarete]}`}>
              {resultat.loot.rarete.toUpperCase()}
            </span>
            <p className="my-3 text-7xl">{resultat.loot.emoji}</p>
            <h2 className="font-display text-3xl font-extrabold text-brand">{resultat.loot.titre}</h2>
            <p className="mt-1 font-semibold text-muted">{resultat.loot.detail}</p>
            {resultat.niveauxGagnes.map((n) => (
              <p key={n.niveau} className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-sun-soft p-3 text-sm font-extrabold text-brand-deep">
                <PartyPopper size={18} /> Niveau {n.niveau} atteint : {n.nom} !
              </p>
            ))}
          </div>
        ) : (
          <div>
            <span className="grid h-28 w-28 place-items-center rounded-[2rem] grad-sun mx-auto text-brand-deep shadow-lg anim-wiggle">
              <Gift size={56} strokeWidth={2.2} />
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold">
              {etat.boosters > 0 ? "Ouvre un booster !" : "Plus de booster"}
            </h2>
            <p className="mt-1 font-semibold text-muted">
              {etat.boosters > 0
                ? "Une récompense surprise t'attend à l'intérieur."
                : "Gagne-en en montant de niveau ou en terminant un parcours."}
            </p>
          </div>
        )}

        <div className="mt-6 space-y-2">
          {etat.boosters > 0 && (
            <button
              onClick={ouvrir}
              className="w-full rounded-full bg-brand py-3.5 text-lg font-extrabold text-white shadow-[0_14px_24px_-10px_rgb(106_76_255/0.8)]"
            >
              {resultat ? `Ouvrir le suivant (${etat.boosters})` : `Ouvrir (${etat.boosters} dispo)`}
            </button>
          )}
          <button
            onClick={fermerBoosters}
            className="w-full rounded-full bg-brand-pale py-3 font-extrabold text-brand"
          >
            {resultat || etat.boosters === 0 ? "Fermer" : "Plus tard"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BoosterModal() {
  const { boosterOuvert } = useStore();
  if (!boosterOuvert) return null;
  return <Contenu />;
}