

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Flame,
  Gift,
  Lock,
  MapPin,
  Shield,
  Sparkles,
  Target,
} from "lucide-react";

import { useStore } from "../store.jsx";
import { getQuetesHebdo } from "../data/quetes.js";
import { Barre, Page, Titre } from "../components/ui.jsx";

function CarteMission({ mission, active, onClick }) {
  const verrouillee = !mission.debloquee;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={verrouillee}
      className={`w-full rounded-3xl border bg-white p-4 text-left shadow-card transition ${
        verrouillee
          ? "cursor-not-allowed border-line opacity-60"
          : active
            ? "border-2 border-brand"
            : "border-line active:scale-[0.98]"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl ${
            verrouillee ? "bg-gray-100 grayscale" : "bg-brand-soft"
          }`}
        >
          {verrouillee ? "🔒" : mission.emoji}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-extrabold uppercase tracking-wide text-muted">
              Mission {mission.numero}
            </p>

            {mission.faite ? (
              <CheckCircle2
                className="shrink-0 text-green-600"
                size={22}
              />
            ) : verrouillee ? (
              <Lock className="shrink-0 text-muted" size={20} />
            ) : (
              <ChevronRight className="shrink-0 text-muted" size={22} />
            )}
          </div>

          <h3 className="mt-1 font-display text-lg font-extrabold text-brand">
            {mission.titre}
          </h3>
        </div>
      </div>

      <p className="mt-3 text-sm font-semibold text-muted">
        {verrouillee
          ? "Termine la mission précédente pour débloquer ce défi."
          : mission.description}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs font-extrabold text-brand">
          {mission.faite
            ? "Mission terminée"
            : verrouillee
              ? "Mission verrouillée"
              : "Découvrir la mission"}
        </span>

        <span className="text-xs font-bold text-muted">
          {mission.progression}/{mission.objectif}
        </span>
      </div>

      <div className="mt-2">
        <Barre
          pct={(mission.progression / mission.objectif) * 100}
        />
      </div>
    </button>
  );
}

