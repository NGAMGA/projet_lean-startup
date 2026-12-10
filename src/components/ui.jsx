import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { distanceDepuisMoi, formatDistance, statutOuverture } from "../data/commerces.js";
import { REGLES } from "../data/gamification.js";

export function Avatar({ commerce, taille = "md" }) {
  const tailles = {
    sm: "h-10 w-10 text-lg rounded-xl",
    md: "h-14 w-14 text-2xl rounded-2xl",
    lg: "h-20 w-20 text-4xl rounded-3xl",
  };
  return (
    <span
      className={`grid shrink-0 place-items-center bg-brand-soft font-display font-extrabold text-brand ${tailles[taille]}`}
    >
      {commerce.nom.replace(/^(La|Le|Les|L')\s*/i, "").charAt(0).toUpperCase()}
    </span>
  );
}

export function Pastille({ visitee }) {
  return visitee ? (
    <span className="shrink-0 rounded-full bg-line/70 px-3 py-1 text-xs font-extrabold text-muted">
      Déjà visitée
    </span>
  ) : (
    <span className="shrink-0 rounded-full bg-brand-soft px-3 py-1 text-xs font-extrabold text-brand">
      Nouveau · +{REGLES.xpNouvelleBoutique}
    </span>
  );
}

export function sousTitre(c) {
  const s = statutOuverture(c);
  return { texte: `${c.categorie} · ${formatDistance(distanceDepuisMoi(c))}`, statut: s };
}

export function LigneBoutique({ commerce, visitee }) {
  const { texte, statut } = sousTitre(commerce);
  return (
    <Link
      to={`/boutique/${commerce.id}`}
      className="flex items-center gap-3 rounded-3xl border border-line bg-white p-3 pr-4 shadow-card transition active:scale-[0.98]"
    >
      <Avatar commerce={commerce} />
      <div className="min-w-0 flex-1">
        <p className="font-display text-lg font-extrabold leading-tight">{commerce.nom}</p>
        <p className="text-sm font-semibold text-muted">
          {texte} ·{" "}
          <span className={statut.ouvert ? "text-mint" : "text-muted"}>{statut.label.split(" · ")[0]}</span>
        </p>
      </div>
      <Pastille visitee={visitee} />
    </Link>
  );
}

export function Barre({ pct, className = "" }) {
  return (
    <div className={`h-3 overflow-hidden rounded-full bg-brand-soft ${className}`}>
      <div
        className="h-full rounded-full bg-linear-to-r from-brand to-coral transition-all duration-700"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function LigneLien({ to, titre, valeur }) {
  return (
    <Link to={to} className="flex items-center justify-between gap-3 px-5 py-4 active:bg-brand-pale">
      <span className="font-extrabold text-brand">{titre}</span>
      <span className="flex items-center gap-1 text-sm font-bold text-muted">
        {valeur}
        <ChevronRight size={18} />
      </span>
    </Link>
  );
}

export function Page({ children, className = "" }) {
  return <div className={`anim-rise px-4 pb-14 pt-5 ${className}`}>{children}</div>;
}

export function Titre({ children, sous }) {
  return (
    <div className="mb-4">
      <h1 className="font-display text-3xl font-extrabold leading-tight">{children}</h1>
      {sous && <p className="mt-1 font-semibold text-muted">{sous}</p>}
    </div>
  );
}