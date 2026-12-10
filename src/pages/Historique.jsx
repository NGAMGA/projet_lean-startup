import { Link } from "react-router-dom";
import { Zap } from "lucide-react";
import { useStore } from "../store.jsx";
import { trouverCommerce } from "../data/commerces.js";
import { Avatar, Page, Titre } from "../components/ui.jsx";
import { fmtDateHeure, fmtEuro, fmtSolde } from "../utils.js";

export default function Historique() {
  const { etat, ouvrirSimulation } = useStore();

  return (
    <Page>
      <Titre sous="Tes passages en caisse chez les commerçants.">Historique</Titre>
      {etat.historique.length === 0 ? (
        <div className="rounded-3xl bg-white p-6 text-center shadow-card">
          <p className="font-bold text-muted">Aucun passage pour l'instant.</p>
          <button
            onClick={() => ouvrirSimulation()}
            className="mt-4 rounded-full bg-brand px-6 py-3 font-extrabold text-white"
          >
            Simuler un passage en caisse
          </button>
        </div>
      ) : (
        <ul className="space-y-3">
          {etat.historique.map((h) => {
            const c = trouverCommerce(h.shopId);
            return (
              <li key={h.id}>
                <Link
                  to={`/boutique/${c.id}`}
                  className="flex items-center gap-3 rounded-3xl border border-line bg-white p-3 pr-4 shadow-card"
                >
                  <Avatar commerce={c} taille="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-extrabold">{c.nom}</p>
                    <p className="text-sm font-semibold text-muted">
                      {fmtDateHeure(h.date)} · {fmtEuro(h.montant ?? h.paye)}{h.combo ? " · combo x2" : ""}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-brand">+{fmtSolde(h.cashback ?? 0)}</p>
                    <p className="flex items-center justify-end gap-0.5 text-xs font-extrabold text-muted">
                      +{h.liens} pts · <Zap size={12} className="text-sun-dark" /> +{h.xp} XP
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Page>
  );
}