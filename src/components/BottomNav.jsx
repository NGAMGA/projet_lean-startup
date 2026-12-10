import { NavLink } from "react-router-dom";
import { Compass, Map, QrCode, Search, User } from "lucide-react";

const items = [
  { to: "/", label: "Explorer", Icon: Compass, end: true },
  { to: "/carte", label: "Carte", Icon: Map },
  { to: "/ma-carte", label: "Ma carte", Icon: QrCode, centre: true },
  { to: "/boutiques", label: "Boutiques", Icon: Search },
  { to: "/compte", label: "Compte", Icon: User },
];

export default function BottomNav() {
  return (
    <nav className="relative z-30 shrink-0 border-t border-line bg-white pb-[env(safe-area-inset-bottom)]">
      <ul className="grid grid-cols-5 items-end">
        {items.map(({ to, label, Icon, end, centre }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 pb-2 text-xs font-bold transition-colors ${
                  centre ? "-mt-7" : "pt-2.5"
                } ${isActive ? "text-brand" : "text-muted"}`
              }
            >
              {centre ? (
                <span className="grid h-16 w-16 place-items-center rounded-full bg-brand text-white shadow-[0_12px_24px_-8px_rgb(106_76_255/0.8)] ring-[5px] ring-white">
                  <Icon size={30} strokeWidth={2.2} />
                </span>
              ) : (
                <Icon size={26} strokeWidth={2} />
              )}
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}