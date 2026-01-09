"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle"; // <--- NUEVO
import { useLanguage } from "@/context/LanguageContext"; // <--- NUEVO

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { t } = useLanguage(); // <--- Usamos las traducciones

    const navLinks = [
        { name: t.nav.home, href: "#inicio" },
        { name: t.nav.services, href: "#servicios" },
        { name: t.nav.about, href: "#nosotros" },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 border-b transition-colors duration-300 
      bg-white border-gray-200 
      dark:bg-brand-violet dark:border-white/10"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* LOGO */}
                    <Link href="/" className="flex-shrink-0 flex items-center gap-2">
                        <div className="relative h-10 w-10">
                            <Image src="/Logo-Quantum.png" alt="Quantum Logo" fill className="object-contain" priority />
                        </div>
                        <span className="font-serif text-xl font-bold transition-colors text-brand-violet dark:text-white hidden sm:block">
                            Quantum Solutions
                        </span>
                    </Link>

                    {/* MENU ESCRITORIO */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-4 font-sans">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm font-bold transition-colors duration-300 
                    text-gray-600 hover:text-brand-cyan 
                    dark:text-gray-200 dark:hover:text-brand-cyan"
                                >
                                    {link.name}
                                </Link>
                            ))}

                            {/* Controles: Idioma y Tema */}
                            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-300 dark:border-white/20">
                                <LanguageToggle />
                                <ThemeToggle />
                            </div>

                            <Link
                                href="#contacto"
                                className="ml-4 px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-md 
                  bg-brand-cyan text-white hover:bg-brand-cyan/90 
                  dark:text-brand-violet"
                            >
                                {t.nav.cta}
                            </Link>
                        </div>
                    </div>

                    {/* BOTÓN MOVIL */}
                    <div className="md:hidden flex items-center gap-4">
                        <ThemeToggle />
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-md transition-colors 
                text-brand-violet hover:bg-gray-100 
                dark:text-white dark:hover:bg-white/10"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* MENU MOVIL */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute w-full shadow-xl border-b 
              bg-white border-gray-200 
              dark:bg-brand-violet dark:border-white/10"
                    >
                        <div className="px-4 pb-6 pt-2 space-y-4">
                            {navLinks.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-2 rounded-md text-base font-bold 
                    text-gray-800 hover:bg-gray-100 
                    dark:text-white dark:hover:bg-white/10"
                                >
                                    {item.name}
                                </Link>
                            ))}

                            {/* Toggle de Idioma en Móvil */}
                            <div className="px-3">
                                <span className="text-sm text-gray-500 mb-2 block">Idioma / Language:</span>
                                <LanguageToggle />
                            </div>

                            <Link
                                href="#contacto"
                                onClick={() => setIsOpen(false)}
                                className="block text-center w-full px-3 py-3 rounded-md text-base font-bold bg-brand-cyan text-white"
                            >
                                {t.nav.cta}
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;