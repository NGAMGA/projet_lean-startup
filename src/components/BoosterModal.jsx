
import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import { useStore } from "../store.jsx";

const couleurs = {
  Commun: "bg-brand-soft text-brand",
  Rare: "bg-mint-soft text-mint",
  Épique: "bg-sun-soft text-brand-deep",
};

function Contenu() {
  const { etat, ouvrirUnBooster, fermerBoosters } = useStore();
  const [resultat, setResultat] = useState(null);
  const [isOpening, setIsOpening] = useState(false);

  const ouvrir = () => {
    if (isOpening || etat.boosters < 1) return;

    const r = ouvrirUnBooster();
    if (!r) return;

    setIsOpening(true);

    window.setTimeout(() => {
      setResultat(r);
      setIsOpening(false);
    }, 850);
  };

  return (
    <div
      className="absolute inset-0 z-50 grid place-items-center bg-ink/75 p-6"
      onClick={fermerBoosters}
    >
      <div
        className="anim-pop relative w-full max-w-sm rounded-[2rem] bg-brand-pale p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Boosters"
        aria-modal="true"
      >
        <button
          onClick={fermerBoosters}
          aria-label="Fermer"
          className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-brand-soft text-brand"
        >
          <X size={18} />
        </button>

        {resultat ? (
          <div className="reward-card-scene">
            <div className="reward-card-inner">
              <div className="reward-card-back">
                <div className="reward-card-logo">ROKA</div>
                <Sparkles size={42} />
                <p>Une surprise locale t'attend !</p>
              </div>

              <div className="reward-card-front">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                    couleurs[resultat.loot.rarete]
                  }`}
                >
                  {resultat.loot.rarete.toUpperCase()}
                </span>

                <p className="my-3 text-6xl">{resultat.loot.emoji}</p>

                <h2 className="font-display text-3xl font-extrabold text-brand">
                  {resultat.loot.titre}
                </h2>

                <p className="mt-2 font-semibold text-muted">
                  {resultat.loot.detail}
                </p>

                <div className="mt-5 flex items-center justify-center gap-2 text-sm font-extrabold text-brand">
                  <Sparkles size={17} />
                  Récompense débloquée !
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="booster-content">
            <div
              className={`booster-stage ${
                isOpening ? "anim-booster-opening" : "anim-booster-idle"
              }`}
            >
              <div className="booster-pack">
                <div className="booster-pack-flap" />
                <div className="booster-pack-shine" />
                <div className="booster-pack-logo">ROKA</div>
                <div className="booster-pack-symbol">
                  <Sparkles size={38} strokeWidth={2.2} />
                </div>
                <div className="booster-pack-seal">SURPRISE</div>
              </div>

              {isOpening && (
                <div className="booster-sparkles">
                  <Sparkles size={24} />
                  <Sparkles size={18} />
                  <Sparkles size={28} />
                </div>
              )}
            </div>

            <h2 className="mt-5 font-display text-3xl font-extrabold text-brand">
              {isOpening
                ? "Ouverture en cours..."
                : etat.boosters > 0
                  ? "Ton booster t'attend !"
                  : "Plus de booster"}
            </h2>

            <p className="mt-2 font-semibold text-muted">
              {isOpening
                ? "Découvrons ta récompense..."
                : etat.boosters > 0
                  ? "Ouvre ton paquet pour découvrir ta récompense surprise."
                  : "De nouveaux boosters t'attendent au fil de ton expérience."}
            </p>
          </div>
        )}

        <div className="mt-6 space-y-2">
          {!resultat && etat.boosters > 0 && (
            <button
              onClick={ouvrir}
              disabled={isOpening}
              className="w-full rounded-full bg-brand py-3.5 text-lg font-extrabold text-white shadow-cta transition hover:brightness-110 disabled:opacity-60"
            >
              {isOpening
                ? "Ouverture..."
                : `Ouvrir le booster (${etat.boosters})`}
            </button>
          )}

          {resultat && etat.boosters > 0 && (
            <button
              onClick={() => setResultat(null)}
              className="w-full rounded-full bg-brand py-3.5 text-lg font-extrabold text-white shadow-cta"
            >
              Ouvrir le suivant ({etat.boosters})
            </button>
          )}

          <button
            onClick={fermerBoosters}
            disabled={isOpening}
            className="w-full rounded-full bg-brand-soft py-3 font-extrabold text-brand disabled:opacity-60"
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
