import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useStore } from "../store.jsx";
import { FAMILLES, commercesParDistance, statutOuverture } from "../data/commerces.js";
import { LigneBoutique, Page, Titre } from "../components/ui.jsx";

export default function Boutiques() {
  const { etat } = useStore();
  const [recherche, setRecherche] = useState("");
  const [famille, setFamille] = useState(null);
  const [jamais, setJamais] = useState(false);
  const [ouvertes, setOuvertes] = useState(false);

  const liste = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    return commercesParDistance.filter((c) => {
      if (q && !`${c.nom} ${c.categorie} ${c.adresse} ${c.description}`.toLowerCase().includes(q)) return false;
      if (famille && c.famille !== famille) return false;
      if (jamais && etat.visites[c.id] > 0) return false;
      if (ouvertes && !statutOuverture(c).ouvert) return false;
      return true;
    });
  }, [recherche, famille, jamais, ouvertes, etat.visites]);

  const chip = (actif, pointille = false) =>
    `shrink-0 rounded-full px-4 py-2 text-sm font-extrabold transition ${
      actif
        ? "bg-brand text-white"
        : pointille
          ? "border-2 border-dashed border-brand/40 bg-transparent text-ink"
          : "border border-line bg-white text-ink"
    }`;

  return (
    <Page>
      <Titre>Boutiques</Titre>
      <label className="flex items-center gap-3 rounded-full border border-line bg-white px-5 py-3.5 shadow-card">
        <Search size={20} className="text-muted" />
        <input
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Nom, produit, rue…"
          className="w-full bg-transparent font-semibold outline-none placeholder:text-muted/80"
        />
      </label>

      <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">
        <button className={chip(!famille)} onClick={() => setFamille(null)}>Toutes</button>
        {FAMILLES.map((f) => (
          <button key={f} className={chip(famille === f)} onClick={() => setFamille(famille === f ? null : f)}>
            {f}s
          </button>
        ))}
      </div>
      <div className="no-scrollbar -mx-4 mt-2 flex gap-2 overflow-x-auto px-4">
        <button className={chip(jamais, true)} onClick={() => setJamais(!jamais)}>Jamais visitées</button>
        <button className={chip(ouvertes, true)} onClick={() => setOuvertes(!ouvertes)}>Ouvertes maintenant</button>
      </div>

      <div className="mb-3 mt-5 flex justify-between text-sm font-bold text-muted">
        <span>{liste.length} {liste.length > 1 ? "boutiques" : "boutique"}</span>
        <span>Trié par distance</span>
      </div>
      <div className="space-y-3">
        {liste.map((c) => (
          <LigneBoutique key={c.id} commerce={c} visitee={etat.visites[c.id] > 0} />
        ))}
        {liste.length === 0 && (
          <p className="rounded-3xl bg-white p-6 text-center font-bold text-muted shadow-card">
            Aucune boutique trouvée. Essaie un autre filtre.
          </p>
        )}
      </div>
    </Page>
  );
}