"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { t } = useLanguage();

    const navLinks = [
        { name: t.nav.home, href: "#inicio" },
        { name: t.nav.services, href: "#servicios" },
        { name: t.nav.about, href: "#nosotros" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // --- LÓGICA DE ESTILOS ---

    // 1. EL CONTENEDOR (FONDO)
    // - Arriba (!isScrolled): Usamos un gradiente negro suave hacia transparente. 
    //   Esto oscurece SOLO la parte de arriba del video para que el texto blanco se lea perfecto.
    // - Abajo (isScrolled): Fondo sólido (Blanco en día / Violeta en noche).
    const navClasses = isScrolled
        ? "bg-white/90 border-b border-gray-200 dark:bg-brand-violet/90 dark:border-white/10 backdrop-blur-md shadow-md py-2"
        : "bg-gradient-to-b from-black/80 to-transparent border-transparent py-6";
    // ^^^ AQUÍ EL CAMBIO: 'from-black/80' crea el contraste necesario.

    // 2. EL TEXTO DE LOS ENLACES
    // - Arriba: SIEMPRE BLANCO con sombra (drop-shadow-md) para máxima legibilidad.
    // - Abajo: Gris oscuro (día) o Blanco (noche).
    const textClasses = isScrolled
        ? "text-gray-700 hover:text-brand-cyan dark:text-white dark:hover:text-brand-cyan"
        : "text-white hover:text-brand-cyan drop-shadow-md font-medium tracking-wide";

    // 3. EL TEXTO DEL LOGO
    const logoTextClasses = isScrolled
        ? "text-brand-violet dark:text-white"
        : "text-white drop-shadow-lg";

    // 4. EL BOTÓN HAMBURGUESA (MÓVIL)
    const mobileMenuButtonClasses = isScrolled
        ? "text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10"
        : "text-white hover:bg-white/20 drop-shadow-md";

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${navClasses}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* LOGO */}
                    <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
                        <div className="relative h-10 w-10 transition-transform duration-300 group-hover:scale-110">
                            <Image src="/Logo-Quantum.png" alt="Quantum Logo" fill className="object-contain" priority />
                        </div>
                        <span className={`font-serif text-xl font-bold transition-colors ${logoTextClasses} hidden sm:block`}>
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
                                    className={`text-sm font-bold transition-colors duration-300 ${textClasses}`}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <div className={`flex items-center gap-3 ml-4 pl-4 border-l transition-colors ${isScrolled ? "border-gray-300 dark:border-white/20" : "border-white/30"
                                }`}>
                                <LanguageToggle />
                                <ThemeToggle />
                            </div>

                            <Link
                                href="#contacto"
                                className={`ml-4 px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg 
                  ${isScrolled
                                        ? "bg-brand-cyan text-white hover:bg-brand-cyan/90"
                                        : "bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-md"
                                    } hover:scale-105`}
                            >
                                {t.nav.cta}
                            </Link>
                        </div>
                    </div>

                    {/* BOTÓN MOVIL */}
                    <div className="md:hidden flex items-center gap-4">
                        {/* Toggle de tema también se adapta */}
                        <div className={`${!isScrolled ? "text-white drop-shadow-md" : ""}`}>
                            <ThemeToggle />
                        </div>

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`p-2 rounded-md transition-colors ${mobileMenuButtonClasses}`}
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* MENU MOVIL (DESPLEGABLE) - Siempre fondo sólido para leerse bien */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-full left-0 w-full shadow-2xl border-t bg-white border-gray-200 dark:bg-brand-violet dark:border-white/10"
                    >
                        <div className="px-4 pb-6 pt-2 space-y-4">
                            {navLinks.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-2 rounded-md text-base font-bold text-gray-800 hover:bg-gray-100 dark:text-white dark:hover:bg-white/10"
                                >
                                    {item.name}
                                </Link>
                            ))}

                            <div className="px-3 border-t border-gray-100 dark:border-white/10 pt-4 mt-2">
                                <span className="text-sm text-gray-500 mb-2 block">Idioma:</span>
                                <LanguageToggle />
                            </div>

                            <Link
                                href="#contacto"
                                onClick={() => setIsOpen(false)}
                                className="block text-center w-full px-3 py-3 rounded-md text-base font-bold bg-brand-cyan text-white mt-4 shadow-md"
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