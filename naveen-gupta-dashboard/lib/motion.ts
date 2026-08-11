import type { Transition } from "framer-motion";

// ---------------------------------------------------------------------------
// MOTION ORCHESTRATION — Silky Smooth Minimalist Physics
// ---------------------------------------------------------------------------

export const springSmooth: Transition = {
  type: "spring",
  stiffness: 240,
  damping: 24,
  mass: 0.8,
};

export const springSnappy: Transition = {
  type: "spring",
  stiffness: 350,
  damping: 30,
  mass: 0.8,
};

export const springPop: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 22,
  mass: 0.7,
};

export const transitionEase: Transition = {
  duration: 0.3,
  ease: [0.16, 1, 0.3, 1], // Custom smooth ease-out curve
};

export const staggerContainer = (staggerMs = 0.05, delayMs = 0) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: staggerMs,
      delayChildren: delayMs,
    },
  },
});

export const fadeUpItem = {
  hidden: { opacity: 0, y: 12, scale: 0.99 },
  show: { opacity: 1, y: 0, scale: 1, transition: springSmooth },
};

export const tabPanelVariants = {
  initial: { opacity: 0, y: 14, scale: 0.985 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
    } 
  },
  exit: { 
    opacity: 0, 
    y: -10, 
    scale: 0.99, 
    transition: { 
      duration: 0.18, 
      ease: [0.7, 0, 0.84, 0] 
    } 
  },
};
