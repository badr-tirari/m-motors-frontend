import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import "./NavBar.css";

export default function NavBar() {
  const { session } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">
          M-MOTORS
        </NavLink>
        <nav className="navbar__links" aria-label="Navigation principale">
          <NavLink to="/" className="navbar__link" end>
            Catalogue
          </NavLink>
          <NavLink to="/compte" className="navbar__link">
            {session ? session.user.full_name.split(" ")[0] : "Mon compte"}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
