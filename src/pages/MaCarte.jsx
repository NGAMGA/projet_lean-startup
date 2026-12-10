import { QRCodeSVG } from "qrcode.react";
import { useStore } from "../store.jsx";
import { VALEUR_BON_LIENS } from "../data/gamification.js";
import { Page } from "../components/ui.jsx";

export default function MaCarte() {
  const { etat, ouvrirSimulation } = useStore();
  const bons = Math.floor(etat.liens / VALEUR_BON_LIENS);

  return (
    <Page>
      <h1 className="font-display text-4xl font-extrabold">Mon QR Liamm</h1>
      <p className="mt-2 font-semibold text-muted">
        Montre-le en caisse. Le commerçant le scanne, tu n'as rien d'autre à faire.
      </p>

      <div className="anim-pop relative mx-auto mt-6 w-fit rounded-[2rem] bg-linear-to-br from-brand via-coral to-sun p-[3px] shadow-hero">
        <div className="rounded-[calc(2rem-3px)] bg-white p-6">
          <QRCodeSVG
            value={`LIAMM:${etat.membreId}`}
            size={230}
            level="M"
            fgColor="#3f26c4"
            bgColor="#ffffff"
            aria-label="Mon QR code de membre"
          />
        </div>
      </div>
      <p className="mt-4 text-center font-bold text-muted">
        {etat.nom} · membre depuis {etat.membreDepuis}
      </p>

      <p className="mt-5 rounded-3xl bg-white p-4 font-semibold leading-snug text-muted shadow-card">
        Tes {bons} {bons > 1 ? "bons sont rattachés" : "bon est rattaché"} à cette carte : le commerçant{" "}
        {bons > 1 ? "les déduit" : "le déduit"} au moment du scan.
      </p>

      <button
        onClick={() => ouvrirSimulation()}
        className="mt-5 w-full rounded-full bg-brand py-4 text-lg font-extrabold text-white shadow-[0_14px_24px_-10px_rgb(106_76_255/0.8)] transition active:scale-[0.98]"
      >
        Simuler le passage en caisse
      </button>
      <p className="mt-2 text-center text-xs font-bold text-muted">
        Mode démo : la partie commerçant n'est pas développée dans ce prototype.
      </p>
    </Page>
  );
}