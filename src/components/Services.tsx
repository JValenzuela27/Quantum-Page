"use client";

import { Code, Smartphone, Users, ArrowUpRight } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext"; // <--- Importar

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", bounce: 0.4 }
    },
};

const Services = () => {
    const { t } = useLanguage(); // <--- Hook

    // Mapeamos iconos manualmente porque no vienen en el JSON de traducción
    const icons = [
        <Code key="web" className="w-10 h-10 text-brand-cyan" />,
        <Smartphone key="mobile" className="w-10 h-10 text-brand-purple" />,
        <Users key="staff" className="w-10 h-10 text-brand-blue dark:text-white" />
    ];

    return (
        <section id="servicios" className="py-24 relative overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-brand-violet dark:text-white transition-colors">
                        {t.services.title}
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto font-sans text-gray-600 dark:text-gray-300 transition-colors">
                        {t.services.subtitle}
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {/* Usamos t.services.cards para iterar */}
                    {t.services.cards.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -10 }}
                            className="group relative p-8 rounded-2xl transition-all duration-300 flex flex-col h-full
                bg-white border border-gray-200 shadow-xl
                dark:bg-white/5 dark:border-white/10 dark:shadow-none"
                        >
                            <div className="mb-6 p-4 rounded-xl w-fit transition-colors bg-brand-blue/10 dark:bg-brand-blue/30 group-hover:bg-brand-cyan/20">
                                {icons[index]}
                            </div>

                            <h3 className="font-serif text-2xl font-bold mb-3 transition-colors text-brand-violet dark:text-white group-hover:text-brand-cyan">
                                {service.title}
                            </h3>

                            <p className="font-sans mb-6 flex-grow leading-relaxed text-gray-600 dark:text-gray-400">
                                {service.desc}
                            </p>

                            <div className="flex items-center text-sm font-bold text-brand-cyan opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                {t.services.ctaCard} <ArrowUpRight className="ml-2 w-4 h-4" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;