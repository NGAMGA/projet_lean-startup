
import { Gift, Ticket } from "lucide-react";
import { useStore } from "../store.jsx";
import { VALEUR_BON_LIENS } from "../data/gamification.js";
import { Page, Titre } from "../components/ui.jsx";
import { fmtEuro } from "../utils.js";

export default function Recompenses() {
  const { etat, ouvrirBoosters } = useStore();

  const bons = Math.floor(etat.liens / VALEUR_BON_LIENS);
  const reste = etat.liens % VALEUR_BON_LIENS;

  return (
    <Page>
      <Titre
        sous={`${etat.liens} points, soit ${fmtEuro(
          bons * 5,
        )} à dépenser en bons`}
      >
        Mes récompenses
      </Titre>

      <section className="rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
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
              Tes prochaines surprises apparaîtront ici.
            </p>
          </div>
        </section>
      )}
    </Page>
  );
}
