import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, MapPin, Percent } from "lucide-react";
import { useStore } from "../store.jsx";
import { distanceDepuisMoi, formatDistance, minutesMarche, statutOuverture, trouverCommerce } from "../data/commerces.js";
import { REGLES } from "../data/gamification.js";
import { Avatar, Page } from "../components/ui.jsx";
import { itineraireUrl } from "../utils.js";

export default function Fiche() {
  const { id } = useParams();
  const { etat, ouvrirSimulation } = useStore();
  const c = trouverCommerce(id);

  if (!c) {
    return (
      <Page>
        <p className="font-bold text-muted">Cette boutique n'existe pas.</p>
        <Link to="/boutiques" className="font-extrabold text-brand">Voir toutes les boutiques</Link>
      </Page>
    );
  }

  const dist = distanceDepuisMoi(c);
  const statut = statutOuverture(c);
  const visites = etat.visites[c.id] || 0;

  return (
    <Page>
      <Link to="/boutiques" className="mb-4 inline-flex items-center gap-1 font-extrabold text-brand">
        <ArrowLeft size={18} /> Boutiques
      </Link>

      <div className="flex items-center gap-4">
        <Avatar commerce={c} taille="lg" />
        <div>
          <h1 className="font-display text-3xl font-extrabold leading-tight">{c.nom}</h1>
          <p className="font-bold text-muted">{c.categorie}</p>
          <span
            className={`mt-1 inline-block rounded-full px-3 py-0.5 text-xs font-extrabold ${
              visites > 0 ? "bg-line/70 text-muted" : "bg-brand-soft text-brand"
            }`}
          >
            {visites > 0 ? `Visitée ${visites} fois` : `Nouveau · +${REGLES.xpNouvelleBoutique} XP`}
          </span>
        </div>
      </div>

      <p className="mt-5 font-semibold leading-relaxed text-ink/80">{c.description}</p>

      <ul className="mt-5 space-y-3 rounded-[1.75rem] border border-line bg-white p-5 shadow-card">
        <li className="flex items-start gap-3 font-bold">
          <MapPin className="mt-0.5 shrink-0 text-brand" size={20} />
          <span>
            {c.adresse}
            <span className="block text-sm font-semibold text-muted">
              {formatDistance(dist)} · {minutesMarche(dist)} min à pied
            </span>
          </span>
        </li>
        <li className="flex items-start gap-3 font-bold">
          <Clock className="mt-0.5 shrink-0 text-brand" size={20} />
          <span>
            <span className={statut.ouvert ? "text-mint" : ""}>{statut.label}</span>
            <span className="block text-sm font-semibold text-muted">Horaires indicatifs (prototype)</span>
          </span>
        </li>
        <li className="flex items-start gap-3 font-bold">
          <Percent className="mt-0.5 shrink-0 text-brand" size={20} />
          <span>
            {c.cashback} % de cashback en liens
            <span className="block text-sm font-semibold text-muted">Taux simulé pour la démonstration</span>
          </span>
        </li>
      </ul>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <a
          href={itineraireUrl(c)}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border-2 border-line bg-white py-3.5 text-center font-extrabold"
        >
          Itinéraire
        </a>
        <button
          onClick={() => ouvrirSimulation(c.id)}
          className="rounded-full bg-brand py-3.5 font-extrabold text-white shadow-[0_14px_24px_-10px_rgb(106_76_255/0.8)]"
        >
          Simuler un achat
        </button>
      </div>
    </Page>
  );
}