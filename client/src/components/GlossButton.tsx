/**
 * Design: Refined Dark Elegance
 * Reusable button component with gloss effect
 */

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlossButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

const variantClasses = {
  primary: "btn-gloss text-white",
  secondary:
    "border border-border hover:border-primary/50 hover:bg-primary/5 text-foreground",
};

export default function GlossButton({
  children,
  onClick,
  href,
  target,
  rel,
  className = "",
  variant = "primary",
  size = "md",
  disabled = false,
}: GlossButtonProps) {
  const baseClasses = `${sizeClasses[size]} ${variantClasses[variant]} rounded-xl font-semibold transition-all inline-flex items-center justify-center gap-2 ${className}`;

  const content = (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="w-full"
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={baseClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {content}
    </button>
  );
}
