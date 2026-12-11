

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  PartyPopper,
  Trophy,
  X,
  Zap,
  Clock,
} from "lucide-react";
import { useStore } from "../store.jsx";
import { appliquerAchat } from "../data/gamification.js";
import {
  commercesParDistance,
  trouverCommerce,
} from "../data/commerces.js";
import { fmtEuro, fmtSolde } from "../utils.js";

const MONTANTS_RAPIDES = [10, 25, 60, 250];
const SHOP_AVEC_VALIDATION = "atelier-septentrion";

function lireMontant(texte) {
  const n = parseFloat(String(texte).replace(",", "."));
  return Number.isFinite(n) && n > 0 && n <= 500 ? n : null;
}

function Feuille({ shopIdInitial }) {
  const {
    etat,
    acheter,
    demanderValidationAchat,
    fermerSimulation,
  } = useStore();

  const [shopId, setShopId] = useState(
    shopIdInitial || commercesParDistance[0].id,
  );
  const [texte, setTexte] = useState("12");
  const [recap, setRecap] = useState(null);
  const [enAttente, setEnAttente] = useState(false);

  const montant = lireMontant(texte);
  const commerce = trouverCommerce(shopId);

  const validationMarchand = shopId === SHOP_AVEC_VALIDATION;

  const apercu = useMemo(
    () =>
      montant
        ? appliquerAchat(etat, shopId, montant).recap
        : null,
    [etat, shopId, montant],
  );

  const valider = () => {
    if (!montant) return;

    if (validationMarchand) {
      demanderValidationAchat(shopId, montant);
      setEnAttente(true);
      return;
    }

    setRecap(acheter(shopId, montant));
  };

  return (
    <div
      className="absolute inset-0 z-50 flex items-end bg-ink/55"
      onClick={fermerSimulation}
    >
      <div
        className="anim-rise max-h-[92%] w-full overflow-y-auto rounded-t-[2rem] bg-white p-5 pb-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Simuler le passage en caisse"
      >
        <div className="mb-1 flex items-start justify-between gap-3">
          <div>
            <span className="rounded-full bg-sun-soft px-2.5 py-0.5 text-xs font-extrabold text-brand-deep">
              MODE DÉMO
            </span>

            <h2 className="mt-2 font-display text-2xl font-extrabold text-brand">
              {recap
                ? "Passage validé !"
                : enAttente
                  ? "Achat envoyé !"
                  : "Passage en caisse"}
            </h2>
          </div>

          <button
            onClick={fermerSimulation}
            aria-label="Fermer"
            className="grid h-10 w-10 place-items-center rounded-full bg-brand-pale text-brand"
          >
            <X size={20} />
          </button>
        </div>

        {!recap && !enAttente ? (
          <>
            <p className="mb-4 text-sm font-semibold text-muted">
              {validationMarchand
                ? "Ton achat sera transmis à l'espace commerçant. Les récompenses seront attribuées après validation."
                : "En vrai, le commerçant scanne ton QR et saisit le montant. Ici, on simule le passage en caisse."}
            </p>

            <label className="text-sm font-extrabold text-brand">
              Chez quel commerçant ?
            </label>

            <select
              value={shopId}
              onChange={(e) => setShopId(e.target.value)}
              className="mb-4 mt-1 w-full rounded-2xl border-2 border-line bg-white px-4 py-3 font-bold text-brand outline-none focus:border-brand"
            >
              {commercesParDistance.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom} · {c.famille}
                </option>
              ))}
            </select>

            <label className="text-sm font-extrabold text-brand">
              Montant de l'achat
            </label>

            <div className="mb-2 mt-1 flex items-center gap-2 rounded-2xl border-2 border-line px-4 focus-within:border-brand">
              <input
                inputMode="decimal"
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                className="w-full bg-transparent py-3 text-xl font-extrabold text-brand outline-none"
                aria-label="Montant en euros"
              />
              <span className="text-xl font-extrabold text-muted">€</span>
            </div>

            <div className="mb-5 flex gap-2">
              {MONTANTS_RAPIDES.map((m) => (
                <button
                  key={m}
                  onClick={() => setTexte(String(m))}
                  className={`rounded-full px-4 py-1.5 text-sm font-extrabold ${
                    montant === m
                      ? "bg-brand text-brand-pale"
                      : "bg-brand-soft text-brand"
                  }`}
                >
                  {m} €
                </button>
              ))}
            </div>

            <div className="mb-5 rounded-3xl bg-brand-pale p-4">
              {apercu ? (
                <>
                  <p className="text-sm font-extrabold text-muted">
                    {validationMarchand
                      ? "Récompenses estimées après validation"
                      : "Tu vas gagner"}
                  </p>

                  <p className="font-display text-2xl font-extrabold text-brand">
                    +{fmtSolde(apercu.cashbackEuros)}
                    <span className="text-base text-muted">
                      {" "}et +{apercu.points} points
                    </span>
                  </p>

                  <p className="mt-1 text-sm font-bold text-brand">
                    +{apercu.xp} XP
                    {apercu.combo
                      ? " · combo x2 : points doublés !"
                      : ""}
                  </p>
                </>
              ) : (
                <p className="text-sm font-bold text-muted">
                  Entre un montant entre 1 et 500 €.
                </p>
              )}
            </div>

            <button
              disabled={!montant}
              onClick={valider}
              className="w-full rounded-full bg-brand py-4 text-lg font-extrabold text-brand-pale shadow-cta transition active:scale-[0.98] disabled:opacity-40"
            >
              {validationMarchand
                ? "Envoyer au commerçant"
                : `Valider chez ${commerce?.nom}`}
            </button>
          </>
        ) : enAttente ? (
          <div className="py-5 text-center">
            <Clock size={58} className="mx-auto mb-4 text-sun-dark" />

            <h3 className="font-display text-2xl font-extrabold">
              En attente de validation
            </h3>

            <p className="mt-3 text-sm font-semibold text-muted">
              Ton achat chez Atelier Septentrion a été transmis au commerçant.
              Rends-toi dans l'espace commerçant de la démonstration pour le valider.
            </p>

            <button
              onClick={fermerSimulation}
              className="mt-6 w-full rounded-full bg-brand py-4 font-extrabold text-white"
            >
              Continuer
            </button>
          </div>
        ) : (
          <Resultat recap={recap} fermer={fermerSimulation} />
        )}
      </div>
    </div>
  );
}

