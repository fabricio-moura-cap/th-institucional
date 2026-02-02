/**
 * Design: Refined Dark Elegance
 * Reusable card component with gloss effect
 */

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlossCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export default function GlossCard({
  children,
  className = "",
  hover = true,
  onClick,
}: GlossCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`card-gloss rounded-2xl p-6 ${className} ${
        onClick ? "cursor-pointer" : ""
      }`}
    >
      {children}
    </motion.div>
  );
}
