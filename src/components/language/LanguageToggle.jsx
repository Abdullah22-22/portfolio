import { useLanguage } from "../../context/LanguageContext";

function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  // Label shows the language you switch to, not the one you're in.
  const next = lang === "en" ? "fi" : "en";

  return (
    <button
      type="button"
      className="language-btn"
      onClick={() => setLang(next)}
      title={t("action.lang")}
    >
      {next.toUpperCase()}
      <span className="sr-only"> — {t("action.lang")}</span>
    </button>
  );
}

export default LanguageToggle;
