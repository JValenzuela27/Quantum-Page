import type { Metadata } from "next";
import { Roboto_Serif, Nunito } from "next/font/google";
import "./globals.css";

// Configuración de fuentes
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

export const metadata: Metadata = {
  title: "Startup Software Honduras",
  description: "Desarrollo de software de alto impacto.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${robotoSerif.variable} ${nunito.variable} antialiased bg-brand-violet text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}