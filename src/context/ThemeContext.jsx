import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "portfolio-theme";
export const ThemeContext = createContext();

function getInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "dark" || saved === "light") return saved === "dark";

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export const ThemeProvider = ({ children }) => {
  const [dark, setDark] = useState(getInitialTheme);

  // Toggling the class from an effect instead of the click handler keeps the
  // DOM in sync even when React re-mounts the tree (StrictMode does this).
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
  }, [dark]);

  const toggleTheme = () => setDark((value) => !value);

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
