import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-brand-violet min-h-screen overflow-x-hidden relative selection:bg-brand-cyan selection:text-brand-violet">
      {/* 1. Navegación */}
      <Navbar />

      {/* 2. Portada Impactante */}
      <Hero />

      {/* 3. Nuestros Servicios */}
      <Services />

      {/* 4. Quiénes Somos (Honduras Advantage) */}
      <About />

      {/* 5. Contacto y Footer */}
      <Contact />

      <Footer />
    </main>
  );
}