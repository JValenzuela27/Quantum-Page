"use client";

import { CheckCircle, Globe, Clock, Zap } from "lucide-react";
import { motion, Variants } from "framer-motion";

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
        icon: <Zap className="w-6 h-6 text-yellow-500" />, // Amarillo un poco más oscuro para que se vea en blanco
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
        <section id="nosotros" className="py-24 relative overflow-hidden">

            {/* Fondo decorativo inclinado: Azul muy suave en Light / Blanco translúcido en Dark */}
            <div className="absolute inset-0 transform origin-bottom-left skew-y-3 bg-brand-blue/5 dark:bg-white/5 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Columna Izquierda: Texto */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <motion.div variants={itemVariants} className="inline-block px-4 py-2 rounded-full mb-6 border bg-brand-blue/10 border-brand-blue/20 dark:bg-brand-blue/30 dark:border-brand-cyan/30">
                            <span className="font-bold text-sm tracking-wider uppercase text-brand-blue dark:text-brand-cyan">
                                Sobre Quantum Solutions
                            </span>
                        </motion.div>

                        <motion.h2 variants={itemVariants} className="font-serif text-3xl md:text-5xl font-bold mb-6 leading-tight text-brand-violet dark:text-white transition-colors">
                            Más que código, somos tus <span className="text-brand-purple">socios estratégicos</span>.
                        </motion.h2>

                        <motion.p variants={itemVariants} className="font-sans text-lg mb-8 leading-relaxed text-gray-600 dark:text-gray-300 transition-colors">
                            Nacimos en Honduras con una misión clara: conectar el talento de ingeniería de clase mundial con empresas que buscan innovación sin barreras.
                            <br /><br />
                            A diferencia del outsourcing tradicional, nos integramos como una extensión real de tu equipo. Sin diferencias horarias drásticas, sin barreras de idioma, solo resultados.
                        </motion.p>

                        {/* Lista de beneficios */}
                        <motion.div variants={itemVariants} className="space-y-4">
                            {features.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4">
                                    <div className="p-2 rounded-lg bg-brand-violet/5 dark:bg-white/10 transition-colors">
                                        {item.icon}
                                    </div>
                                    <span className="font-medium text-brand-violet dark:text-white transition-colors">{item.text}</span>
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
                        <div className="relative rounded-2xl overflow-hidden aspect-square sm:aspect-video lg:aspect-square flex items-center justify-center group
              bg-white border border-gray-200 shadow-2xl
              dark:bg-brand-blue/20 dark:border-white/10 dark:shadow-none transition-all"
                        >

                            {/* Degradado de fondo del cuadro */}
                            <div className="absolute inset-0 opacity-80 transition-opacity duration-500 
                bg-gradient-to-br from-gray-100 via-white to-gray-100
                dark:from-brand-blue dark:via-brand-violet dark:to-brand-purple dark:opacity-60"
                            />

                            <div className="text-center p-8 relative z-10">
                                <Globe className="w-24 h-24 mx-auto mb-4 text-brand-violet/20 dark:text-white/20 transition-colors" />
                                <h3 className="text-2xl font-bold text-brand-violet dark:text-white transition-colors">Honduras <span className="text-brand-cyan">Hub</span></h3>
                                <p className="mt-2 text-gray-500 dark:text-white/60 transition-colors">Connecting Americas</p>
                            </div>

                            {/* Tarjeta Flotante: Zona Horaria */}
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="absolute -bottom-6 -left-6 p-4 rounded-xl z-20 hidden sm:block
                  bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100
                  dark:bg-white dark:shadow-xl dark:border-none"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <div>
                                        {/* Esta tarjeta siempre es blanca, así que el texto siempre debe ser oscuro */}
                                        <p className="text-brand-violet font-bold text-sm">Disponible Ahora</p>
                                        <p className="text-gray-500 text-xs">CST Timezone (GMT-6)</p>
                                    </div>
                                </div>
                            </motion.div>

                        </div>

                        {/* Decoración de puntos de fondo */}
                        <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl -z-10 bg-brand-cyan/20 dark:bg-brand-cyan/20" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;