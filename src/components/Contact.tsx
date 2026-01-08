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
        <section id="contacto" className="relative pt-24 pb-24 overflow-hidden">

            {/* Fondo Gradiente sutil solo abajo */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 pointer-events-none bg-gradient-to-t from-brand-violet/5 to-transparent dark:from-black/40 dark:to-transparent" />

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
                        <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl font-bold mb-6 text-brand-violet dark:text-white transition-colors">
                            ¿Listo para <span className="text-brand-cyan">escalar</span>?
                        </motion.h2>

                        <motion.p variants={itemVariants} className="text-lg mb-10 font-sans text-gray-600 dark:text-gray-300 transition-colors">
                            Ya sea que tengas una idea disruptiva o necesites escalar tu equipo técnico, en Quantum Solutions estamos listos. Hablemos hoy mismo.
                        </motion.p>

                        <motion.div variants={itemVariants} className="space-y-6">

                            {/* Item: Email */}
                            <div className="flex items-center gap-4 group">
                                <div className="p-3 rounded-lg transition-colors bg-brand-cyan/10 dark:bg-white/5 group-hover:bg-brand-cyan/20">
                                    <Mail className="w-6 h-6 text-brand-cyan" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Escríbenos</p>
                                    <a href="mailto:hola@quantumsolutions.hn" className="font-medium text-brand-violet dark:text-white hover:text-brand-cyan transition-colors">hola@quantumsolutions.hn</a>
                                </div>
                            </div>

                            {/* Item: Ubicación */}
                            <div className="flex items-center gap-4 group">
                                <div className="p-3 rounded-lg transition-colors bg-brand-purple/10 dark:bg-white/5 group-hover:bg-brand-purple/20">
                                    <MapPin className="w-6 h-6 text-brand-purple" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Base de Operaciones</p>
                                    <p className="font-medium text-brand-violet dark:text-white">Tegucigalpa, Honduras (GMT-6)</p>
                                </div>
                            </div>

                            {/* Item: Teléfono */}
                            <div className="flex items-center gap-4 group">
                                <div className="p-3 rounded-lg transition-colors bg-green-500/10 dark:bg-white/5 group-hover:bg-green-500/20">
                                    <Phone className="w-6 h-6 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">WhatsApp Business</p>
                                    <a href="#" className="font-medium text-brand-violet dark:text-white hover:text-green-500 transition-colors">+504 9999-9999</a>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Columna Derecha: Formulario */}
                    <motion.div
                        variants={itemVariants}
                        className="rounded-2xl p-8 backdrop-blur-sm transition-all duration-300
              bg-white border border-gray-200 shadow-2xl
              dark:bg-white/5 dark:border-white/10 dark:shadow-none"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Nombre</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full rounded-lg px-4 py-3 transition-all focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 focus:border-brand-cyan
                      bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400
                      dark:bg-black/20 dark:border-white/10 dark:text-white dark:placeholder-gray-500"
                                        placeholder="Tu nombre"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email Corporativo</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full rounded-lg px-4 py-3 transition-all focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 focus:border-brand-cyan
                      bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400
                      dark:bg-black/20 dark:border-white/10 dark:text-white dark:placeholder-gray-500"
                                        placeholder="ejemplo@empresa.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-700 dark:text-gray-300">¿Cómo podemos ayudarte?</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full rounded-lg px-4 py-3 transition-all focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 focus:border-brand-cyan
                      bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400
                      dark:bg-black/20 dark:border-white/10 dark:text-white dark:placeholder-gray-500"
                                    placeholder="Cuéntanos sobre tu proyecto..."
                                />
                            </div>

                            <button type="button" className="w-full bg-brand-cyan text-white dark:text-brand-violet font-bold py-4 rounded-lg hover:bg-brand-cyan/90 transition-all flex items-center justify-center gap-2 group shadow-lg">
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