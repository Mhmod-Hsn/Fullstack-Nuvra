"use client";

import { LANGS } from "@/const";
import { Locale, Translations } from "@/types/i18n";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";


interface LanguageContextType {
	language: Locale;
	setLanguage: (lang: Locale) => void;
	translations: Translations;
	isLoading: boolean;
}

// Create context with default values
const LanguageContext = createContext<LanguageContextType | null>(null);

// Provider component
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Locale>("en");
  const [translations, setTranslations] = useState<Translations>({});
  const [isLoading, setIsLoading] = useState(true);

  // useEffect #1 - Load saved language from localStorage on initial mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLanguage = localStorage.getItem(
				"preferred_language"
			) as Locale;
      if (savedLanguage && (LANGS.includes(savedLanguage))) {
        setLanguageState(savedLanguage);
      }
    }
  }, []);

  // useEffect #2 - Fetch translations whenever language changes
  useEffect(() => {
    const fetchTranslations = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/locales/${language}/translations.json`);
        if (!response.ok) {
          throw new Error(`Failed to fetch translations for ${language}`);
        }
        const data = await response.json();
        setTranslations(data);
      } catch (error) {
        console.error("Error loading translations:", error);
        // Fallback to empty object or default translations
        setTranslations({});
      } finally {
        setIsLoading(false);
      }
    };

    fetchTranslations();
  }, [language]);

  // useEffect #3 - Save language to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("preferred_language", language);
    }
  }, [language]);

  const setLanguage = (lang: Locale) => {
    setLanguageState(lang);
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    translations,
    isLoading,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// Custom hook for consuming the context
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
