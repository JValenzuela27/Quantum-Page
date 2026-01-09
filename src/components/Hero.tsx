"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const Hero = () => {
    const { t } = useLanguage();

    return (
        <section
            id="inicio"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >

            {/* 1. FONDO DE VIDEO (Siempre visible, Z-0) */}
            <div className="absolute inset-0 w-full h-full z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="object-cover w-full h-full"
                >
                    <source src="/hero-video.mp4" type="video/mp4" />
                </video>

                {/* 2. OVERLAY (Siempre oscuro) */}
                {/* Aquí estaba el error. Quitamos el 'bg-white' del modo claro. */}
                {/* Ahora usamos bg-black/50 SIEMPRE. Esto oscurece el video para que el texto blanco se lea. */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Opcional: Un tinte violeta muy suave para dar identidad de marca */}
                <div className="absolute inset-0 bg-brand-violet/30 mix-blend-overlay" />
            </div>

            {/* 3. CONTENIDO (Siempre Texto Blanco, Z-20) */}
            <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                {/* Título: Siempre blanco */}
                <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-white drop-shadow-2xl">
                    {t.hero.titlePart1}{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-white">
                        Honduras
                    </span>{" "}
                    {t.hero.titlePart2}
                </h1>

                {/* Subtítulo: Siempre gris claro */}
                <p className="mt-6 text-lg sm:text-xl md:text-2xl font-sans max-w-3xl mx-auto leading-relaxed text-gray-100 font-medium drop-shadow-md">
                    {t.hero.subtitle}
                </p>

                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 font-sans">

                    {/* Botón Principal */}
                    <Link
                        href="#servicios"
                        className="bg-brand-cyan text-white hover:bg-brand-cyan/90 transition-all duration-300 rounded-full px-8 py-4 text-lg font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.5)] backdrop-blur-sm"
                    >
                        {t.hero.btnPrimary}
                        <ArrowRight className="w-5 h-5" />
                    </Link>

                    {/* Botón Secundario (Borde Blanco) */}
                    <Link
                        href="#contacto"
                        className="border-2 border-white/40 text-white hover:bg-white/10 transition-all duration-300 rounded-full px-8 py-4 text-lg font-bold backdrop-blur-md"
                    >
                        {t.hero.btnSecondary}
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default Hero;