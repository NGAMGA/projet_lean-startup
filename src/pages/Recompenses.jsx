import { Check, Gift, Lock, Ticket } from "lucide-react";
import { useStore } from "../store.jsx";
import { NIVEAUX, VALEUR_BON_LIENS, niveauActuel } from "../data/gamification.js";
import { Page, Titre } from "../components/ui.jsx";
import { fmtEuro } from "../utils.js";

export default function Recompenses() {
  const { etat, ouvrirBoosters } = useStore();
  const bons = Math.floor(etat.liens / VALEUR_BON_LIENS);
  const reste = etat.liens % VALEUR_BON_LIENS;
  const niv = niveauActuel(etat.xp);

  return (
    <Page>
      <Titre sous={`${etat.liens} points, soit ${fmtEuro(bons * 5)} à dépenser en bons`}>
        Mes récompenses
      </Titre>

      <section className="rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
        <h2 className="mb-3 font-display text-xl font-extrabold">Mes bons</h2>
        {bons > 0 ? (
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: Math.min(bons, 8) }).map((_, i) => (
              <span key={i} className="flex items-center gap-1.5 rounded-2xl bg-sun-soft px-3 py-2 font-extrabold text-brand-deep">
                <Ticket size={18} /> 5 €
              </span>
            ))}
            {bons > 8 && <span className="self-center font-extrabold text-muted">+{bons - 8}</span>}
          </div>
        ) : (
          <p className="font-bold text-muted">Pas encore de bon : il en faut {VALEUR_BON_LIENS} points.</p>
        )}
        <p className="mt-3 text-sm font-bold text-muted">
          Prochain bon dans {VALEUR_BON_LIENS - reste} points. Le commerçant déduit tes bons en caisse.
        </p>
      </section>

      {etat.boosters > 0 && (
        <section className="mt-4 flex items-center gap-4 rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl grad-sun text-brand-deep">
            <Gift size={28} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl font-extrabold">
              {etat.boosters} {etat.boosters > 1 ? "boosters" : "booster"}
            </p>
            <p className="text-sm font-bold text-muted">Une récompense surprise à chaque ouverture</p>
          </div>
          <button
            onClick={ouvrirBoosters}
            disabled={etat.boosters === 0}
            className="rounded-full bg-brand px-4 py-2.5 font-extrabold text-white disabled:opacity-40"
          >
            Ouvrir
          </button>
        </section>
      )}

      <h2 className="mb-3 mt-7 font-display text-2xl font-extrabold">Mes niveaux</h2>
      <p className="-mt-1 mb-3 text-sm font-bold text-muted">
        Chaque niveau franchi te donne un booster surprise.
      </p>
      <ul className="space-y-2.5">
        {NIVEAUX.map((n) => {
          const fait = etat.xp >= n.xpRequis;
          return (
            <li
              key={n.niveau}
              className={`flex items-center gap-3 rounded-3xl border p-4 ${
                n.niveau === niv.niveau ? "border-brand bg-brand-soft" : "border-line bg-white"
              }`}
            >
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-extrabold ${
                  fait ? "bg-brand text-white" : "bg-line/70 text-muted"
                }`}
              >
                {fait ? <Check size={20} strokeWidth={3} /> : <Lock size={16} />}
              </span>
              <div className="min-w-0">
                <p className="font-extrabold">
                  Niveau {n.niveau} · {n.nom}
                </p>
              </div>
              <span className="ml-auto shrink-0 text-xs font-extrabold text-muted">{n.xpRequis} XP</span>
            </li>
          );
        })}
      </ul>
    </Page>
  );
}