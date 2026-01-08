"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: "Inicio", href: "#inicio" },
        { name: "Servicios", href: "#servicios" },
        { name: "Nosotros", href: "#nosotros" },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 bg-brand-violet/60 backdrop-blur-lg border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0 flex items-center gap-2">
                        <div className="relative h-10 w-10">
                            {/* Asegúrate de que tu logo.png esté en la carpeta /public */}
                            <Image
                                src="/Logo-Quantum.png"
                                alt="Quantum Solutions Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                        <span className="font-serif text-xl font-bold text-white hidden sm:block">
                            Quantum Solutions
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8 font-sans">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-300 hover:text-brand-cyan transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            {/* Botón CTA en el menú */}
                            <Link
                                href="#contacto"
                                className="bg-brand-cyan text-brand-violet hover:bg-brand-cyan/90 transition-all duration-300 px-4 py-2 rounded-full text-sm font-bold"
                            >
                                Cotizar Proyecto
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-brand-blue/50 focus:outline-none transition duration-150 ease-in-out"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu (Framer Motion animation) */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden absolute w-full bg-brand-violet/95 backdrop-blur-xl border-b border-white/10"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 font-sans">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-gray-300 hover:bg-brand-blue/30 hover:text-brand-cyan block px-3 py-2 rounded-md text-base font-medium transition duration-150 ease-in-out"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href="#contacto"
                                onClick={() => setIsOpen(false)}
                                className="w-full mt-4 text-center bg-brand-cyan text-brand-violet hover:bg-brand-cyan/90 block px-3 py-3 rounded-full text-base font-bold transition duration-150 ease-in-out"
                            >
                                Cotizar Proyecto
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;