/**
 * Design: Refined Dark Elegance
 * - Asymmetric layout with photo on right
 * - Stagger animations on entry
 * - Gloss button effects
 * - Gradient text accents
 */

import { motion } from "framer-motion";
import { Phone, Globe, ArrowRight, ChevronDown } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.png"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      <div className="container relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
                <span className="font-mono text-xs">{"</>"}</span>
                Desenvolvimento de Software
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4"
            >
              <span className="text-foreground">Fabrício</span>{" "}
              <span className="text-gradient">Moura</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed"
            >
              Transformando ideias em soluções digitais sob medida. 
              Desenvolvimento ágil e inovador para impulsionar seu negócio.
            </motion.p>

            {/* Contact Info */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-10"
            >
              <a
                href="tel:+5543998035461"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <span className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Phone size={18} />
                </span>
                <span className="font-medium">(43) 99803-5461</span>
              </a>
              <a
                href="https://www.techagil.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <span className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Globe size={18} />
                </span>
                <span className="font-medium">www.techagil.com.br</span>
              </a>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => scrollToSection("#contato")}
                className="btn-gloss px-8 py-4 rounded-xl text-base font-semibold text-white flex items-center justify-center gap-2 group"
              >
                Faça um Orçamento
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <button
                onClick={() => scrollToSection("#projetos")}
                className="px-8 py-4 rounded-xl text-base font-semibold border border-border hover:border-primary/50 hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
              >
                Ver Projetos
              </button>
            </motion.div>
          </motion.div>

          {/* Right - Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl scale-110" />
              
              {/* Photo Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                {/* Outer Ring */}
                <div className="absolute inset-0 rounded-full border-4 border-primary/30 animate-pulse" />
                
                {/* Inner Ring with Gradient */}
                <div
                  className="absolute inset-2 rounded-full p-1"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.55 0.24 285) 0%, oklch(0.45 0.24 285) 100%)",
                  }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-background">
                    <img
                      src="/images/fabricio-moura.png"
                      alt="Fabrício Moura - Desenvolvedor de Software"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Decorative Elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-4 rounded-full border border-dashed border-primary/20"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground font-medium">
            Role para explorar
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={20} className="text-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
