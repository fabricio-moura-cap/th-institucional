/**
 * Design: Refined Dark Elegance
 * - Service cards with gloss effect
 * - Icon-based visual hierarchy
 * - Hover animations
 */

import { motion } from "framer-motion";
import { useRef } from "react";
import {
  Globe,
  Smartphone,
  Database,
  Cloud,
  Palette,
  Settings,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import GlossButton from "./GlossButton";
import GlossCard from "./GlossCard";
import AnimatedBadge from "./AnimatedBadge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: Globe,
    title: "Desenvolvimento Web",
    description:
      "Sites e aplicações web modernas, responsivas e otimizadas para SEO. Utilizando as melhores tecnologias do mercado.",
  },
  {
    icon: Smartphone,
    title: "Aplicativos Mobile",
    description:
      "Apps nativos e híbridos para iOS e Android. Experiências mobile fluidas e intuitivas para seus usuários.",
  },
  {
    icon: Database,
    title: "Sistemas Personalizados",
    description:
      "ERPs, CRMs e sistemas sob medida para automatizar e otimizar os processos do seu negócio.",
  },
  {
    icon: Cloud,
    title: "Soluções em Nuvem",
    description:
      "Infraestrutura escalável e segura na nuvem. Deploy, monitoramento e manutenção contínua.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Interfaces bonitas e funcionais. Design centrado no usuário para maximizar conversões e engajamento.",
  },
  {
    icon: Settings,
    title: "Consultoria Tech",
    description:
      "Análise e planejamento estratégico para transformação digital. Escolha das melhores tecnologias.",
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const { isVisible } = useScrollAnimation({ once: true, margin: "-100px" });

  const handleLearnMore = (serviceName: string) => {
    toast.info(`Mais detalhes sobre ${serviceName} em breve!`, {
      description: "Entre em contato para saber mais.",
    });
  };

  return (
    <section id="servicos" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/projects-bg.png"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="container relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <AnimatedBadge>
            <span>Serviços</span>
          </AnimatedBadge>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 mt-4">
            Soluções completas para seu{" "}
            <span className="text-gradient">negócio digital</span>
          </h2>
          <p className="text-muted-foreground">
            Oferecemos uma gama completa de serviços de desenvolvimento para 
            atender todas as necessidades da sua empresa.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <GlossCard className="h-full">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="text-primary" size={28} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Link */}
                <button
                  onClick={() => handleLearnMore(service.title)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors group/link"
                >
                  Saber mais
                  <ArrowRight
                    size={16}
                    className="group-hover/link:translate-x-1 transition-transform"
                  />
                </button>
              </GlossCard>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-6">
            Não encontrou o que procura? Entre em contato para uma solução personalizada.
          </p>
          <GlossButton href="#contato" size="lg">
            Solicitar Orçamento
            <ArrowRight size={18} />
          </GlossButton>
        </motion.div>
      </div>
    </section>
  );
}
