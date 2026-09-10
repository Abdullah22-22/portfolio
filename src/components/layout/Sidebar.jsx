import { NavLink } from "react-router-dom";
import ThemeToggle from "../theme/ThemeToggle";
import LanguageToggle from "../language/LanguageToggle";
import { useLanguage } from "../../context/LanguageContext";
import navLinks from "./navLinks";
import profile from "../../data/profile";
import myPic from "../../assets/image/image0.jpeg";
import { Icons } from "@/assets/icons";

function Sidebar({ isOpen, onClose }) {
  const { t } = useLanguage();

  return (
    <aside
      id="main-sidebar"
      className={`sidebar ${isOpen ? "is-open" : ""}`}
      aria-label={t("nav.label")}
    >
      <button type="button" className="sidebar-close" onClick={onClose}>
        <Icons.close aria-hidden="true" />
        <span className="sr-only">{t("nav.close")}</span>
      </button>

      <div>
        <div className="profile-box">
          <div className="profile-image">
            <img src={myPic} alt={profile.name} />
          </div>

          <h2 className="profile-name">{profile.name}</h2>

          <p className="profile-role">{t("sidebar.role")}</p>

          <div className="profile-line"></div>
        </div>

        <nav className="nav-menu">
          {navLinks.map(({ to, key, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose}>
              {t(key)}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="social-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Icons.linkedin aria-hidden="true" />
          </a>

          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Icons.github aria-hidden="true" />
          </a>

          <a href={`mailto:${profile.email}`} aria-label={profile.email}>
            <Icons.mail aria-hidden="true" />
          </a>
        </div>

        <div className="sidebar-actions">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
