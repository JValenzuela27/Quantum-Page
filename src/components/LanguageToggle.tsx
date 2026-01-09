"use client";

import { useLanguage } from "@/context/LanguageContext";

export function LanguageToggle() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="flex items-center gap-2 border border-gray-300 dark:border-white/20 rounded-full p-1 bg-white/50 dark:bg-black/20 backdrop-blur-sm">
            <button
                onClick={() => setLanguage("es")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${language === "es"
                        ? "bg-brand-cyan text-brand-violet shadow-sm"
                        : "text-gray-500 dark:text-gray-400 hover:text-brand-cyan"
                    }`}
            >
                ES
            </button>
            <button
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${language === "en"
                        ? "bg-brand-cyan text-brand-violet shadow-sm"
                        : "text-gray-500 dark:text-gray-400 hover:text-brand-cyan"
                    }`}
            >
                EN
            </button>
        </div>
    );
}