"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export default function Reveal({ children, className, delay = 0, hero = false }: {
  children: ReactNode;
  className?: string;
  delay?: number;
  hero?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const visible = { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      initial={hero ? { opacity: 0.88, y: reducedMotion ? 0 : 12 } : { opacity: 1, y: reducedMotion ? 0 : 14 }}
      animate={hero ? visible : undefined}
      whileInView={hero ? undefined : visible}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
