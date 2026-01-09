"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Clock, Globe, Zap, CheckCircle2 } from "lucide-react";

const About = () => {
    const { t } = useLanguage();

    const features = [
        { icon: <Clock className="w-6 h-6" />, text: t.about.features.timezone },
        { icon: <Globe className="w-6 h-6" />, text: t.about.features.bilingual },
        { icon: <Zap className="w-6 h-6" />, text: t.about.features.agile },
    ];

    return (
        // 1. CAMBIO DE COLOR DE FONDO:
        // Usamos 'dark:bg-gray-900' en lugar de 'dark:bg-black' para un tono más suave y profesional.
        <section id="nosotros" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* --- COLUMNA IZQUIERDA: TEXTO --- */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block px-4 py-2 rounded-full mb-6 bg-brand-violet/10 dark:bg-white/10">
                            <span className="text-sm font-bold uppercase tracking-wider text-brand-violet dark:text-brand-cyan">
                                {t.about.badge}
                            </span>
                        </div>

                        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-brand-violet dark:text-white leading-tight">
                            {t.about.title}
                        </h2>

                        <p className="text-lg mb-10 leading-relaxed font-sans text-gray-600 dark:text-gray-300">
                            {t.about.subtitle}
                        </p>

                        {/* 2. CORRECCIÓN DE ALINEACIÓN DE ÍCONOS Y TEXTO */}
                        <div className="space-y-6">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2, duration: 0.5 }}
                                    // 'flex' pone los elementos uno al lado del otro.
                                    // 'items-center' los centra verticalmente.
                                    // 'gap-4' añade espacio entre el icono y el texto.
                                    className="flex items-center gap-4 group"
                                >
                                    {/* Icono en su caja */}
                                    <div className="p-3 rounded-lg shrink-0 transition-colors bg-brand-cyan/10 text-brand-cyan dark:bg-brand-cyan/20">
                                        {feature.icon}
                                    </div>
                                    {/* Texto a la derecha, centrado por el padre flex */}
                                    <p className="text-lg font-medium text-gray-700 dark:text-gray-200 group-hover:text-brand-violet dark:group-hover:text-brand-cyan transition-colors mb-0">
                                        {feature.text}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* --- COLUMNA DERECHA: TARJETA HUB (Sin cambios, ya estaba bien) --- */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="relative h-full min-h-[550px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-violet to-brand-purple z-0" />
                        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent z-0" />

                        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-12 text-white">
                            <div className="mb-8 p-6 rounded-full bg-white/10 backdrop-blur-md shadow-inner border border-white/20">
                                <Globe className="w-20 h-20 text-brand-cyan animate-pulse-slow" />
                            </div>
                            <h3 className="font-serif text-4xl font-bold mb-4">
                                {t.about.hubTitle} <span className="text-brand-cyan">.</span>
                            </h3>
                            <p className="text-xl text-white/90 font-medium tracking-wide">
                                {t.about.hubSubtitle}
                            </p>
                        </div>

                        <div className="absolute bottom-10 left-8 z-20">
                            <div className="flex items-center gap-3 bg-white text-brand-violet px-6 py-3.5 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-transform hover:scale-105 cursor-default">
                                <CheckCircle2 className="w-6 h-6 text-brand-cyan fill-brand-cyan/10" />
                                <div className="text-left flex flex-col">
                                    <span className="text-sm font-extrabold uppercase tracking-wider leading-none mb-0.5">
                                        {t.about.availableStatus}
                                    </span>
                                    <span className="text-[10px] font-bold text-gray-500 font-sans">
                                        {t.about.timezoneCaption}
                                    </span>
                                </div>
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;