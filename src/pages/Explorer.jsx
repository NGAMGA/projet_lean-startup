
import { Link } from "react-router-dom";
import { ChevronRight, Heart, Sparkles } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useStore } from "../store.jsx";
import {
  VALEUR_BON_LIENS,
  comboDuJour,
  queteDuMoment,
  niveauActuel,
  niveauSuivant,
  progression,
} from "../data/gamification.js";
import {
  commercesParDistance,
  trouverCommerce,
} from "../data/commerces.js";
import {
  Barre,
  LigneBoutique,
  Page,
} from "../components/ui.jsx";
import { fmtSolde } from "../utils.js";

export default function Explorer() {
  const { etat } = useStore();

  const niveau = niveauActuel(etat.xp);
  const suivant = niveauSuivant(etat.xp);
  const progressionXP = progression(etat.xp);

  const xpDansNiveau = etat.xp - niveau.xpRequis;
  const xpNecessaires = suivant
    ? suivant.xpRequis - niveau.xpRequis
    : 0;

  const bons = Math.floor(etat.liens / VALEUR_BON_LIENS);
  const quete = queteDuMoment(etat.visites);
  const combo = comboDuJour(etat).length;

  const aDecouvrir = commercesParDistance
    .filter((c) => !(etat.visites[c.id] > 0))
    .slice(0, 3);

  return (
    <Page>
      <h1 className="font-display text-4xl font-extrabold leading-tight">
        Bonjour {etat.prenom},
      </h1>

      {/* Barre XP immédiatement sous Bonjour */}
      <section className="mt-1 mb-4 rounded-3xl border border-line bg-white p-4 shadow-card">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <p className="font-extrabold text-brand">
              Ta progression
            </p>

            <p className="text-xs font-semibold text-muted">
              Continue tes achats pour débloquer des récompenses !
            </p>
          </div>

          <span className="text-xl">⚡</span>
        </div>

        <div className="mb-2 flex items-center justify-between gap-2 text-sm font-extrabold">
          <span className="text-brand">
            {suivant
              ? `${xpDansNiveau} / ${xpNecessaires} XP`
              : "Progression maximale atteinte"}
          </span>

          <span className="text-brand">
            {progressionXP} %
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-brand-pale">
          <div
            className="h-full rounded-full bg-brand transition-all duration-500"
            style={{ width: `${progressionXP}%` }}
          />
        </div>

        <p className="mt-2 text-right text-xs font-semibold text-muted">
          {etat.xp} XP cumulés
        </p>
      </section>

      <p className="mb-4 mt-1 font-semibold text-muted">
        Une petite aventure aujourd'hui ?
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-3xl border-2 border-sun/70 bg-sun-soft p-4">
          <p className="text-sm font-bold text-brand-deep/75">
            Votre solde
          </p>

          <p className="mt-2 whitespace-nowrap font-display text-3xl font-extrabold text-ink">
            {fmtSolde(etat.solde)}
          </p>
        </div>

        <div className="rounded-3xl border-2 border-sun/70 bg-sun-soft p-4">
          <p className="text-sm font-bold text-brand-deep/75">
            Vos points Roka
          </p>

          <p className="mt-2 flex items-center gap-2 font-display text-3xl font-extrabold text-ink">
            {etat.liens}

            <span className="grid h-8 w-8 place-items-center rounded-full border-[3px] border-ink">
              <Heart size={15} fill="currentColor" />
            </span>
          </p>
        </div>
      </div>

      <section className="grad-hero relative mt-4 overflow-hidden rounded-[2rem] p-5 text-white shadow-hero">
        <span className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <span className="pointer-events-none absolute -bottom-14 -left-8 h-36 w-36 rounded-full bg-white/10" />

        <div className="relative flex items-center justify-between gap-3">
          <div>
            <p className="font-bold text-white/75">
              Ma carte Roka
            </p>

            <p className="font-display text-2xl font-extrabold leading-tight">
              Montre ce QR en caisse
            </p>

            <p className="mt-2 text-sm font-bold text-white/80">
              1 scan = cashback + points
            </p>
          </div>

          <Link
            to="/ma-carte"
            aria-label="Afficher mon QR code"
            className="shrink-0 rounded-2xl bg-white p-2.5"
          >
            <QRCodeSVG
              value={`ROKA:${etat.membreId}`}
              size={72}
              fgColor="#11231e"
              bgColor="#ffffff"
            />
          </Link>
        </div>

        <Link
          to="/recompenses"
          className="relative mt-5 flex items-center justify-between rounded-full bg-white px-5 py-3.5 font-extrabold text-brand"
        >
          {bons} {bons > 1 ? "bons" : "bon"} de 5 € à dépenser
          <ChevronRight />
        </Link>
      </section>

      <div className="mt-4 flex items-center gap-2 rounded-2xl bg-sun-soft px-4 py-2.5 text-sm font-extrabold text-brand-deep">
        <Sparkles size={18} className="shrink-0" />

        {combo > 0
          ? "Combo actif : tes points sont doublés dans un autre commerce"
          : "Combo : un 2e commerce dans la journée double tes points"}
      </div>

      <div className="mb-3 mt-7 flex items-baseline justify-between">
        <h2 className="font-display text-2xl font-extrabold">
          Ta quête du moment
        </h2>

        <Link
          to="/parcours"
          className="font-extrabold text-brand"
        >
          Toutes
        </Link>
      </div>

      {quete ? (
        <Link
          to={
            quete.av.prochaine
              ? `/boutique/${quete.av.prochaine}`
              : "/parcours"
          }
          className="block rounded-[1.75rem] border border-line bg-white p-5 shadow-card"
        >
          <p className="font-display text-2xl font-extrabold">
            {quete.parcours.emoji} {quete.parcours.nom}
          </p>

          <Barre
            pct={(quete.av.faites / quete.av.total) * 100}
            className="my-4"
          />

          <div className="flex items-center justify-between font-bold text-muted">
            <span>
              Prochaine étape :{" "}
              {trouverCommerce(quete.av.prochaine).nom}
            </span>

            <span className="shrink-0 font-extrabold text-brand">
              {quete.av.faites} sur {quete.av.total}
            </span>
          </div>
        </Link>
      ) : (
        <p className="rounded-3xl bg-white p-5 font-bold text-muted shadow-card">
          Tous les parcours sont terminés. Bravo !
        </p>
      )}

      {aDecouvrir.length > 0 && (
        <>
          <h2 className="mb-3 mt-7 font-display text-2xl font-extrabold">
            À découvrir près de toi
          </h2>

          <div className="space-y-3">
            {aDecouvrir.map((c) => (
              <LigneBoutique
                key={c.id}
                commerce={c}
                visitee={false}
              />
            ))}
          </div>
        </>
      )}
    </Page>
  );
}
