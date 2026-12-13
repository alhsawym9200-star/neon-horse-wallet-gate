import { Link, useLocation } from "@tanstack/react-router";
import { SamuraiHorseIcon } from "./SamuraiHorseIcon";

/**
 * NEIGH command bar — the only navigation in the v3 app. One bottom bar:
 * Luck, Missions, a big central red MINING button, Store, Vault. The old
 * top bar + 6-icon dock are gone; Collection and Invite live inside
 * Home / Profile, not in the nav.
 */
export function CommandBar() {
  const { pathname } = useLocation();
  return (
    <nav aria-label="NEIGH navigation" className="flint-command-wrap">
      <div className="flint-command">
        <Link to="/games" data-active={pathname === "/games"} className="flint-command-item">
          <SamuraiHorseIcon variant="luck" />
          <span>Luck</span>
        </Link>
        <Link to="/tasks" data-active={pathname === "/tasks"} className="flint-command-item">
          <SamuraiHorseIcon variant="missions" />
          <span>Missions</span>
        </Link>
        <Link to="/" aria-label="Mine" className="flint-command-mine" data-active={pathname === "/"}>
          <span className="flint-command-mine-disc">
            <SamuraiHorseIcon variant="mine" />
          </span>
          <span>Mine</span>
        </Link>
        <Link to="/shop" data-active={pathname === "/shop"} className="flint-command-item">
          <SamuraiHorseIcon variant="store" />
          <span>Store</span>
        </Link>
        <Link to="/wallet" data-active={pathname === "/wallet"} className="flint-command-item">
          <SamuraiHorseIcon variant="vault" />
          <span>Vault</span>
        </Link>
      </div>
    </nav>
  );
}
