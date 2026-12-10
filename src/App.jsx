import { useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import TopBar from "./components/TopBar.jsx";
import BottomNav from "./components/BottomNav.jsx";
import SimulateSheet from "./components/SimulateSheet.jsx";
import BoosterModal from "./components/BoosterModal.jsx";
import Explorer from "./pages/Explorer.jsx";
import Carte from "./pages/Carte.jsx";
import MaCarte from "./pages/MaCarte.jsx";
import Boutiques from "./pages/Boutiques.jsx";
import Compte from "./pages/Compte.jsx";
import Fiche from "./pages/Fiche.jsx";
import Recompenses from "./pages/Recompenses.jsx";
import Parcours from "./pages/Parcours.jsx";
import Historique from "./pages/Historique.jsx";

function PanneauCote() {
  return (
    <aside className="hidden max-w-sm lg:block">
      <p className="font-display text-6xl font-extrabold tracking-tight text-brand-dark">Roka</p>
      <p className="mt-3 font-display text-3xl font-extrabold leading-tight text-ink">
        Consommer local, ça rapporte.
      </p>
      <ul className="mt-6 space-y-3 text-lg font-semibold text-muted">
        <li>🗺️ Une carte interactive pour repérer les commerçants locaux</li>
        <li>📲 Un QR code unique à présenter en caisse à chaque achat</li>
        <li>💶 En un scan : du cashback en euros et des points de fidélité</li>
        <li>🎮 À chaque niveau, une récompense surprise</li>
      </ul>
      <p className="mt-8 rounded-2xl bg-white/70 p-4 text-sm font-bold text-muted">
        Prototype (MVP) : commerces réels de Rennes, cashback simulé. Aucun partenariat ni paiement réel.
      </p>
    </aside>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const zone = useRef(null);

  // Revient en haut de page à chaque changement d'écran
  useEffect(() => {
    zone.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="page-bg min-h-dvh lg:flex lg:items-center lg:justify-center lg:gap-20 lg:p-8">
      <PanneauCote />
      <div className="relative mx-auto flex h-dvh w-full max-w-[480px] flex-col overflow-hidden bg-brand-pale lg:mx-0 lg:h-[min(900px,calc(100dvh-4rem))] lg:rounded-[2.75rem] lg:border-[10px] lg:border-ink lg:shadow-phone">
        <TopBar />
        <main ref={zone} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <Routes>
            <Route path="/" element={<Explorer />} />
            <Route path="/carte" element={<Carte />} />
            <Route path="/ma-carte" element={<MaCarte />} />
            <Route path="/boutiques" element={<Boutiques />} />
            <Route path="/compte" element={<Compte />} />
            <Route path="/boutique/:id" element={<Fiche />} />
            <Route path="/recompenses" element={<Recompenses />} />
            <Route path="/parcours" element={<Parcours />} />
            <Route path="/historique" element={<Historique />} />
            <Route path="*" element={<Explorer />} />
          </Routes>
        </main>
        <BottomNav />
        <SimulateSheet />
        <BoosterModal />
      </div>
    </div>
  );
}