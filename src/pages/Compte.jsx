import { Check } from "lucide-react";
import { useStore } from "../store.jsx";
import {
  NIVEAUX,
  PARCOURS,
  avancementParcours,
  badgesDe,
  niveauActuel,
  niveauSuivant,
  progression,
} from "../data/gamification.js";
import { Barre, LigneLien, Page } from "../components/ui.jsx";

function Stat({ valeur, label }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-4 text-center shadow-card">
      <p className="font-display text-3xl font-extrabold">{valeur}</p>
      <p className="text-sm font-bold leading-tight text-muted">{label}</p>
    </div>
  );
}

export default function Compte() {
  const { etat, reinitialiser, donnerBooster } = useStore();
  const niv = niveauActuel(etat.xp);
  const suivant = niveauSuivant(etat.xp);
  const badges = badgesDe(etat);
  const decouvertes = Object.values(etat.visites).filter((v) => v > 0).length;
  const finis = PARCOURS.filter((p) => avancementParcours(p, etat.visites).termine).length;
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
          <h1 className="font-display text-3xl font-extrabold">{etat.nom}</h1>
          <p className="font-semibold text-muted">
            {niv.nom} niveau {niv.niveau} · Rennes centre
          </p>
        </div>
      </div>

      <section className="rounded-[2rem] border border-line bg-white p-5 shadow-card">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-xl font-extrabold">Niveau {niv.niveau}</h2>
          <span className="font-extrabold text-muted">
            {etat.xp} / {suivant ? suivant.xpRequis : etat.xp} XP
          </span>
        </div>
        <Barre pct={progression(etat.xp)} className="my-4" />
        <ol className="-mx-2 grid grid-cols-5 gap-0.5 text-center">
          {NIVEAUX.map((n) => {
            const fait = etat.xp >= n.xpRequis && n.niveau !== niv.niveau;
            const actuel = n.niveau === niv.niveau;
            return (
              <li key={n.niveau} className="flex flex-col items-center gap-1.5">
                <span
                  className={`grid h-11 w-11 place-items-center rounded-full font-display text-lg font-extrabold ${
                    fait
                      ? "bg-brand text-white"
                      : actuel
                        ? "bg-brand-soft text-brand ring-[3px] ring-brand"
                        : "bg-line/70 text-muted"
                  }`}
                >
                  {fait ? <Check size={20} strokeWidth={3} /> : n.niveau}
                </span>
                <span className={`text-[10px] font-extrabold leading-tight tracking-tight ${fait || actuel ? "text-brand" : "text-muted"}`}>
                  {n.nom}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 rounded-2xl bg-brand-pale p-4 text-sm font-bold leading-snug text-muted">
          {suivant ? "Chaque niveau franchi te donne un booster surprise. " : "Niveau maximum atteint, bravo ! "}
          1 € dépensé = 1 XP. Il faut 250 XP pour chacun des 3 premiers niveaux, puis 500 XP.
        </p>
      </section>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <Stat valeur={decouvertes} label={decouvertes > 1 ? "boutiques découvertes" : "boutique découverte"} />
        <Stat valeur={badges.length} label={badges.length > 1 ? "badges" : "badge"} />
        <Stat valeur={finis} label={finis > 1 ? "parcours finis" : "parcours fini"} />
      </div>

      {badges.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {badges.map((b) => (
            <span key={b.id} className="rounded-full bg-sun-soft px-3 py-1.5 text-sm font-extrabold text-brand-deep">
              {b.emoji} {b.nom}
            </span>
          ))}
        </div>
      )}

      <h2 className="mb-2 mt-7 px-1 text-xs font-extrabold uppercase tracking-widest text-muted">Mon activité</h2>
      <div className="divide-y divide-line overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-card">
        <LigneLien to="/recompenses" titre="Mes récompenses et bons" valeur={`${etat.liens} points`} />
        <LigneLien to="/parcours" titre="Mes parcours" valeur={`${enCours} en cours`} />
        <LigneLien to="/historique" titre="Historique des passages" valeur={`${etat.historique.length}`} />
      </div>

      <h2 className="mb-2 mt-7 px-1 text-xs font-extrabold uppercase tracking-widest text-muted">Outils de test</h2>
      <button
        onClick={donnerBooster}
        className="w-full rounded-full border-2 border-dashed border-sun-dark/50 bg-sun-soft py-3 text-sm font-extrabold text-brand-deep"
      >
        🎁 Recevoir un booster (test)
      </button>
      <button
        onClick={() => {
          if (window.confirm("Remettre le profil de démo à zéro ?")) reinitialiser();
        }}
        className="mt-3 w-full rounded-full border-2 border-dashed border-line py-3 text-sm font-extrabold text-muted"
      >
        Réinitialiser la démo
      </button>
    </Page>
  );
}