function DetailMission({ mission, fermer }) {
  return (
    <section className="mt-5 rounded-3xl border-2 border-sun bg-white p-5 shadow-card">
      <button
        type="button"
        onClick={fermer}
        className="mb-4 inline-flex items-center gap-2 text-sm font-extrabold text-brand"
      >
        <ArrowLeft size={18} />
        Retour aux missions
      </button>

      <div className="flex items-center gap-3">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sun-soft text-3xl">
          {mission.emoji}
        </span>

        <div className="flex-1">
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted">
            Détail de la mission
          </p>

          <h2 className="font-display text-xl font-extrabold text-brand">
            {mission.titre}
          </h2>
        </div>

        {mission.faite && (
          <CheckCircle2
            className="shrink-0 text-green-600"
            size={25}
          />
        )}
      </div>

      <p className="mt-4 font-semibold leading-relaxed text-muted">
        {mission.description}
      </p>

      <div className="mt-5 rounded-2xl bg-brand-pale p-4">
        <h3 className="font-display font-extrabold text-brand">
          Comment réussir cette mission ?
        </h3>

        <ol className="mt-3 space-y-3">
          {mission.instructions.map((instruction, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-xs font-extrabold text-white">
                {index + 1}
              </span>

              <span className="pt-1 text-sm font-semibold">
                {instruction}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-extrabold text-brand">
            Ta progression
          </span>

          <span className="text-sm font-extrabold text-muted">
            {mission.progression}/{mission.objectif}
          </span>
        </div>

        <Barre
          pct={(mission.progression / mission.objectif) * 100}
        />
      </div>

      {mission.faite ? (
        <div className="mt-5 rounded-2xl bg-green-50 p-4 text-center">
          <CheckCircle2
            className="mx-auto mb-2 text-green-600"
            size={30}
          />

          <p className="font-extrabold text-green-700">
            Mission accomplie !
          </p>

          <p className="mt-1 text-sm font-semibold text-green-700">
            Bravo ! Tu as gagné un booster.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-5 flex items-center gap-2 text-sm font-bold text-muted">
            <Gift size={19} />
            Termine cette mission pour gagner un booster.
          </div>

          <Link
            to="/boutiques"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 font-extrabold text-white shadow-cta"
          >
            <MapPin size={19} />
            Découvrir les boutiques
          </Link>
        </>
      )}
    </section>
  );
}

export default function Quetes() {
  const { etat, ouvrirBoosters } = useStore();

  const infos = getQuetesHebdo(etat);

  const [missionActive, setMissionActive] = useState(null);

  const missions = infos.quetes;

  const missionSelectionnee = missions.find(
    (mission) => mission.id === missionActive,
  );

  const nombreMissions = missions.length;

  const progressionGlobale =
    nombreMissions > 0
      ? (infos.nombreFaites / nombreMissions) * 100
      : 0;

  return (
    <Page>
      <Titre sous="Relève les défis, découvre les commerces locaux et fais grandir ta série.">
        Quêtes
      </Titre>

      {/* AVENTURE DE LA SEMAINE */}
      <section className="overflow-hidden rounded-[1.75rem] border-2 border-sun bg-white shadow-card">
        <div className="bg-sun-soft p-5">
          <div className="flex items-center gap-2">
            <Sparkles size={19} className="text-brand" />

            <span className="text-xs font-extrabold uppercase tracking-widest text-brand">
              Quête de la semaine
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-brand">
            {infos.aventure.titre}
          </h2>

          <p className="mt-3 text-sm font-semibold leading-relaxed text-brand-deep">
            {infos.aventure.introduction}
          </p>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Target size={21} className="text-brand" />

              <span className="font-extrabold text-brand">
                Ton aventure
              </span>
            </div>

            <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-extrabold text-brand">
              {infos.nombreFaites}/4 missions
            </span>
          </div>

          <div className="mt-3">
            <Barre pct={progressionGlobale} />
          </div>

          <p className="mt-3 text-xs font-semibold text-muted">
            Tu as toute la semaine pour accomplir tes quatre missions.
            Termine-les dans l'ordre pour avancer dans ton aventure.
          </p>
        </div>
      </section>

      {/* SÉRIE HEBDOMADAIRE */}
      <section className="mt-5 rounded-3xl bg-sun-soft p-4">
        <div className="flex items-center gap-3">
          <Flame size={35} className="text-brand" />

          <div className="flex-1">
            <p className="text-sm font-extrabold text-brand">
              Ta série hebdomadaire
            </p>

            <p className="font-display text-2xl font-extrabold text-brand">
              {infos.serie} {infos.serie > 1 ? "semaines" : "semaine"}
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm font-semibold text-brand-deep">
          Termine au moins une mission principale chaque semaine pour
          continuer ta série.
        </p>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white p-3">
          <Shield size={25} className="shrink-0 text-brand" />

          <div className="flex-1">
            <p className="font-extrabold text-brand">
              {infos.boucliers} bouclier
              {infos.boucliers > 1 ? "s" : ""}
            </p>

            <p className="text-xs font-semibold text-muted">
              Un bouclier peut protéger ta série si tu manques une
              semaine. Il se gagne aléatoirement dans un booster.
            </p>
          </div>
        </div>
      </section>

      {/* LES 4 MISSIONS */}
      <div className="mb-3 mt-7">
        <h2 className="font-display text-xl font-extrabold text-brand">
          Les missions de la semaine
        </h2>

        <p className="mt-1 text-sm font-semibold text-muted">
          Chaque mission terminée te rapporte un booster. Avance étape
          par étape !
        </p>
      </div>

      <div className="space-y-3">
        {missions.map((mission) => (
          <CarteMission
            key={mission.id}
            mission={mission}
            active={missionActive === mission.id}
            onClick={() =>
              setMissionActive(
                missionActive === mission.id ? null : mission.id,
              )
            }
          />
        ))}
      </div>

      {/* DÉTAIL DE LA MISSION SÉLECTIONNÉE */}
      {missionSelectionnee && missionSelectionnee.debloquee && (
        <DetailMission
          mission={missionSelectionnee}
          fermer={() => setMissionActive(null)}
        />
      )}

      {/* BOOSTERS */}
      {etat.boosters > 0 && (
        <section className="mt-6 rounded-3xl border border-sun bg-white p-4">
          <div className="flex items-center gap-3">
            <Gift size={28} className="text-brand" />

            <div className="flex-1">
              <p className="font-display font-extrabold text-brand">
                Tes boosters t'attendent !
              </p>

              <p className="text-sm font-semibold text-muted">
                Tu en possèdes {etat.boosters}. Ouvre-les pour découvrir
                tes surprises.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={ouvrirBoosters}
            className="mt-4 w-full rounded-full bg-brand py-3 font-extrabold text-white"
          >
            Ouvrir mes boosters
          </button>
        </section>
      )}

      <p className="mt-6 text-center text-xs font-semibold text-muted">
        Les missions non terminées expirent à la fin de la semaine.
        Tes XP et tes récompenses déjà obtenus restent acquis.
      </p>
    </Page>
  );
}
