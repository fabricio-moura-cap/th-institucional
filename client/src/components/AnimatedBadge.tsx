/**
 * Design: Refined Dark Elegance
 * Animated badge component
 */

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedBadgeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function AnimatedBadge({
  children,
  className = "",
  delay = 0,
}: AnimatedBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.4,
        delay,
        type: "spring",
        stiffness: 100,
      }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary ${className}`}
    >
      {children}
    </motion.div>
  );
}
