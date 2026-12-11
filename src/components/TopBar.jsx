
import { Link } from "react-router-dom";
import { Gift, Heart } from "lucide-react";
import { useStore } from "../store.jsx";

export default function TopBar() {
  const { etat, ouvrirBoosters } = useStore();

  return (
    <header className="grad-header relative z-20 shrink-0 rounded-b-[2rem] px-4 pb-4 pt-[max(1.25rem,env(safe-area-inset-top))] text-white shadow-card">
      <div className="flex items-center gap-2.5 min-[380px]:gap-3">
        <Link
          to="/compte"
          aria-label="Mon compte"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/15 ring-4 ring-white/20 min-[380px]:h-14 min-[380px]:w-14"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white font-display text-xl font-extrabold text-brand min-[380px]:h-11 min-[380px]:w-11 min-[380px]:text-2xl">
            {etat.prenom?.charAt(0)?.toUpperCase() || "R"}
          </span>
        </Link>

        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-base font-extrabold leading-tight min-[380px]:text-xl">
            Bonjour {etat.prenom || ""} !
          </p>
          <p className="text-sm font-semibold text-white/70">
            {etat.xp} XP cumulés
          </p>
        </div>

        {etat.boosters > 0 && (
          <button
            onClick={ouvrirBoosters}
            aria-label={`Mes boosters : ${etat.boosters}`}
            className="anim-wiggle relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sun text-brand-deep shadow-md"
          >
            <Gift size={24} strokeWidth={2.4} />
            <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] font-extrabold text-white ring-2 ring-white">
              {etat.boosters}
            </span>
          </button>
        )}

        <Link
          to="/recompenses"
          aria-label="Mes points"
          className="flex shrink-0 items-center gap-2 rounded-full bg-white/15 py-1 pl-1 pr-3"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand">
            <Heart size={16} fill="currentColor" />
          </span>
          <span className="text-lg font-extrabold">{etat.liens}</span>
        </Link>
      </div>
    </header>
  );
}
