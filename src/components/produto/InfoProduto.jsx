"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useSacolinha } from "../Sacolinha";
import { IconeMais, IconeWhatsApp } from "../Icones";
import { formatarPreco, linkWhatsApp, loja, mensagemProduto, nomeCategoria } from "@/lib/loja";

function Sanfona({ titulo, children, aberta: inicial = false }) {
  const [aberta, setAberta] = useState(inicial);
  return (
    <div className="border-b border-areia">
      <button onClick={() => setAberta(!aberta)} aria-expanded={aberta} className="flex w-full items-center justify-between py-5 text-left">
        <span className="text-[13px] uppercase tracking-[0.2em]">{titulo}</span>
        <IconeMais className={`transition-transform duration-500 ${aberta ? "rotate-45" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {aberta && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-[15px] leading-relaxed text-cinza">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function InfoProduto({ produto }) {
  const { adicionar } = useSacolinha();
  const cuidados = produto.cuidados?.length ? produto.cuidados : loja.cuidadosPadrao;

  return (
    <div className="md:sticky md:top-28">
      <nav className="text-[11px] uppercase tracking-[0.25em] text-cinza">
        <Link href="/colecoes" className="hover:text-oliva">Coleções</Link>
        <span className="mx-2">/</span>
        <Link href={`/colecoes?tipo=${produto.categoria}`} className="hover:text-oliva">{nomeCategoria(produto.categoria)}</Link>
      </nav>

      <h1 className="mt-4 font-serif text-5xl font-light leading-[1.02] md:text-6xl">{produto.nome}</h1>
      <p className="mt-3 text-xl">{formatarPreco(produto.preco)}</p>

      {produto.afirmacao && (
        <div className="kraft relative mt-8 w-fit max-w-sm -rotate-1 rounded-md px-6 pb-5 pt-7 shadow-md">
          <span className="absolute left-1/2 top-2.5 h-2 w-2 -translate-x-1/2 rounded-full bg-creme/80" />
          <p className="font-serif text-xl italic leading-snug">“{produto.afirmacao}”</p>
        </div>
      )}

      <p className="mt-8 text-[16px] leading-relaxed text-cinza">{produto.descricao}</p>

      <div className="mt-8 flex flex-col gap-3">
        <a
          href={linkWhatsApp(mensagemProduto(produto))}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 rounded-full bg-oliva px-6 py-4 text-[13px] uppercase tracking-[0.18em] text-marfim transition-colors duration-500 hover:bg-oliva-escuro"
        >
          <IconeWhatsApp width="20" height="20" /> Comprar pelo WhatsApp
        </a>
        <button
          onClick={() => adicionar(produto)}
          className="rounded-full border border-tinta px-6 py-4 text-[13px] uppercase tracking-[0.18em] transition-colors duration-500 hover:bg-tinta hover:text-marfim"
        >
          Colocar na sacolinha
        </button>
        <p className="text-center text-xs text-cinza">Peça única, feita à mão. Combine entrega e pagamento pelo WhatsApp.</p>
      </div>

      <div className="mt-10 border-t border-areia">
        {produto.pedras?.length > 0 && (
          <Sanfona titulo="Pedras e significados" aberta>
            <ul className="space-y-3">
              {produto.pedras.map((p) => (
                <li key={p.nome} className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-lg text-tinta">{p.nome}</span>
                  <span className="pr-1 text-right text-sm italic">{p.significado}</span>
                </li>
              ))}
            </ul>
          </Sanfona>
        )}
        <Sanfona titulo="Material">{produto.material}</Sanfona>
        <Sanfona titulo="Cuidados com a peça">
          <ul className="list-disc space-y-2 pl-5">
            {cuidados.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Sanfona>
      </div>
    </div>
  );
}
