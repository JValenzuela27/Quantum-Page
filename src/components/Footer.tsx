"use client";

import { Linkedin, Github, Instagram } from "lucide-react";

const Footer = () => {
    return (
        <footer className="py-8 transition-colors duration-300 border-t border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">

                {/* Texto de Copyright */}
                <div className="text-sm text-center md:text-left font-sans text-gray-600 dark:text-gray-400 transition-colors">
                    © {new Date().getFullYear()} Quantum Solutions. Todos los derechos reservados.
                </div>

                {/* Redes Sociales */}
                <div className="flex gap-6 justify-center">
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-300 text-gray-500 hover:text-brand-cyan dark:text-gray-400 dark:hover:text-brand-cyan"
                        aria-label="LinkedIn"
                    >
                        <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-300 text-gray-500 hover:text-brand-violet dark:text-gray-400 dark:hover:text-white"
                        aria-label="GitHub"
                    >
                        <Github className="w-5 h-5" />
                    </a>
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-300 text-gray-500 hover:text-brand-purple dark:text-gray-400 dark:hover:text-brand-purple"
                        aria-label="Instagram"
                    >
                        <Instagram className="w-5 h-5" />
                    </a>
                </div>

            </div>
        </footer>
    );
};

export default Footer;