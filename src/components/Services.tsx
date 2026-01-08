"use client";

import { Code, Smartphone, Users, ArrowUpRight } from "lucide-react";
import { motion, Variants } from "framer-motion";

const services = [
    {
        title: "Desarrollo Web & SaaS",
        description: "Creamos aplicaciones web escalables, plataformas SaaS y sitios corporativos de alto rendimiento.",
        icon: <Code className="w-10 h-10 text-brand-cyan" />,
    },
    {
        title: "Desarrollo Móvil",
        description: "Apps nativas y multiplataforma (iOS/Android) con React Native y Flutter.",
        icon: <Smartphone className="w-10 h-10 text-brand-purple" />,
    },
    {
        title: "Staff Augmentation",
        description: "Extendemos tu equipo de ingeniería con talento hondureño bilingüe (CST Zone).",
        icon: <Users className="w-10 h-10 text-brand-blue dark:text-white" />, // Icono oscuro en Light, blanco en Dark
    },
];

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
    return (
        // Fondo transparente para heredar el color del body
        <section id="servicios" className="py-24 relative overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    {/* Título adaptable */}
                    <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-brand-violet dark:text-white transition-colors">
                        Soluciones Tecnológicas
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto font-sans text-gray-600 dark:text-gray-300 transition-colors">
                        Impulsamos tu negocio con código limpio, arquitectura moderna y estrategias digitales a medida.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -10 }}
                            // TARJETAS: Blancas con borde en Light | Translúcidas en Dark
                            className="group relative p-8 rounded-2xl transition-all duration-300 flex flex-col h-full
                bg-white border border-gray-200 shadow-xl
                dark:bg-white/5 dark:border-white/10 dark:shadow-none"
                        >
                            <div className="mb-6 p-4 rounded-xl w-fit transition-colors bg-brand-blue/10 dark:bg-brand-blue/30 group-hover:bg-brand-cyan/20">
                                {service.icon}
                            </div>

                            <h3 className="font-serif text-2xl font-bold mb-3 transition-colors text-brand-violet dark:text-white group-hover:text-brand-cyan">
                                {service.title}
                            </h3>

                            <p className="font-sans mb-6 flex-grow leading-relaxed text-gray-600 dark:text-gray-400">
                                {service.description}
                            </p>

                            <div className="flex items-center text-sm font-bold text-brand-cyan opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                Saber más <ArrowUpRight className="ml-2 w-4 h-4" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;