"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import FotoProduto from "../FotoProduto";
import { IconeSeta } from "../Icones";
import { loja } from "@/lib/loja";

const suave = [0.22, 1, 0.36, 1];

export default function Abertura() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yFoto = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const escala = useTransform(scrollYProgress, [0, 1], [1.08, 1.18]);
  const palavras = loja.inicio.fraseImpacto.split(" ");

  return (
    <section ref={ref} className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-28 md:grid-cols-[1.05fr_1fr] md:items-center md:gap-16 md:px-10 md:pb-24 md:pt-36">
      <div className="order-2 md:order-1">
        <motion.p
          className="mb-5 text-[11px] uppercase tracking-[0.4em] text-dourado"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          {loja.slogan}
        </motion.p>
        <h1 className="font-serif text-[44px] font-light leading-[1.02] sm:text-6xl lg:text-[86px]">
          {palavras.map((p, i) => (
            <span key={i} className="inline-block overflow-hidden pb-1 pt-[0.15em] align-bottom">
              <motion.span
                className={`inline-block ${i >= palavras.length - 2 ? "italic text-oliva" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease: suave }}
              >
                {p}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="mt-7 max-w-md text-base leading-relaxed text-cinza md:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9, ease: suave }}
        >
          {loja.inicio.textoAbertura}
        </motion.p>
        <motion.div
          className="mt-9 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.1, ease: suave }}
        >
          <Link
            href="/colecoes"
            className="group inline-flex items-center gap-3 rounded-full bg-oliva px-7 py-4 text-[13px] uppercase tracking-[0.2em] text-marfim transition-colors duration-500 hover:bg-oliva-escuro"
          >
            Ver coleções
            <IconeSeta className="transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
          <Link href="/sobre" className="px-2 py-4 text-[13px] uppercase tracking-[0.2em] underline decoration-areia-escura underline-offset-8 hover:text-oliva">
            Nossa história
          </Link>
        </motion.div>
      </div>

      <motion.div
        className="order-1 md:order-2"
        initial={{ opacity: 0, clipPath: "inset(12% 12% 12% 12% round 28px)" }}
        animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
        transition={{ duration: 1.6, ease: suave }}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] md:aspect-[3/4]">
          <motion.div className="absolute inset-0" style={{ y: yFoto, scale: escala }}>
            <FotoProduto src={loja.inicio.fotoAbertura} nome={loja.marca} prioridade zoom={false} sizes="(max-width: 768px) 100vw, 50vw" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
