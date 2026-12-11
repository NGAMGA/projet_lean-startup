

import { Gift, Ticket, Wallet } from "lucide-react";
import { useStore } from "../store.jsx";
import { VALEUR_BON_LIENS } from "../data/gamification.js";
import { Page, Titre } from "../components/ui.jsx";
import { fmtEuro, fmtSolde, fmtDateHeure } from "../utils.js";

export default function Recompenses() {
  const { etat, ouvrirBoosters } = useStore();

  const bons = Math.floor(etat.liens / VALEUR_BON_LIENS);
  const reste = etat.liens % VALEUR_BON_LIENS;

  const mouvements = etat.mouvementsSolde || [];

  return (
    <Page>
      <Titre sous="Retrouve ton cashback, tes points et tes surprises.">
        Mes récompenses
      </Titre>

      <section className="rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">
            <Wallet size={25} />
          </span>
          <div>
            <p className="font-bold text-muted">
              Mon cashback disponible
            </p>
            <p className="font-display text-3xl font-extrabold text-brand">
              {fmtSolde(etat.solde || 0)}
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm font-semibold text-muted">
          Ton cashback augmente après chaque achat validé et peut aussi être obtenu dans un booster.
        </p>
      </section>

      <section className="mt-4 rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
        <h2 className="mb-3 font-display text-xl font-extrabold">
          Mes bons
        </h2>

        {bons > 0 ? (
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: Math.min(bons, 8) }).map((_, i) => (
              <span
                key={i}
                className="flex items-center gap-1.5 rounded-2xl bg-sun-soft px-3 py-2 font-extrabold text-brand-deep"
              >
                <Ticket size={18} />
                5 €
              </span>
            ))}

            {bons > 8 && (
              <span className="self-center font-extrabold text-muted">
                +{bons - 8}
              </span>
            )}
          </div>
        ) : (
          <p className="font-bold text-muted">
            Pas encore de bon : il en faut {VALEUR_BON_LIENS} points.
          </p>
        )}

        <p className="mt-3 text-sm font-bold text-muted">
          Prochain bon dans {VALEUR_BON_LIENS - reste} points. Le commerçant
          déduit tes bons en caisse.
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
            <p className="text-sm font-bold text-muted">
              Une récompense surprise à chaque ouverture
            </p>
          </div>

          <button
            onClick={ouvrirBoosters}
            className="rounded-full bg-brand px-4 py-2.5 font-extrabold text-white"
          >
            Ouvrir
          </button>
        </section>
      )}

      {etat.boosters === 0 && (
        <section className="mt-4 flex items-center gap-4 rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
            <Gift size={28} />
          </span>
          <div>
            <p className="font-display text-xl font-extrabold">
              Mes boosters
            </p>
            <p className="text-sm font-bold text-muted">
              Termine les trois missions principales de la semaine pour débloquer ton prochain booster.
            </p>
          </div>
        </section>
      )}

      <section className="mt-5 rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
        <h2 className="font-display text-xl font-extrabold">
          Historique du cashback
        </h2>

        {mouvements.length === 0 ? (
          <p className="mt-3 text-sm font-semibold text-muted">
            Aucun mouvement pour le moment. Ton cashback apparaîtra ici après tes achats validés ou l'ouverture d'un booster.
          </p>
        ) : (
          <div className="mt-3 divide-y divide-line">
            {mouvements.slice(0, 10).map((mouvement) => (
              <div
                key={mouvement.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="font-extrabold text-brand">
                    {mouvement.type === "booster"
                      ? "🎁 "
                      : "🛍️ "}
                    {mouvement.libelle}
                  </p>
                  <p className="text-xs font-semibold text-muted">
                    {fmtDateHeure(mouvement.date)}
                  </p>
                </div>
                <p className="shrink-0 font-extrabold text-brand">
                  +{fmtSolde(mouvement.montant)}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </Page>
  );
}
