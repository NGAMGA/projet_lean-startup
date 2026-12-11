
import { useMemo, useState } from "react";
import { Search, Map, List } from "lucide-react";
import { useStore } from "../store.jsx";
import { FAMILLES, commercesParDistance, statutOuverture } from "../data/commerces.js";
import { LigneBoutique, Page, Titre } from "../components/ui.jsx";
import Carte from "./Carte.jsx";

export default function Boutiques() {
  const { etat } = useStore();
  const [recherche, setRecherche] = useState("");
  const [famille, setFamille] = useState(null);
  const [jamais, setJamais] = useState(false);
  const [ouvertes, setOuvertes] = useState(false);
  const [vue, setVue] = useState("liste");

  const liste = useMemo(() => {
    const q = recherche.trim().toLowerCase();

    return commercesParDistance.filter((c) => {
      if (
        q &&
        !`${c.nom} ${c.categorie} ${c.adresse} ${c.description}`
          .toLowerCase()
          .includes(q)
      ) return false;

      if (famille && c.famille !== famille) return false;
      if (jamais && etat.visites[c.id] > 0) return false;
      if (ouvertes && !statutOuverture(c).ouvert) return false;

      return true;
    });
  }, [recherche, famille, jamais, ouvertes, etat.visites]);

  const chip = (actif, pointille = false) =>
    `shrink-0 rounded-full px-4 py-2 text-sm font-extrabold transition ${
      actif
        ? "bg-brand text-brand-pale"
        : pointille
          ? "border-2 border-dashed border-brand/40 bg-transparent text-brand"
          : "border border-line bg-white text-brand"
    }`;

  return (
    <Page>
      <Titre sous="Trouve les commerces près de toi et découvre leurs univers.">
        Boutiques
      </Titre>

      <div className="mb-4 grid grid-cols-2 gap-2 rounded-full bg-brand-soft p-1">
        <button
          type="button"
          onClick={() => setVue("liste")}
          className={`flex items-center justify-center gap-2 rounded-full py-2.5 font-extrabold ${
            vue === "liste" ? "bg-brand text-brand-pale shadow-card" : "text-brand"
          }`}
        >
          <List size={18} />
          Liste
        </button>
        <button
          type="button"
          onClick={() => setVue("carte")}
          className={`flex items-center justify-center gap-2 rounded-full py-2.5 font-extrabold ${
            vue === "carte" ? "bg-brand text-brand-pale shadow-card" : "text-brand"
          }`}
        >
          <Map size={18} />
          Carte
        </button>
      </div>

      {vue === "carte" ? (
        <div className="-mx-4 h-[calc(100dvh-260px)] min-h-[500px] overflow-hidden">
          <Carte />
        </div>
      ) : (
        <>
          <label className="flex items-center gap-3 rounded-full border border-line bg-white px-5 py-3.5 shadow-card">
            <Search size={20} className="text-brand" />
            <input
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Nom, produit, rue…"
              className="w-full bg-transparent font-semibold text-brand outline-none placeholder:text-muted/80"
            />
          </label>

          <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">
            <button className={chip(!famille)} onClick={() => setFamille(null)}>
              Toutes
            </button>
            {FAMILLES.map((f) => (
              <button
                key={f}
                className={chip(famille === f)}
                onClick={() => setFamille(famille === f ? null : f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="no-scrollbar -mx-4 mt-2 flex gap-2 overflow-x-auto px-4">
            <button
              className={chip(jamais, true)}
              onClick={() => setJamais(!jamais)}
            >
              Jamais visitées
            </button>
            <button
              className={chip(ouvertes, true)}
              onClick={() => setOuvertes(!ouvertes)}
            >
              Ouvertes maintenant
            </button>
          </div>

          <div className="mb-3 mt-5 flex justify-between text-sm font-bold text-muted">
            <span>
              {liste.length} {liste.length > 1 ? "boutiques" : "boutique"}
            </span>
            <span>Trié par distance</span>
          </div>

          <div className="space-y-3">
            {liste.map((c) => (
              <LigneBoutique
                key={c.id}
                commerce={c}
                visitee={etat.visites[c.id] > 0}
              />
            ))}

            {liste.length === 0 && (
              <p className="rounded-3xl bg-white p-6 text-center font-bold text-muted shadow-card">
                Aucune boutique trouvée. Essaie un autre filtre.
              </p>
            )}
          </div>
        </>
      )}
    </Page>
  );
}
