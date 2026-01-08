"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    // NOTA: He quitado la lógica del scroll momentáneamente.
    // Ahora el fondo será SIEMPRE visible para verificar que el cambio de color funciona.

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
                        {/* El texto cambia: Morado en claro, Blanco en oscuro */}
                        <span className="font-serif text-xl font-bold transition-colors text-brand-violet dark:text-white hidden sm:block">
                            Quantum Solutions
                        </span>
                    </Link>

                    {/* MENU ESCRITORIO */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-6 font-sans">
                            {[
                                { name: "Inicio", href: "#inicio" },
                                { name: "Servicios", href: "#servicios" },
                                { name: "Nosotros", href: "#nosotros" }
                            ].map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm font-bold transition-colors duration-300 
                    text-gray-600 hover:text-brand-cyan 
                    dark:text-gray-200 dark:hover:text-brand-cyan"
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <div className="ml-2 pl-4 border-l border-gray-300 dark:border-white/20">
                                <ThemeToggle />
                            </div>

                            <Link
                                href="#contacto"
                                className="ml-4 px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-md 
                  bg-brand-cyan text-white hover:bg-brand-cyan/90 
                  dark:text-brand-violet"
                            >
                                Cotizar Proyecto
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
                        <div className="px-4 pb-6 pt-2 space-y-2">
                            {/* Enlaces Móviles */}
                            {["Inicio", "Servicios", "Nosotros"].map((item) => (
                                <Link
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-3 rounded-md text-base font-bold 
                    text-gray-800 hover:bg-gray-100 
                    dark:text-white dark:hover:bg-white/10"
                                >
                                    {item}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;