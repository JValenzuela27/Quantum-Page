"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 50 }
    },
};

const Contact = () => {
    return (
        // Ajusté el padding bottom (pb-24) para darle aire antes del footer externo
        <section id="contacto" className="relative pt-24 pb-24 bg-brand-violet overflow-hidden">

            {/* Fondo Gradiente */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-16"
                >
                    {/* Columna Izquierda: Información */}
                    <div>
                        <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
                            ¿Listo para <span className="text-brand-cyan">escalar</span>?
                        </motion.h2>

                        <motion.p variants={itemVariants} className="text-gray-300 text-lg mb-10 font-sans">
                            Ya sea que tengas una idea disruptiva o necesites escalar tu equipo técnico, en Quantum Solutions estamos listos. Hablemos hoy mismo.
                        </motion.p>

                        <motion.div variants={itemVariants} className="space-y-6">
                            <div className="flex items-center gap-4 group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-brand-cyan/20 transition-colors">
                                    <Mail className="w-6 h-6 text-brand-cyan" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Escríbenos</p>
                                    <a href="mailto:hola@quantumsolutions.hn" className="text-white font-medium hover:text-brand-cyan transition-colors">hola@quantumsolutions.hn</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-brand-purple/20 transition-colors">
                                    <MapPin className="w-6 h-6 text-brand-purple" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Base de Operaciones</p>
                                    <p className="text-white font-medium">Tegucigalpa, Honduras (GMT-6)</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-green-500/20 transition-colors">
                                    <Phone className="w-6 h-6 text-green-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">WhatsApp Business</p>
                                    <a href="#" className="text-white font-medium hover:text-green-400 transition-colors">+504 9999-9999</a>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Columna Derecha: Formulario */}
                    <motion.div
                        variants={itemVariants}
                        className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-300">Nombre</label>
                                    <input type="text" id="name" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 focus:border-brand-cyan transition-all" placeholder="Tu nombre" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-300">Email Corporativo</label>
                                    <input type="email" id="email" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 focus:border-brand-cyan transition-all" placeholder="ejemplo@empresa.com" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-300">¿Cómo podemos ayudarte?</label>
                                <textarea id="message" rows={4} className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 focus:border-brand-cyan transition-all" placeholder="Cuéntanos sobre tu proyecto..." />
                            </div>

                            <button type="button" className="w-full bg-brand-cyan text-brand-violet font-bold py-4 rounded-lg hover:bg-brand-cyan/90 transition-all flex items-center justify-center gap-2 group">
                                Enviar Mensaje
                                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
};

export default Contact;