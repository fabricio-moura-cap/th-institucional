/**
 * Animation configurations for Framer Motion
 * Design: Refined Dark Elegance
 */

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
};

export const fadeInRight = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 },
};

export const staggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

export const hoverScale = {
  whileHover: { scale: 1.05 },
  transition: { duration: 0.2 },
};

export const tapScale = {
  whileTap: { scale: 0.98 },
};

export const pulseGlow = {
  animate: {
    boxShadow: [
      "0 0 20px -5px rgba(124, 58, 237, 0.4)",
      "0 0 40px -10px rgba(124, 58, 237, 0.6)",
      "0 0 20px -5px rgba(124, 58, 237, 0.4)",
    ],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
  },
};