function Ligne({ label, valeur, fort }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <span className="font-bold text-muted">{label}</span>
      <span
        className={
          fort
            ? "font-display text-xl font-extrabold text-brand"
            : "font-extrabold text-brand"
        }
      >
        {valeur}
      </span>
    </div>
  );
}

function Resultat({ recap, fermer }) {
  return (
    <div className="anim-pop text-center">
      <CheckCircle2
        size={64}
        className="mx-auto mb-2 text-mint"
        strokeWidth={2}
      />

      <p className="mb-4 font-bold text-muted">
        Chez {recap.commerce.nom}
      </p>

      <div className="divide-y divide-line rounded-3xl bg-brand-pale px-4 text-left">
        <Ligne label="Achat" valeur={fmtEuro(recap.montant)} />

        <Ligne
          label={`Cashback ${recap.commerce.cashback} %`}
          valeur={`+${fmtSolde(recap.cashbackEuros)} sur ton solde`}
          fort
        />

        <Ligne
          label={
            recap.combo
              ? "Points de fidélité (combo x2)"
              : "Points de fidélité"
          }
          valeur={`+${recap.points} points`}
          fort
        />

        <Ligne
          label="Expérience"
          valeur={
            <span className="inline-flex items-center gap-1">
              <Zap size={16} className="text-sun-dark" />
              +{recap.xp} XP
            </span>
          }
        />
      </div>

      {recap.parcoursTermines.map((p) => (
        <div
          key={p.id}
          className="anim-pop mt-3 flex items-center gap-3 rounded-3xl bg-sun-soft p-4 text-left"
        >
          <Trophy className="shrink-0 text-brand-deep" />
          <p className="text-sm font-bold text-brand-deep">
            Parcours « {p.nom} » terminé ! +
            {recap.bonusParcours / recap.parcoursTermines.length} points
            et le badge {p.badge}.
          </p>
        </div>
      ))}

      {recap.niveauxGagnes.map((n) => (
        <div
          key={n.niveau}
          className="anim-pop mt-3 flex items-center gap-3 rounded-3xl grad-sun p-4 text-left"
        >
          <PartyPopper className="shrink-0 text-brand-deep" />
          <p className="text-sm font-extrabold text-brand-deep">
            Niveau {n.niveau} : {n.nom} ! Un booster surprise t'attend.
          </p>
        </div>
      ))}

      <button
        onClick={fermer}
        className="mt-5 w-full rounded-full bg-brand py-4 text-lg font-extrabold text-brand-pale"
      >
        Super !
      </button>
    </div>
  );
}

export default function SimulateSheet() {
  const { simulation } = useStore();

  if (!simulation.ouverte) return null;

  return <Feuille shopIdInitial={simulation.shopId} />;
}
