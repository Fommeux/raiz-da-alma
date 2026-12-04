"use client";
import { useRef } from "react";
import Link from "next/link";
import CardProduto from "../CardProduto";
import Titulo from "../Titulo";
import Revelar from "../Revelar";
import { IconeSeta } from "../Icones";

export default function MaisAmadas({ produtos }) {
  const trilho = useRef(null);
  const mover = (dir) => {
    const el = trilho.current;
    el?.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5 md:px-10">
        <Titulo sobre="Escolhidas por vocês">
          Mais <span className="italic text-oliva">amadas</span>
        </Titulo>
        <div className="hidden gap-2 md:flex">
          <button onClick={() => mover(-1)} aria-label="Anterior" className="flex h-12 w-12 items-center justify-center rounded-full border border-areia-escura/60 transition-colors duration-500 hover:bg-tinta hover:text-marfim">
            <IconeSeta className="rotate-180" />
          </button>
          <button onClick={() => mover(1)} aria-label="Próximo" className="flex h-12 w-12 items-center justify-center rounded-full border border-areia-escura/60 transition-colors duration-500 hover:bg-tinta hover:text-marfim">
            <IconeSeta />
          </button>
        </div>
      </div>

      <Revelar>
        <div
          ref={trilho}
          className="sem-barra mt-10 flex snap-x snap-mandatory scroll-pl-5 md:scroll-pl-10 xl:scroll-pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] gap-5 overflow-x-auto scroll-smooth px-5 md:mt-14 md:gap-8 md:px-10 xl:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
        >
          {produtos.map((p) => (
            <CardProduto key={p.slug} produto={p} className="w-[72vw] shrink-0 snap-start sm:w-[42vw] md:w-[30vw] lg:w-[23vw] xl:w-[19rem]" />
          ))}
          <div className="w-1 shrink-0" />
        </div>
      </Revelar>

      <div className="mt-10 text-center">
        <Link href="/colecoes" className="text-[13px] uppercase tracking-[0.2em] underline decoration-areia-escura underline-offset-8 hover:text-oliva">
          Ver todas as peças
        </Link>
      </div>
    </section>
  );
}
