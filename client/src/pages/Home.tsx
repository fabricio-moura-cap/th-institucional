/**
 * Design: Refined Dark Elegance
 * Home page - TechAgil Portfolio
 * 
 * Sections:
 * - Hero: Apresentação principal com foto
 * - About: Sobre Fabrício Moura
 * - Services: Serviços oferecidos
 * - Projects: Portfólio de projetos
 * - Contact: Formulário de contato
 */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
