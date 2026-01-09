"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { content } from "@/i18n/content";

type Language = "es" | "en";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: typeof content.es;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    // Iniciamos en 'es' temporalmente para evitar errores de hidratación
    const [language, setLanguage] = useState<Language>("es");

    useEffect(() => {
        // 1. Revisar si el usuario ya eligió un idioma antes (Memoria)
        const savedLang = localStorage.getItem("language") as Language;

        if (savedLang) {
            setLanguage(savedLang);
            return;
        }

        // 2. Si es la PRIMERA VEZ, detectamos el idioma del navegador/sistema
        const userSystemLang = navigator.language || navigator.languages[0];

        // Si el sistema empieza con 'en' (ej: en-US, en-GB), lo ponemos en Inglés
        if (userSystemLang.startsWith("en")) {
            setLanguage("en");
        }
        // Si no es inglés, lo dejamos en Español por defecto (ya está en 'es')

    }, []);

    const changeLanguage = (lang: Language) => {
        setLanguage(lang);
        localStorage.setItem("language", lang);
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t: content[language] }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage debe ser usado dentro de un LanguageProvider");
    }
    return context;
}