import { Link } from "react-router-dom";
import { ChevronRight, Sparkles } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useStore } from "../store.jsx";
import { VALEUR_BON_LIENS, comboDuJour, queteDuMoment, reductionCombo } from "../data/gamification.js";
import { commercesParDistance, trouverCommerce } from "../data/commerces.js";
import { Barre, LigneBoutique, Page } from "../components/ui.jsx";
import { fmtEuro } from "../utils.js";

export default function Explorer() {
  const { etat } = useStore();
  const bons = Math.floor(etat.liens / VALEUR_BON_LIENS);
  const quete = queteDuMoment(etat.visites);
  const combo = comboDuJour(etat).length;
  const aDecouvrir = commercesParDistance.filter((c) => !(etat.visites[c.id] > 0)).slice(0, 3);

  return (
    <Page>
      <h1 className="font-display text-4xl font-extrabold leading-tight">Bonjour {etat.prenom}</h1>
      <p className="mb-5 mt-1 font-semibold text-muted">Une petite aventure aujourd'hui ?</p>

      <section className="grad-hero relative overflow-hidden rounded-[2rem] p-5 text-white shadow-hero">
        <span className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <span className="pointer-events-none absolute -bottom-14 -left-8 h-36 w-36 rounded-full bg-white/10" />
        <div className="relative flex items-start justify-between gap-3">
          <div>
            <p className="font-bold text-white/75">Ma carte Liamm</p>
            <p className="whitespace-nowrap font-display text-4xl font-extrabold leading-none">{etat.liens} liens</p>
            <p className="mt-2 font-bold text-white/80">soit {fmtEuro(bons * 5)} à dépenser</p>
          </div>
          <Link to="/ma-carte" aria-label="Afficher mon QR code" className="rounded-2xl bg-white p-2.5">
            <QRCodeSVG value={`LIAMM:${etat.membreId}`} size={64} fgColor="#11231e" bgColor="#ffffff" />
          </Link>
        </div>
        <Link
          to="/recompenses"
          className="relative mt-5 flex items-center justify-between rounded-full bg-white px-5 py-3.5 font-extrabold text-brand"
        >
          {bons} {bons > 1 ? "bons" : "bon"} à dépenser
          <ChevronRight />
        </Link>
      </section>

      <div className="mt-4 flex items-center gap-2 rounded-2xl bg-sun-soft px-4 py-2.5 text-sm font-extrabold text-brand-deep">
        <Sparkles size={18} className="shrink-0" />
        {combo > 0
          ? `Combo du jour x${combo} · −${reductionCombo(combo)} % à la prochaine`
          : "Fais un premier achat aujourd'hui pour lancer ton combo"}
      </div>

      <div className="mb-3 mt-7 flex items-baseline justify-between">
        <h2 className="font-display text-2xl font-extrabold">Ta quête du moment</h2>
        <Link to="/parcours" className="font-extrabold text-brand">Toutes</Link>
      </div>
      {quete ? (
        <Link
          to={quete.av.prochaine ? `/boutique/${quete.av.prochaine}` : "/parcours"}
          className="block rounded-[1.75rem] border border-line bg-white p-5 shadow-card"
        >
          <p className="font-display text-2xl font-extrabold">
            {quete.parcours.emoji} {quete.parcours.nom}
          </p>
          <Barre pct={(quete.av.faites / quete.av.total) * 100} className="my-4" />
          <div className="flex items-center justify-between font-bold text-muted">
            <span>Prochaine étape : {trouverCommerce(quete.av.prochaine).nom}</span>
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
          <h2 className="mb-3 mt-7 font-display text-2xl font-extrabold">À découvrir près de toi</h2>
          <div className="space-y-3">
            {aDecouvrir.map((c) => (
              <LigneBoutique key={c.id} commerce={c} visitee={false} />
            ))}
          </div>
        </>
      )}
    </Page>
  );
}