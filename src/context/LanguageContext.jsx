import { createContext, useContext, useEffect, useState } from "react";
import translations from "../i18n/translations";

const STORAGE_KEY = "portfolio-lang";
const SUPPORTED = ["en", "fi"];

const LanguageContext = createContext();

function getInitialLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (SUPPORTED.includes(saved)) return saved;

  const browser = navigator.language?.slice(0, 2);
  return SUPPORTED.includes(browser) ? browser : "en";
}

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  // Falls back to English so a missing Finnish string shows real text
  // instead of a raw key like "about.title".
  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
