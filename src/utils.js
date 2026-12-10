export function fmtEuro(n) {
  const entier = Number.isInteger(Math.round(n * 100) / 100) && Math.round(n * 100) % 100 === 0;
  return (
    n.toLocaleString("fr-FR", {
      minimumFractionDigits: entier ? 0 : 2,
      maximumFractionDigits: 2,
    }) + " €"
  );
}

// Affiche toujours 2 décimales : 8,40 €
export function fmtSolde(n) {
  return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
}

export function fmtDateHeure(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) +
    " · " +
    d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

export function itineraireUrl(c) {
  return `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}&travelmode=walking`;
}