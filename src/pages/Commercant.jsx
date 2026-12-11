
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Store,
  Gift,
  Clock,
  Target,
  ExternalLink,
} from "lucide-react";
import { useStore } from "../store.jsx";
import { trouverCommerce } from "../data/commerces.js";
import { Page, Titre, Barre } from "../components/ui.jsx";

const SHOP_ID = "atelier-septentrion";

export default function Commercant() {
  const {
    etat,
    creerCampagne,
    validerAchatEnAttente,
    desactiverCampagne,
  } = useStore();

  const commerce = trouverCommerce(SHOP_ID);

  const [titre, setTitre] = useState("Le petit coup de cœur");
  const [description, setDescription] = useState(
    "Effectue deux achats chez Atelier Septentrion et gagne des XP bonus.",
  );
  const [objectif, setObjectif] = useState("2");
  const [recompenseXP, setRecompenseXP] = useState("50");
  const [message, setMessage] = useState("");

  const campagne = etat.campagneCommercant;

  const participation =
    etat.participationCampagne?.campagneId === campagne?.id
      ? etat.participationCampagne
      : null;

  const demandes = (etat.achatsEnAttente || []).filter(
    (a) => a.shopId === SHOP_ID,
  );

  const publier = (e) => {
    e.preventDefault();

    creerCampagne({
      titre: titre.trim(),
      description: description.trim(),
      objectif,
      recompenseXP,
    });

    setMessage("La quête a été publiée avec succès !");
  };

  const valider = (demande) => {
    const recap = validerAchatEnAttente(demande.id);

    if (!recap) return;

    setMessage(
      recap.bonusQuete > 0
        ? `Achat validé ! Le client reçoit ${recap.xp + recap.bonusQuete} XP au total.`
        : `Achat validé ! Le client reçoit ${recap.xp} XP.`,
    );
  };

  if (!commerce) {
    return <Page>Commerce introuvable.</Page>;
  }

  return (
    <Page>
      <Link
        to="/quetes"
        className="mb-4 inline-block font-bold text-brand"
      >
        ← Retour aux quêtes
      </Link>

      <Titre sous="Gérez vos quêtes et les achats de vos clients.">
        Espace commerçant
      </Titre>

      <section className="rounded-3xl border border-line bg-white p-4 shadow-card">
        <div className="flex items-center gap-3">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sun-soft">
            <Store size={28} />
          </span>

          <div className="min-w-0 flex-1">
            <h2 className="font-display text-xl font-extrabold">
              {commerce.nom}
            </h2>
            <p className="text-sm font-semibold text-muted">
              {commerce.adresse}
            </p>
          </div>
        </div>

        <a
          href="https://atelierseptentrion.com/"
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand"
        >
          Site officiel <ExternalLink size={14} />
        </a>

        <p className="mt-3 rounded-xl bg-sun-soft p-3 text-xs font-semibold">
          Démonstration Roka : cet espace ne constitue pas un compte officiel
          du commerçant. Aucune collaboration n'est présumée.
        </p>
      </section>

      <section className="mt-5 rounded-3xl border border-line bg-white p-4 shadow-card">
        <div className="mb-3 flex items-center gap-2">
          <Target size={22} />
          <h2 className="font-display text-xl font-extrabold">
            Créer une quête
          </h2>
        </div>

        <form onSubmit={publier} className="space-y-3">
          <div>
            <label className="text-sm font-extrabold">
              Nom de la quête
            </label>
            <input
              required
              maxLength={50}
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              className="mt-1 w-full rounded-xl border border-line px-3 py-3"
            />
          </div>

          <div>
            <label className="text-sm font-extrabold">
              Description
            </label>
            <textarea
              required
              maxLength={160}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="mt-1 w-full rounded-xl border border-line px-3 py-3"
            />
          </div>

          <div>
            <label className="text-sm font-extrabold">
              Nombre d'achats nécessaires
            </label>
            <select
              value={objectif}
              onChange={(e) => setObjectif(e.target.value)}
              className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3"
            >
              <option value="1">1 achat</option>
              <option value="2">2 achats</option>
              <option value="3">3 achats</option>
              <option value="4">4 achats</option>
              <option value="5">5 achats</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-extrabold">
              Récompense de la quête
            </label>
            <select
              value={recompenseXP}
              onChange={(e) => setRecompenseXP(e.target.value)}
              className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3"
            >
              <option value="25">25 XP</option>
              <option value="50">50 XP</option>
              <option value="75">75 XP</option>
              <option value="100">100 XP</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-brand py-3 font-extrabold text-white"
          >
            Publier la quête
          </button>
        </form>
      </section>

      {campagne && (
        <section className="mt-5 rounded-3xl border border-line bg-white p-4 shadow-card">
          <div className="flex items-center gap-2">
            <Gift size={22} />
            <h2 className="font-display text-xl font-extrabold">
              Quête publiée
            </h2>
          </div>

          <p className="mt-3 font-extrabold">{campagne.titre}</p>
          <p className="mt-1 text-sm font-semibold text-muted">
            {campagne.description}
          </p>

          <div className="mt-3 flex justify-between text-sm font-bold">
            <span>Objectif : {campagne.objectif} achats</span>
            <span>+{campagne.recompenseXP} XP</span>
          </div>

          {participation && (
            <div className="mt-4">
              <div className="mb-2 flex justify-between text-sm font-bold">
                <span>Progression du client</span>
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

              <p className="mt-2 text-sm font-semibold text-muted">
                {participation.terminee
                  ? "Objectif atteint : récompense attribuée."
                  : "Le client poursuit sa quête."}
              </p>
            </div>
          )}

          {campagne.active && (
            <button
              onClick={desactiverCampagne}
              className="mt-4 w-full rounded-full border border-line py-3 text-sm font-extrabold"
            >
              Désactiver cette quête
            </button>
          )}

          {!campagne.active && (
            <p className="mt-3 text-sm font-bold text-muted">
              Cette quête est désactivée.
            </p>
          )}
        </section>
      )}

      <section className="mt-5 rounded-3xl border border-line bg-white p-4 shadow-card">
        <div className="mb-3 flex items-center gap-2">
          <Clock size={22} />
          <h2 className="font-display text-xl font-extrabold">
            Achats à valider
          </h2>
          <span className="ml-auto rounded-full bg-sun-soft px-3 py-1 text-sm font-extrabold">
            {demandes.length}
          </span>
        </div>

        {demandes.length === 0 ? (
          <p className="text-sm font-semibold text-muted">
            Aucun achat en attente pour le moment.
          </p>
        ) : (
          <div className="space-y-3">
            {demandes.map((demande) => (
              <div
                key={demande.id}
                className="rounded-2xl border border-line p-3"
              >
                <div className="flex justify-between gap-2">
                  <div>
                    <p className="font-extrabold">{demande.client}</p>
                    <p className="text-sm font-semibold text-muted">
                      {new Date(demande.date).toLocaleString("fr-FR")}
                    </p>
                  </div>

                  <p className="font-display text-xl font-extrabold">
                    {demande.montant.toFixed(2)} €
                  </p>
                </div>

                <button
                  onClick={() => valider(demande)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3 font-extrabold text-white"
                >
                  <CheckCircle2 size={18} />
                  Valider cet achat
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {message && (
        <p className="mt-4 rounded-2xl bg-sun-soft p-3 text-sm font-bold">
          {message}
        </p>
      )}
    </Page>
  );
}
