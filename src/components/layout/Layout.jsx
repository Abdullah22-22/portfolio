import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import RightSidebar from "./RightSidebar";
import { useLanguage } from "../../context/LanguageContext";
import { Icons } from "@/assets/icons";

function Layout({ children, hideSidebar = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { t } = useLanguage();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Escape closes the drawer, and the page behind it stops scrolling.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className={`app-layout ${hideSidebar ? "no-sidebar" : ""}`}>
      <a className="skip-link" href="#main">
        {t("nav.skip")}
      </a>

      {!hideSidebar && (
        <>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="main-sidebar"
          >
            <Icons.menu aria-hidden="true" />
            <span className="sr-only">{t("nav.open")}</span>
          </button>

          {menuOpen && (
            <div className="sidebar-scrim" onClick={closeMenu} aria-hidden="true" />
          )}

          <Sidebar isOpen={menuOpen} onClose={closeMenu} />
        </>
      )}

      <RightSidebar />

      <main id="main" className="main-content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
