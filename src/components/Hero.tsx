"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 100, damping: 10 },
    },
};

const Hero = () => {
    return (
        <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">

            {/* 1. FONDO DINÁMICO */}
            {/* En modo claro: Se ve el fondo del body (blanco/gris). 
          En modo oscuro: Se activa este degradado violeta. */}
            <div className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500 bg-brand-violet bg-[radial-gradient(ellipse_at_top_center,_var(--tw-gradient-stops))] from-brand-blue/50 via-brand-violet to-brand-violet"></div>

            {/* Elementos decorativos (Bolas de luz) */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                // En light mode son muy sutiles (opacity-10), en dark mode brillan más
                className="absolute top-1/4 -left-1/4 w-96 h-96 bg-brand-purple/20 dark:bg-brand-purple/40 rounded-full filter blur-[128px] pointer-events-none"
            />

            <motion.div
                animate={{ scale: [1, 1.1, 1], x: [0, 50, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-brand-cyan/20 dark:bg-brand-cyan/20 rounded-full filter blur-[128px] opacity-20 pointer-events-none"
            />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            >
                {/* 2. TÍTULO ADAPTABLE */}
                <motion.h1 variants={itemVariants} className="font-serif text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-brand-violet dark:text-white transition-colors duration-300">
                    Ingeniería de Software desde <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple">Honduras</span> para el Mundo.
                </motion.h1>

                {/* 3. PÁRRAFO ADAPTABLE */}
                <motion.p variants={itemVariants} className="mt-6 text-lg sm:text-xl md:text-2xl font-sans max-w-3xl mx-auto leading-relaxed text-gray-600 dark:text-gray-300 transition-colors duration-300">
                    En <span className="text-brand-cyan font-semibold">Quantum Solutions</span> desarrollamos soluciones digitales de alto impacto con estándares globales y alineación de zona horaria (CST).
                </motion.p>

                <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 font-sans">

                    {/* Botón Principal (Cyan) - Se ve bien en ambos modos */}
                    <Link
                        href="#servicios"
                        className="group bg-brand-cyan text-white dark:text-brand-violet hover:bg-brand-cyan/90 transition-all duration-300 rounded-full px-8 py-4 text-lg font-bold flex items-center gap-2 shadow-lg shadow-brand-cyan/20"
                    >
                        Ver Soluciones
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    {/* Botón Secundario (Borde) - Cambia el color del borde y texto */}
                    <Link
                        href="#contacto"
                        className="group border-2 border-brand-violet/20 dark:border-white/20 text-brand-violet dark:text-white hover:bg-brand-violet/5 dark:hover:bg-white/10 transition-all duration-300 rounded-full px-8 py-4 text-lg font-semibold"
                    >
                        Hablemos
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;