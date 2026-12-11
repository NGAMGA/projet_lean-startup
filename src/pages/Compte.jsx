
import { useStore } from "../store.jsx";
import {
  PARCOURS,
  avancementParcours,
  badgesDe,
} from "../data/gamification.js";
import { LigneLien, Page } from "../components/ui.jsx";
import { fmtSolde } from "../utils.js";

function Stat({ valeur, label }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-4 text-center shadow-card">
      <p className="font-display text-3xl font-extrabold">{valeur}</p>
      <p className="text-sm font-bold leading-tight text-muted">{label}</p>
    </div>
  );
}

export default function Compte() {
  const { etat, reinitialiser } = useStore();

  const badges = badgesDe(etat);

  const decouvertes = Object.values(etat.visites).filter(
    (v) => v > 0,
  ).length;

  const finis = PARCOURS.filter((p) =>
    avancementParcours(p, etat.visites).termine,
  ).length;

  const enCours = PARCOURS.length - finis;

  const initiales = etat.nom
    .split(" ")
    .map((m) => m[0])
    .join("");

  return (
    <Page>
      <div className="mb-5 flex items-center gap-4">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-brand-soft font-display text-3xl font-extrabold text-brand">
          {initiales}
        </span>

        <div>
          <h1 className="font-display text-3xl font-extrabold">
            {etat.nom}
          </h1>
          <p className="font-semibold text-muted">
            Membre Roka · Rennes centre
          </p>
        </div>
      </div>

      <section className="rounded-[2rem] border border-line bg-white p-5 shadow-card">
        <h2 className="font-display text-xl font-extrabold">
          Mes XP
        </h2>

        <p className="mt-2 font-display text-4xl font-extrabold text-brand">
          {etat.xp} XP
        </p>

        <p className="mt-2 text-sm font-semibold leading-relaxed text-muted">
          Accumule des XP grâce à tes achats, tes quêtes et tes parcours.
          Termine les trois missions principales de la semaine pour obtenir un booster surprise.
        </p>
      </section>

      <section className="mt-4 rounded-3xl border border-line bg-white p-4 shadow-card">
        <p className="text-sm font-bold text-muted">
          Mon cashback disponible
        </p>
        <p className="mt-1 font-display text-3xl font-extrabold text-brand">
          {fmtSolde(etat.solde || 0)}
        </p>
      </section>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <Stat
          valeur={decouvertes}
          label={decouvertes > 1 ? "boutiques découvertes" : "boutique découverte"}
        />

        <Stat
          valeur={badges.length}
          label={badges.length > 1 ? "badges" : "badge"}
        />

        <Stat
          valeur={finis}
          label={finis > 1 ? "parcours finis" : "parcours fini"}
        />
      </div>

      {badges.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {badges.map((b) => (
            <span
              key={b.id}
              className="rounded-full bg-sun-soft px-3 py-1.5 text-sm font-extrabold text-brand-deep"
            >
              {b.emoji} {b.nom}
            </span>
          ))}
        </div>
      )}

      <h2 className="mb-2 mt-7 px-1 text-xs font-extrabold uppercase tracking-widest text-muted">
        Mon activité
      </h2>

      <div className="divide-y divide-line overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-card">
        <LigneLien
          to="/recompenses"
          titre="Mes récompenses et bons"
          valeur={`${etat.liens} points`}
        />

        <LigneLien
          to="/parcours"
          titre="Mes parcours"
          valeur={`${enCours} en cours`}
        />

        <LigneLien
          to="/historique"
          titre="Historique des passages"
          valeur={`${etat.historique.length}`}
        />
      </div>

      <h2 className="mb-2 mt-7 px-1 text-xs font-extrabold uppercase tracking-widest text-muted">
        Outils de test
      </h2>

      <button
        onClick={() => {
          if (window.confirm("Remettre le profil de démo à zéro ?")) {
            reinitialiser();
          }
        }}
        className="w-full rounded-full border-2 border-dashed border-line py-3 text-sm font-extrabold text-muted"
      >
        Réinitialiser la démo
      </button>
    </Page>
  );
}

