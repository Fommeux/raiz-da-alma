"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import FotoProduto from "../FotoProduto";
import Revelar from "../Revelar";
import { loja } from "@/lib/loja";

export default function FeitoAMao() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yFoto = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const yEtiqueta = useTransform(scrollYProgress, [0, 1], ["30px", "-50px"]);
  const { titulo, texto, foto } = loja.feitoAMao;

  return (
    <section ref={ref} className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:grid-cols-2 md:items-center md:gap-20 md:px-10 md:py-32">
      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
          <motion.div className="absolute inset-[-10%_0]" style={{ y: yFoto }}>
            <FotoProduto src={foto} nome="Feito à mão" zoom={false} sizes="(max-width: 768px) 100vw, 50vw" />
          </motion.div>
        </div>
        <motion.div
          style={{ y: yEtiqueta }}
          className="kraft absolute -bottom-8 right-3 w-44 rotate-[4deg] rounded-md px-5 pb-6 pt-8 text-tinta shadow-xl md:-right-10 md:w-56"
        >
          <span className="absolute left-1/2 top-3 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-creme/80" />
          <p className="font-serif text-lg italic leading-snug md:text-xl">
            “Eu sou a força equilibrada que cria raízes firmes.”
          </p>
        </motion.div>
      </div>

      <div>
        <Revelar>
          <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-dourado">Feito à mão</p>
          <h2 className="font-serif text-4xl font-light leading-[1.05] md:text-6xl">{titulo}</h2>
        </Revelar>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-cinza md:text-lg">
          {texto.map((t, i) => (
            <Revelar key={i} atraso={0.1 * (i + 1)}>
              <p>{t}</p>
            </Revelar>
          ))}
        </div>
        <Revelar atraso={0.4}>
          <p className="mt-8 font-serif text-2xl italic text-oliva-escuro">— {loja.artesa}</p>
          <Link href="/sobre" className="mt-8 inline-block text-[13px] uppercase tracking-[0.2em] underline decoration-areia-escura underline-offset-8 hover:text-oliva">
            Conheça o processo
          </Link>
        </Revelar>
      </div>
    </section>
  );
}
