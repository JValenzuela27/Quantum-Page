"use client";

import { CheckCircle, Globe, Clock, Zap } from "lucide-react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

const features = [
    {
        icon: <Clock className="w-6 h-6 text-brand-cyan" />,
        text: "Zona Horaria CST (Alineada con EE.UU.)",
    },
    {
        icon: <Globe className="w-6 h-6 text-brand-purple" />,
        text: "Talento Bilingüe y Culturalmente Cercano",
    },
    {
        icon: <Zap className="w-6 h-6 text-yellow-400" />,
        text: "Desarrollo Ágil y Comunicación Fluida",
    },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { type: "spring", stiffness: 50 }
    },
};

const About = () => {
    return (
        <section id="nosotros" className="py-24 bg-brand-violet relative overflow-hidden">
            {/* Fondo diferenciador (un poco más claro que el base) */}
            <div className="absolute inset-0 bg-white/5 skew-y-3 transform origin-bottom-left" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Columna Izquierda: Texto */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <motion.div variants={itemVariants} className="inline-block px-4 py-2 bg-brand-blue/30 rounded-full border border-brand-cyan/30 mb-6">
                            <span className="text-brand-cyan font-bold text-sm tracking-wider uppercase">
                                Sobre Quantum Solutions
                            </span>
                        </motion.div>

                        <motion.h2 variants={itemVariants} className="font-serif text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Más que código, somos tus <span className="text-brand-purple">socios estratégicos</span>.
                        </motion.h2>

                        <motion.p variants={itemVariants} className="font-sans text-gray-300 text-lg mb-8 leading-relaxed">
                            Nacimos en Honduras con una misión clara: conectar el talento de ingeniería de clase mundial con empresas que buscan innovación sin barreras.
                            <br /><br />
                            A diferencia del outsourcing tradicional, nos integramos como una extensión real de tu equipo. Sin diferencias horarias drásticas, sin barreras de idioma, solo resultados.
                        </motion.p>

                        {/* Lista de beneficios */}
                        <motion.div variants={itemVariants} className="space-y-4">
                            {features.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4">
                                    <div className="p-2 bg-white/10 rounded-lg">
                                        {item.icon}
                                    </div>
                                    <span className="text-white font-medium">{item.text}</span>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Columna Derecha: Imagen / Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        {/* Marco decorativo */}
                        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-brand-blue/20 aspect-square sm:aspect-video lg:aspect-square flex items-center justify-center group">

                            {/* AQUÍ: Puedes poner <Image /> cuando tengas la foto del equipo. 
                  Por ahora usamos un degradado animado abstracto. */}
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue via-brand-violet to-brand-purple opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                            <div className="text-center p-8 relative z-10">
                                <Globe className="w-24 h-24 text-white/20 mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-white">Honduras <span className="text-brand-cyan">Hub</span></h3>
                                <p className="text-white/60 mt-2">Connecting Americas</p>
                            </div>

                            {/* Tarjeta Flotante: Zona Horaria */}
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl shadow-black/20 z-20 hidden sm:block"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <div>
                                        <p className="text-brand-violet font-bold text-sm">Disponible Ahora</p>
                                        <p className="text-gray-500 text-xs">CST Timezone (GMT-6)</p>
                                    </div>
                                </div>
                            </motion.div>

                        </div>

                        {/* Decoración de puntos de fondo */}
                        <div className="absolute -top-10 -right-10 w-24 h-24 bg-brand-cyan/20 rounded-full blur-2xl -z-10" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;