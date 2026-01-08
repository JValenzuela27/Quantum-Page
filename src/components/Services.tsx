"use client";

import { Code, Smartphone, Users, ArrowUpRight } from "lucide-react";
import { motion, Variants } from "framer-motion";

// Definimos los datos de los servicios aquí para mantener el código limpio
const services = [
    {
        title: "Desarrollo Web & SaaS",
        description: "Creamos aplicaciones web escalables, plataformas SaaS y sitios corporativos de alto rendimiento utilizando Next.js y arquitectura en la nube.",
        icon: <Code className="w-10 h-10 text-brand-cyan" />,
    },
    {
        title: "Desarrollo Móvil",
        description: "Apps nativas y multiplataforma (iOS/Android) que ofrecen experiencias de usuario fluidas. React Native y Flutter.",
        icon: <Smartphone className="w-10 h-10 text-brand-purple" />,
    },
    {
        title: "Staff Augmentation",
        description: "Extendemos tu equipo de ingeniería con talento hondureño bilingüe (CST Zone). Desarrolladores Senior y QA listos para integrarse.",
        icon: <Users className="w-10 h-10 text-white" />,
    },
];

// Animaciones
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
        <section id="servicios" className="py-24 relative bg-brand-violet overflow-hidden">
            {/* Fondo decorativo sutil */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-blue/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Encabezado de la sección */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4">
                        Soluciones Tecnológicas
                    </h2>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto font-sans">
                        Impulsamos tu negocio con código limpio, arquitectura moderna y estrategias digitales a medida.
                    </p>
                </motion.div>

                {/* Grid de Servicios */}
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
                            className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-cyan/50 hover:bg-white/10 transition-all duration-300 flex flex-col h-full"
                        >
                            {/* Icono con fondo brillante */}
                            <div className="mb-6 p-4 bg-brand-blue/30 rounded-xl w-fit group-hover:bg-brand-cyan/20 transition-colors">
                                {service.icon}
                            </div>

                            <h3 className="font-serif text-2xl font-bold text-white mb-3 group-hover:text-brand-cyan transition-colors">
                                {service.title}
                            </h3>

                            <p className="font-sans text-gray-400 mb-6 flex-grow leading-relaxed">
                                {service.description}
                            </p>

                            {/* Link simulado "Saber más" */}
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