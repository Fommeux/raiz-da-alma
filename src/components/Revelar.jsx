"use client";
import { motion, useReducedMotion } from "framer-motion";

/** Faz o conteúdo surgir devagar quando aparece na tela */
export default function Revelar({ children, atraso = 0, className = "", y = 28 }) {
  const reduzir = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduzir ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay: atraso, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
