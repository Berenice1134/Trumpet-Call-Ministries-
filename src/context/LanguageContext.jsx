import { useEffect, useMemo, useState } from "react";
import { translations } from "../data/translations";
import { LanguageContext } from "./languageContext.js";

/**
 * Resuelve una clave anidada separada por puntos (ej. `"home.heroTitle"`)
 * dentro del objeto de traducciones.
 *
 * @param {Record<string, unknown>} source - Diccionario del idioma activo.
 * @param {string} key - Ruta de la clave separada por puntos.
 * @returns {unknown} Valor encontrado o `undefined`.
 */
function getNestedValue(source, key) {
  return key.split(".").reduce((current, part) => current?.[part], source);
}

const LANGUAGE_STORAGE_KEY = "tcm_language";

/**
 * Obtiene el idioma inicial desde `localStorage` si es válido (`"es"` o `"en"`).
 *
 * @returns {"es"|"en"}
 */
function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "es" || saved === "en") return saved;
  } catch {
    // Ignorar errores de acceso a localStorage en modo privado
  }
  return "es";
}

/**
 * Proveedor global de idioma (`"es"` | `"en"`).
 * Persiste la selección en `localStorage`, sincroniza `document.documentElement.lang`
 * y expone `{ language, setLanguage, t, dictionary }`.
 *
 * @param {{ children: import("react").ReactNode }} props
 */
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignorar errores de escritura en localStorage
    }
  }, [language]);

  const value = useMemo(() => {
    const t = (key) => getNestedValue(translations[language], key) ?? key;

    return {
      language,
      setLanguage,
      t,
      dictionary: translations[language],
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
