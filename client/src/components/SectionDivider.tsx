/**
 * Design: Refined Dark Elegance
 * Section divider with gradient glow effect
 */

import { motion } from "framer-motion";

interface SectionDividerProps {
  className?: string;
}

export default function SectionDivider({ className = "" }: SectionDividerProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`relative h-px my-12 ${className}`}
    >
      {/* Main gradient line */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Glow effect */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-sm"
      />
    </motion.div>
  );
}
