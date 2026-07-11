import type { Variants } from "framer-motion";

export const reveal: Variants = {
  initial: {
    opacity: 0,
    y: 24,
  },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};