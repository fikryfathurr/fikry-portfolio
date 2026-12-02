import { createContext, useContext, useMemo, useState } from "react";
import contentId from "../data/content.id.js";
import contentEn from "../data/content.en.js";

const LanguageContext = createContext(null);
const dictionaries = { id: contentId, en: contentEn };

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "id" || saved === "en") return saved;
  } catch {
    // Storage can be unavailable in private browsing contexts.
  }
  return navigator.language?.toLowerCase().startsWith("id") ? "id" : "en";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);
  const value = useMemo(() => ({
    language,
    content: dictionaries[language],
    setLanguage(next) {
      setLanguage(next);
      try {
        localStorage.setItem("lang", next);
      } catch {
        // The current selection still applies for this page session.
      }
    },
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used within LanguageProvider");
  return value;
}
