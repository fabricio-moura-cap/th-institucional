/**
 * Design: Refined Dark Elegance
 * - Project cards with image preview
 * - Filterable by category (placeholder)
 * - Easy to maintain - just add to projects array
 */

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import GlossButton from "./GlossButton";
import AnimatedBadge from "./AnimatedBadge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Projetos de exemplo - fácil de adicionar novos
const projects = [
  {
    id: 1,
    title: "Sistema de Gestão Empresarial",
    description:
      "ERP completo para gerenciamento de vendas, estoque e financeiro. Dashboard intuitivo com relatórios em tempo real.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    tags: ["React", "Node.js", "PostgreSQL"],
    category: "web",
  },
  {
    id: 2,
    title: "App de Delivery",
    description:
      "Aplicativo mobile para restaurantes com pedidos online, rastreamento em tempo real e integração com pagamentos.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
    tags: ["React Native", "Firebase", "Stripe"],
    category: "mobile",
  },
  {
    id: 3,
    title: "Plataforma E-commerce",
    description:
      "Loja virtual completa com carrinho, checkout, gestão de produtos e integração com múltiplos meios de pagamento.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    tags: ["Next.js", "Prisma", "Tailwind"],
    category: "web",
  },
  {
    id: 4,
    title: "Dashboard Analytics",
    description:
      "Painel de análise de dados com visualizações interativas, métricas em tempo real e exportação de relatórios.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    tags: ["Vue.js", "D3.js", "Python"],
    category: "web",
  },
  {
    id: 5,
    title: "App de Fitness",
    description:
      "Aplicativo de treinos personalizados com acompanhamento de progresso, vídeos demonstrativos e gamificação.",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&h=400&fit=crop",
    tags: ["Flutter", "Node.js", "MongoDB"],
    category: "mobile",
  },
  {
    id: 6,
    title: "Sistema de Agendamento",
    description:
      "Plataforma de agendamento online para clínicas e profissionais. Lembretes automáticos e gestão de agenda.",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=400&fit=crop",
    tags: ["React", "Express", "MySQL"],
    category: "web",
  },
];

const categories = [
  { id: "all", label: "Todos" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const { isVisible } = useScrollAnimation({ once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleViewProject = (projectTitle: string) => {
    toast.info(`Detalhes do projeto "${projectTitle}" em breve!`, {
      description: "Este é um projeto de demonstração.",
    });
  };

  return (
    <section id="projetos" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />

      <div className="container relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <AnimatedBadge>
            <span>Portfólio</span>
          </AnimatedBadge>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 mt-4">
            Projetos que{" "}
            <span className="text-gradient">fazem a diferença</span>
          </h2>
          <p className="text-muted-foreground">
            Conheça alguns dos projetos que desenvolvi para clientes de diversos 
            segmentos. Cada solução é única e pensada para resolver problemas reais.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-primary text-white"
                  : "bg-card border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.1 * index,
              }}
              className="card-gloss rounded-2xl overflow-hidden group"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
                
                {/* Overlay buttons */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity bg-background/50 backdrop-blur-sm">
                  <button
                    onClick={() => handleViewProject(project.title)}
                    className="p-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors"
                    aria-label="Ver projeto"
                  >
                    <ExternalLink size={20} />
                  </button>
                  <button
                    onClick={() => handleViewProject(project.title)}
                    className="p-3 rounded-full bg-card border border-border text-foreground hover:border-primary/50 transition-colors"
                    aria-label="Ver código"
                  >
                    <Github size={20} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => toast.info("Mais projetos em breve!")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 text-foreground font-medium transition-all"
          >
            Ver Todos os Projetos
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
