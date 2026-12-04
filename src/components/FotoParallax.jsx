"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FotoProduto from "./FotoProduto";

/** Foto grande que se move devagar ao rolar a página */
export default function FotoParallax({ src, nome, className = "aspect-[4/5]" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-[28px] ${className}`}>
      <motion.div className="absolute inset-[-10%_0]" style={{ y }}>
        <FotoProduto src={src} nome={nome} zoom={false} sizes="(max-width: 768px) 100vw, 50vw" />
      </motion.div>
    </div>
  );
}
