"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// Ícono TikTok manual (mismo estilo que Lucide)
const TikTok = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
);

const Footer = () => {
    const { t } = useLanguage();
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        {
            name: "LinkedIn",
            icon: <Linkedin className="w-5 h-5" />,
            href: "https://www.linkedin.com/company/quantum-solutionshn/",
        },
        {
            name: "Instagram",
            icon: <Instagram className="w-5 h-5" />,
            href: "https://www.instagram.com/quantum_5olutions?igsh=aGhlN3U5bG9zam9l",
        },
        {
            name: "Facebook",
            icon: <Facebook className="w-5 h-5" />,
            href: "https://www.facebook.com/share/1DMknAvXoH/",
        },
        {
            name: "TikTok",
            icon: <TikTok className="w-5 h-5" />,
            href: "https://www.tiktok.com/@quantum_solutions?_r=1&_t=ZM-92rS9oOojl5",
        },
    ];

    return (
        // ESTILOS DEL CONTENEDOR PRINCIPAL:
        // Modo Claro: bg-gray-50 (Gris muy suave), borde gris, texto oscuro.
        // Modo Oscuro: bg-brand-violet (Violeta Marca), borde transparente, texto blanco.
        <footer className="
      bg-gray-50 border-t border-gray-200 text-gray-600
      dark:bg-brand-violet dark:border-white/10 dark:text-gray-300
      transition-colors duration-300
    ">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">

                    {/* 1. MARCA Y DESCRIPCIÓN */}
                    <div className="md:col-span-2 space-y-6">
                        <Link href="/" className="flex items-center gap-2 group">
                            {/* Contenedor del logo: En modo claro se oscurece un poco el fondo para que resalte */}
                            <div className="relative h-10 w-10 bg-gray-200 dark:bg-white/10 rounded-lg p-1 transition-colors">
                                <Image src="/Logo-Quantum.png" alt="Quantum Logo" fill className="object-contain" />
                            </div>
                            <span className="font-serif text-xl font-bold tracking-wide text-brand-violet dark:text-white">
                                Quantum Solutions
                            </span>
                        </Link>

                        <p className="font-sans max-w-sm leading-relaxed text-sm">
                            {t.footer.description}
                        </p>

                        {/* Redes Sociales */}
                        <div className="flex gap-4 pt-2">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                    p-2.5 rounded-full transition-all duration-300 hover:-translate-y-1
                    bg-white border border-gray-200 text-gray-500 hover:text-brand-cyan hover:border-brand-cyan
                    dark:bg-white/5 dark:border-white/10 dark:text-gray-300 dark:hover:text-white dark:hover:bg-brand-cyan
                  "
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* 2. NAVEGACIÓN */}
                    <div>
                        <h3 className="font-serif text-lg font-bold mb-6 text-brand-violet dark:text-brand-cyan">
                            {t.footer.navTitle}
                        </h3>
                        <ul className="space-y-3 font-sans text-sm font-medium">
                            <li><Link href="#inicio" className="hover:text-brand-cyan dark:hover:text-white transition-colors">{t.nav.home}</Link></li>
                            <li><Link href="#servicios" className="hover:text-brand-cyan dark:hover:text-white transition-colors">{t.nav.services}</Link></li>
                            <li><Link href="#nosotros" className="hover:text-brand-cyan dark:hover:text-white transition-colors">{t.nav.about}</Link></li>
                            <li><Link href="#contacto" className="hover:text-brand-cyan dark:hover:text-white transition-colors">{t.nav.contact || "Contacto"}</Link></li>
                        </ul>
                    </div>

                    {/* 3. CONTACTO */}
                    <div>
                        <h3 className="font-serif text-lg font-bold mb-6 text-brand-violet dark:text-brand-cyan">
                            {t.footer.contactTitle}
                        </h3>
                        <ul className="space-y-4 font-sans text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-brand-cyan shrink-0" />
                                {/* whitespace-pre-line permite que el \n del JSON funcione como salto de línea */}
                                <span className="whitespace-pre-line">
                                    {t.footer.location}
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-brand-cyan shrink-0" />
                                <a href="mailto:info@quantumhn.com" className="hover:text-brand-violet dark:hover:text-white transition-colors font-medium">
                                    quantumsolutions@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* COPYRIGHT */}
                <div className="mt-16 pt-8 border-t border-gray-200 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans">
                    <p>&copy; {currentYear} Quantum Solutions. {t.footer.rights}</p>
                    <div className="flex gap-6 font-medium">
                        <Link href="#" className="hover:text-brand-violet dark:hover:text-white transition-colors">{t.footer.privacy}</Link>
                        <Link href="#" className="hover:text-brand-violet dark:hover:text-white transition-colors">{t.footer.terms}</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;