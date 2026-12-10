import { Link } from "react-router-dom";
import { Check, ChevronRight } from "lucide-react";
import { useStore } from "../store.jsx";
import { PARCOURS, REGLES, avancementParcours } from "../data/gamification.js";
import { trouverCommerce } from "../data/commerces.js";
import { Barre, Page, Titre } from "../components/ui.jsx";

export default function Parcours() {
  const { etat } = useStore();

  return (
    <Page>
      <Titre sous="Visite les boutiques d'un parcours pour gagner de l'XP, un booster et un badge.">
        Mes parcours
      </Titre>
      <div className="space-y-4">
        {PARCOURS.map((p) => {
          const av = avancementParcours(p, etat.visites);
          return (
            <section key={p.id} className="rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-extrabold leading-tight">
                    {p.emoji} {p.nom}
                  </h2>
                  <p className="font-semibold text-muted">{p.description}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-extrabold ${
                    av.termine ? "bg-mint-soft text-mint" : "bg-brand-soft text-brand"
                  }`}
                >
                  {av.termine ? "Terminé" : `${av.faites} sur ${av.total}`}
                </span>
              </div>
              <Barre pct={(av.faites / av.total) * 100} className="my-4" />
              <ul className="space-y-1">
                {p.etapes.map((id) => {
                  const c = trouverCommerce(id);
                  const fait = etat.visites[id] > 0;
                  return (
                    <li key={id}>
                      <Link
                        to={`/boutique/${id}`}
                        className="flex items-center gap-3 rounded-2xl px-2 py-2 active:bg-brand-pale"
                      >
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 ${
                            fait ? "border-brand bg-brand text-white" : "border-line text-transparent"
                          }`}
                        >
                          <Check size={14} strokeWidth={3} />
                        </span>
                        <span className={`font-bold ${fait ? "text-muted line-through" : ""}`}>{c.nom}</span>
                        <ChevronRight size={16} className="ml-auto text-muted" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 rounded-2xl bg-sun-soft px-4 py-2.5 text-sm font-extrabold text-brand-deep">
                Récompense : +{REGLES.xpParcoursTermine} XP, 1 booster et le badge « {p.badge} »
              </p>
            </section>
          );
        })}
      </div>
    </Page>
  );
}
