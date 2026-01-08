"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // useEffect se asegura de que el componente solo se renderice en el cliente
    // para evitar errores de coincidencia con el servidor.
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        // Renderizamos un "placeholder" invisible del mismo tamaño para evitar saltos
        return <div className="w-10 h-10" />;
    }

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
            aria-label="Cambiar tema"
            // Estilos condicionales:
            // Light Mode: Fondo gris suave, icono oscuro
            // Dark Mode: Fondo blanco semitransparente, icono amarillo
            style={{
                backgroundColor: theme === "dark" ? "rgba(255,255,255,0.1)" : "#e5e7eb",
                color: theme === "dark" ? "#fbbf24" : "#4b5563",
            }}
        >
            {theme === "dark" ? (
                <Sun size={20} className="hover:rotate-90 transition-transform duration-500" />
            ) : (
                <Moon size={20} className="hover:-rotate-12 transition-transform duration-300" />
            )}
        </button>
    );
}