import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import { LocateFixed, Search } from "lucide-react";
import { useStore } from "../store.jsx";
import { comboDuJour, reductionCombo } from "../data/gamification.js";
import {
  USER_POS,
  commerces,
  distanceDepuisMoi,
  formatDistance,
  minutesMarche,
  statutOuverture,
} from "../data/commerces.js";
import { Pastille } from "../components/ui.jsx";
import { itineraireUrl } from "../utils.js";

const iconeMoi = L.divIcon({ className: "pin-wrap", html: '<div class="me-dot"></div>', iconSize: [0, 0] });

function echapper(txt) {
  return txt.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
}

function iconePin(c, visitee, selectionnee) {
  const classes = ["pin", visitee ? "pin-visited" : "", selectionnee ? "pin-selected" : ""].join(" ");
  const initiale = c.nom.replace(/^(La|Le|Les|L')\s*/i, "").charAt(0).toUpperCase();
  return L.divIcon({
    className: "pin-wrap",
    html: `<div class="${classes}"><span class="pin-dot">${echapper(initiale)}</span>${selectionnee ? `<span class="pin-label">${echapper(c.nom)}</span>` : ""}</div>`,
    iconSize: [0, 0],
  });
}

function Pilote({ cible, signal }) {
  const map = useMap();
  useEffect(() => {
    if (cible) map.panTo([cible.lat, cible.lng], { animate: true });
  }, [cible, map]);
  useEffect(() => {
    if (signal > 0) map.setView([USER_POS.lat, USER_POS.lng], 16, { animate: true });
  }, [signal, map]);
  return null;
}

const FILTRES = [
  { id: "toutes", label: "Toutes" },
  { id: "jamais", label: "Jamais visitées" },
  { id: "ouvertes", label: "Ouvertes" },
];

export default function Carte() {
  const { etat } = useStore();
  const [filtre, setFiltre] = useState("toutes");
  const [recherche, setRecherche] = useState("");
  const [selectionId, setSelectionId] = useState(null);
  const [signal, setSignal] = useState(0);

  const visitee = (c) => etat.visites[c.id] > 0;
  const liste = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    return commerces.filter((c) => {
      if (q && !`${c.nom} ${c.categorie}`.toLowerCase().includes(q)) return false;
      if (filtre === "jamais") return !(etat.visites[c.id] > 0);
      if (filtre === "ouvertes") return statutOuverture(c).ouvert;
      return true;
    });
  }, [filtre, recherche, etat.visites]);

  // Sélection par défaut : la boutique à découvrir la plus proche
  const defaut = useMemo(
    () => [...liste].sort((a, b) => Number(visitee(a)) - Number(visitee(b)) || distanceDepuisMoi(a) - distanceDepuisMoi(b))[0],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [liste],
  );
  const selection = liste.find((c) => c.id === selectionId) || defaut;
  const combo = comboDuJour(etat).length;
  const statut = selection ? statutOuverture(selection) : null;
  const dist = selection ? distanceDepuisMoi(selection) : 0;

  return (
    <div className="relative h-full">
      <div className="absolute inset-0 isolate">
        <MapContainer
          center={[USER_POS.lat, USER_POS.lng]}
          zoom={16}
          zoomControl={false}
          attributionControl={false}
          minZoom={12}
          maxZoom={18}
        >
          <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" subdomains="abcd" maxZoom={19} />
          <Marker position={[USER_POS.lat, USER_POS.lng]} icon={iconeMoi} interactive={false} />
          {liste.map((c) => (
            <Marker
              key={c.id}
              position={[c.lat, c.lng]}
              icon={iconePin(c, visitee(c), selection?.id === c.id)}
              eventHandlers={{ click: () => setSelectionId(c.id) }}
            />
          ))}
          <Pilote cible={selection} signal={signal} />
        </MapContainer>
      </div>

      <div className="absolute inset-x-0 top-0 z-10 space-y-2.5 p-3">
        <label className="flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow-card">
          <Search size={20} className="text-muted" />
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher sur la carte"
            className="w-full bg-transparent font-semibold outline-none placeholder:text-muted/80"
          />
        </label>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {FILTRES.map((f) => (
            <button
              key={f.id}
              onClick={() => setFiltre(f.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-extrabold shadow-card ${
                filtre === f.id ? "bg-brand text-white" : "bg-white text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        {combo > 0 && (
          <span className="inline-block rounded-full bg-brand px-4 py-2 text-sm font-extrabold text-white shadow-card">
            Combo x{combo} · −{reductionCombo(combo)} % à la prochaine
          </span>
        )}
      </div>

      <div className="absolute inset-x-3 bottom-5 z-10 flex flex-col items-end gap-3">
        <button
          onClick={() => setSignal((s) => s + 1)}
          aria-label="Revenir à ma position"
          className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-card"
        >
          <LocateFixed size={22} />
        </button>
        {selection ? (
          <div className="anim-rise w-full rounded-[1.75rem] bg-white p-5 shadow-hero" key={selection.id}>
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-2xl font-extrabold leading-tight">{selection.nom}</h2>
              <Pastille visitee={visitee(selection)} />
            </div>
            <p className="mt-1 font-semibold text-muted">
              {selection.categorie} · {formatDistance(dist)} ·{" "}
              <span className={statut.ouvert ? "text-mint" : ""}>{statut.label.split(" · ")[0]}</span>
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={itineraireUrl(selection)}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-line py-3 text-center font-extrabold"
              >
                Itinéraire · {minutesMarche(dist)} min
              </a>
              <Link
                to={`/boutique/${selection.id}`}
                className="rounded-full bg-brand py-3 text-center font-extrabold text-white"
              >
                Voir la fiche
              </Link>
            </div>
          </div>
        ) : (
          <p className="w-full rounded-3xl bg-white p-5 text-center font-bold text-muted shadow-card">
            Aucune boutique ne correspond.
          </p>
        )}
      </div>
      <p className="pointer-events-none absolute bottom-1 left-3 z-10 text-[9px] font-semibold text-muted">
        © OpenStreetMap · © CARTO
      </p>
    </div>
  );
}