import type { Metadata } from "next";
import { Roboto_Serif, Nunito } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider"; // Asegúrate de que esta ruta sea correcta
import { LanguageProvider } from "@/context/LanguageContext";

// 1. CONFIGURACIÓN DE FUENTES (Siempre fuera del componente)
const robotoSerif = Roboto_Serif({
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

// 2. METADATA (Siempre fuera del componente)
export const metadata: Metadata = {
  title: "Quantum Solutions | Software Honduras",
  description: "Desarrollo de software de alto impacto y staff augmentation.",
};

// 3. COMPONENTE PRINCIPAL
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 'suppressHydrationWarning' es OBLIGATORIO para next-themes para evitar errores de consola
    <html lang="es" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${robotoSerif.variable} ${nunito.variable} antialiased overflow-x-hidden`}
      >
        {/* 4. EL PROVIDER ENVUELVE TODO EL CONTENIDO */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            {children}
          </LanguageProvider>

        </ThemeProvider>
      </body>
    </html>
  );
}