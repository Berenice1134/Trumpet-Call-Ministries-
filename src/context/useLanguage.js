import { useContext } from "react";
import { LanguageContext } from "./languageContext.js";

/**
 * Hook para consumir el contexto de idioma (`language`, `setLanguage`, `t`, `dictionary`).
 * Debe invocarse dentro de un `<LanguageProvider>`.
 */
export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
