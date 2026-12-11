
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Gift,
  Flame,
  Sparkles,
  Store,
  Clock,
  Shield,
} from "lucide-react";
import { useStore } from "../store.jsx";
import { getQuetesHebdo } from "../data/quetes.js";
import { Barre, Page, Titre } from "../components/ui.jsx";

function CarteQuete({ quete }) {
  return (
    <section className="rounded-3xl border border-line bg-white p-4 shadow-card">
      <div className="flex items-start gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-2xl">
          {quete.emoji}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-display text-lg font-extrabold text-brand">
              {quete.titre}
            </h2>
            {quete.faite && (
              <CheckCircle2 className="shrink-0 text-green-600" size={22} />
            )}
          </div>

          <p className="mt-1 text-sm font-semibold text-muted">
            {quete.description}
          </p>

          <div className="mt-3 flex items-center justify-between">
            <span className="rounded-full bg-brand-soft px-3 py-1 text-sm font-extrabold text-brand">
              +{quete.recompense} XP
            </span>
            <span
              className={`text-xs font-extrabold ${
                quete.faite ? "text-green-700" : "text-muted"
              }`}
            >
              {quete.faite ? "Terminée" : "À accomplir"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Quetes() {
  const {
    etat,
    validerParrainage,
    rejoindreCampagne,
  } = useStore();

  const infos = getQuetesHebdo(etat);

  const nombreFaites = infos.quetes.filter((q) => q.faite).length;
  const parrainagePossible = infos.achats.length > 0;
  const parrainageFait = infos.quetes.find(
    (q) => q.id === "parrainage",
  )?.faite;

  const campagne = etat.campagneCommercant?.active
    ? etat.campagneCommercant
    : null;

  const participation =
    etat.participationCampagne?.campagneId === campagne?.id
      ? etat.participationCampagne
      : null;

  const achatEnAttente = (etat.achatsEnAttente || []).some(
    (a) => a.shopId === "atelier-septentrion",
  );

  const boucliers = etat.boucliers || 0;

  return (
    <Page>
      <Titre sous="Relève des défis, gagne des XP et fais grandir ta série.">
        Mes quêtes
      </Titre>

      <section className="rounded-[1.75rem] bg-brand p-5 text-brand-pale shadow-card">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-brand-pale/80">
              Ma série hebdomadaire
            </p>
            <p className="mt-1 font-display text-4xl font-extrabold">
              {infos.serie} {infos.serie > 1 ? "semaines" : "semaine"}
            </p>
          </div>
          <Flame size={42} className="text-sun" />
        </div>

        <p className="mt-3 text-sm font-semibold text-brand-pale/80">
          Termine au moins une quête principale chaque semaine pour conserver ta série.
        </p>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/15 p-3">
          <Shield size={25} className="shrink-0 text-sun" />
          <div className="flex-1">
            <p className="font-extrabold">
              {boucliers} {boucliers > 1 ? "boucliers disponibles" : "bouclier disponible"}
            </p>
            <p className="text-xs font-semibold text-brand-pale/80">
              Un bouclier protège ta série si tu manques une semaine. Il est rare et se gagne dans les boosters.
            </p>
          </div>
        </div>
      </section>

      <div className="mb-3 mt-7 flex items-center justify-between">
        <h2 className="font-display text-xl font-extrabold text-brand">
          L'aventure de la semaine
        </h2>
        <span className="rounded-full bg-brand-soft px-3 py-1 text-sm font-extrabold text-brand">
          {nombreFaites}/3
        </span>
      </div>

      <Barre pct={(nombreFaites / 3) * 100} className="mb-4" />

      <div className="space-y-3">
        {infos.quetes.map((quete) => (
          <CarteQuete key={quete.id} quete={quete} />
        ))}
      </div>

      {campagne && (
        <section className="mt-5 rounded-3xl border-2 border-sun bg-white p-4 shadow-card">
          <div className="flex items-center gap-2">
            <Store size={22} />
            <span className="text-xs font-extrabold uppercase tracking-wide text-muted">
              Quête d'un commerçant
            </span>
          </div>

          <h2 className="mt-3 font-display text-xl font-extrabold">
            {campagne.titre}
          </h2>

          <p className="mt-1 text-sm font-semibold text-muted">
            {campagne.description}
          </p>

          <p className="mt-3 text-sm font-bold">
            Atelier Septentrion · {campagne.objectif} achats nécessaires
          </p>

          <p className="mt-1 font-extrabold text-brand">
            Récompense : +{campagne.recompenseXP} XP
          </p>

          {!participation ? (
            <button
              onClick={rejoindreCampagne}
              className="mt-4 w-full rounded-full bg-brand py-3 font-extrabold text-white"
            >
              Rejoindre la quête
            </button>
          ) : (
            <div className="mt-4">
              <div className="mb-2 flex justify-between text-sm font-bold">
                <span>Ma progression</span>
                <span>
                  {participation.achatsValides}/{campagne.objectif}
                </span>
              </div>

              <Barre
                pct={Math.min(
                  100,
                  (participation.achatsValides / campagne.objectif) * 100,
                )}
              />

              <p className="mt-2 text-sm font-bold">
                {participation.terminee
                  ? "Bravo ! Ta récompense a été attribuée."
                  : "Effectue tes achats et attends leur validation par le commerçant."}
              </p>
            </div>
          )}

          <Link
            to="/boutique/atelier-septentrion"
            className="mt-4 block text-center text-sm font-extrabold text-brand underline"
          >
            Découvrir la boutique
          </Link>
        </section>
      )}

      {achatEnAttente && (
        <section className="mt-4 flex items-start gap-3 rounded-2xl bg-sun-soft p-4">
          <Clock size={22} className="shrink-0" />
          <p className="text-sm font-semibold">
            Ton achat chez Atelier Septentrion attend la validation du commerçant.
            Tes récompenses seront attribuées après validation.
          </p>
        </section>
      )}

      <section className="mt-4 rounded-3xl border-2 border-dashed border-brand/30 bg-white p-4">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sun-soft text-2xl">
            {infos.surprise.emoji}
          </span>
          <div className="flex-1">
            <p className="font-display text-lg font-extrabold text-brand">
              {infos.surprise.titre}
            </p>
            <p className="text-sm font-semibold text-muted">
              {infos.surprise.description}
            </p>
          </div>
          {infos.surprise.faite && (
            <CheckCircle2 className="text-green-600" />
          )}
        </div>

        <p className="mt-3 text-sm font-extrabold text-brand">
          Récompense : +{infos.surprise.recompense} XP
        </p>
      </section>

      <section className="mt-4 rounded-3xl bg-sun-soft p-4">
        <div className="flex items-center gap-2 font-display text-lg font-extrabold text-brand-deep">
          <Sparkles size={20} />
          Bonus de la semaine
        </div>

        <p className="mt-1 text-sm font-semibold text-brand-deep">
          Termine les trois quêtes principales et gagne 100 XP supplémentaires.
        </p>

        <p className="mt-2 text-sm font-extrabold text-brand-deep">
          {nombreFaites === 3
            ? "Bravo, toutes les quêtes sont terminées !"
            : "Il te reste des quêtes à terminer."}
        </p>
      </section>

      <section className="mt-4 rounded-3xl border border-line bg-white p-4">
        <div className="flex items-center gap-2 font-display text-lg font-extrabold text-brand">
          <Gift size={20} />
          Parrainage — démonstration
        </div>

        <p className="mt-2 text-sm font-semibold text-muted">
          Simule l'achat de ton ami dans le même commerce où tu as déjà acheté.
        </p>

        <button
          type="button"
          disabled={!parrainagePossible || parrainageFait}
          onClick={validerParrainage}
          className="mt-3 w-full rounded-full bg-brand px-4 py-3 font-extrabold text-brand-pale disabled:cursor-not-allowed disabled:opacity-40"
        >
          {parrainageFait
            ? "Parrainage validé"
            : parrainagePossible
              ? "Simuler l'achat de mon ami"
              : "Effectue d'abord un achat cette semaine"}
        </button>
      </section>

      <Link
        to="/commercant"
        className="mt-5 block rounded-full border-2 border-line bg-white py-3 text-center font-extrabold"
      >
        Espace commerçant — Démonstration
      </Link>

      <p className="mt-5 text-center text-xs font-semibold text-muted">
        Les quêtes non terminées expirent à la fin de la semaine.
        Tes XP déjà gagnés restent acquis.
      </p>
    </Page>
  );
}
