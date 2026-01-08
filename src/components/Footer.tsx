"use client";

import { Linkedin, Github, Instagram } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-brand-violet py-8 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">

                {/* Texto de Copyright */}
                <div className="text-gray-400 text-sm text-center md:text-left font-sans">
                    © {new Date().getFullYear()} Quantum Solutions. Todos los derechos reservados.
                </div>

                {/* Redes Sociales */}
                <div className="flex gap-6 justify-center">
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-brand-cyan transition-colors duration-300"
                        aria-label="LinkedIn"
                    >
                        <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white transition-colors duration-300"
                        aria-label="GitHub"
                    >
                        <Github className="w-5 h-5" />
                    </a>
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-brand-purple transition-colors duration-300"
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