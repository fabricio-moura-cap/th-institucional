/**
 * Design: Refined Dark Elegance
 * - Clean layout with stats
 * - Subtle animations on scroll
 * - Professional tone
 */

import { motion } from "framer-motion";
import { useRef } from "react";
import { Code2, Rocket, Users, Award } from "lucide-react";
import GlossButton from "./GlossButton";
import GlossCard from "./GlossCard";
import AnimatedBadge from "./AnimatedBadge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const stats = [
  { icon: Code2, value: "50+", label: "Projetos Entregues" },
  { icon: Users, value: "30+", label: "Clientes Satisfeitos" },
  { icon: Rocket, value: "5+", label: "Anos de Experiência" },
  { icon: Award, value: "100%", label: "Comprometimento" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const { isVisible } = useScrollAnimation({ once: true, margin: "-100px" });

  return (
    <section id="sobre" className="py-24 relative overflow-hidden">
      {/* Background subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div className="container relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              {/* Glow */}
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl" />
              
              {/* Image */}
              <div className="relative rounded-3xl overflow-hidden border border-border/50 card-gloss">
                <img
                  src="/images/services-illustration.png"
                  alt="Desenvolvimento de Software"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-card border border-border/50 rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Code2 className="text-primary" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">5+</p>
                    <p className="text-xs text-muted-foreground">Anos de Exp.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <AnimatedBadge delay={0}>
              <span className="font-mono text-xs">{"</>"}</span>
              Sobre Mim
            </AnimatedBadge>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 mt-4">
              Desenvolvedor apaixonado por{" "}
              <span className="text-gradient">criar soluções</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Sou Fabrício Moura, desenvolvedor de software e fundador da TechAgil. 
                Com mais de 5 anos de experiência no mercado, minha missão é transformar 
                ideias em soluções digitais que realmente fazem a diferença.
              </p>
              <p>
                Especializado em desenvolvimento web e mobile, trabalho com as tecnologias 
                mais modernas do mercado para entregar projetos de alta qualidade, 
                sempre focando em performance, usabilidade e resultados.
              </p>
              <p>
                Acredito que cada projeto é único e merece atenção especial. Por isso, 
                ofereço um atendimento personalizado, entendendo suas necessidades e 
                criando soluções sob medida para o seu negócio.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <GlossButton
                href="#contato"
                size="md"
              >
                Vamos Conversar
              </GlossButton>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          {stats.map((stat, index) => (
            <GlossCard key={stat.label}>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-primary" size={24} />
              </div>
              <p className="text-3xl font-bold text-foreground mb-1 text-center">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground text-center">{stat.label}</p>
            </GlossCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
