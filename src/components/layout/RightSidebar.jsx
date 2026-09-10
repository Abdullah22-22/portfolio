import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import navLinks from "./navLinks";

function RightSidebar() {
  const { t } = useLanguage();

  return (
    <nav className="right-sidebar" aria-label={t("nav.shortcuts")}>
      <span className="right-sidebar-line" aria-hidden="true"></span>

      {navLinks.map(({ to, key, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end} className="right-icon" title={t(key)}>
          <Icon aria-hidden="true" />
          <span className="sr-only">{t(key)}</span>
        </NavLink>
      ))}

      <span className="right-sidebar-line" aria-hidden="true"></span>
    </nav>
  );
}

export default RightSidebar;
