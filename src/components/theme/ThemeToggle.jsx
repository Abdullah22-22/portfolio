import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";

function ThemeToggle() {
  const { dark, toggleTheme } = useContext(ThemeContext);
  const { t } = useLanguage();

  return (
    <button
      type="button"
      className="toggle-btn"
      onClick={toggleTheme}
      aria-pressed={dark}
    >
      {dark ? t("action.light") : t("action.dark")}
    </button>
  );
}

export default ThemeToggle;
