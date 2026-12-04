"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import FotoProduto from "./FotoProduto";
import { IconeFechar, IconeMais, IconeMenos, IconeWhatsApp } from "./Icones";
import { formatarPreco, linkWhatsApp, mensagemSacolinha } from "@/lib/loja";

const Contexto = createContext(null);
export const useSacolinha = () => useContext(Contexto);

/** Guarda as peças escolhidas (fica salvo no celular da cliente) */
export function SacolinhaProvider({ children }) {
  const [itens, setItens] = useState([]);
  const [aberta, setAberta] = useState(false);
  const [carregou, setCarregou] = useState(false);

  useEffect(() => {
    try {
      setItens(JSON.parse(localStorage.getItem("sacolinha") || "[]"));
    } catch {}
    setCarregou(true);
  }, []);

  useEffect(() => {
    if (carregou) localStorage.setItem("sacolinha", JSON.stringify(itens));
  }, [itens, carregou]);

  const adicionar = (p) => {
    setItens((atual) => {
      const existe = atual.find((i) => i.slug === p.slug);
      if (existe) return atual.map((i) => (i.slug === p.slug ? { ...i, qtd: i.qtd + 1 } : i));
      return [...atual, { slug: p.slug, nome: p.nome, preco: p.preco, foto: p.fotos?.[0] ?? null, qtd: 1 }];
    });
    setAberta(true);
  };
  const alterar = (slug, delta) =>
    setItens((atual) =>
      atual.map((i) => (i.slug === slug ? { ...i, qtd: i.qtd + delta } : i)).filter((i) => i.qtd > 0)
    );
  const quantidade = itens.reduce((s, i) => s + i.qtd, 0);
  const total = itens.reduce((s, i) => s + i.qtd * i.preco, 0);

  return (
    <Contexto.Provider value={{ itens, adicionar, alterar, quantidade, total, aberta, setAberta }}>
      {children}
      <GavetaSacolinha />
    </Contexto.Provider>
  );
}

function GavetaSacolinha() {
  const { itens, alterar, total, aberta, setAberta } = useSacolinha();

  useEffect(() => {
    document.body.style.overflow = aberta ? "hidden" : "";
  }, [aberta]);

  return (
    <AnimatePresence>
      {aberta && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-tinta/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAberta(false)}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-marfim shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Sacolinha"
          >
            <div className="flex items-center justify-between border-b border-areia px-6 py-5">
              <h2 className="font-serif text-2xl">Sua sacolinha</h2>
              <button onClick={() => setAberta(false)} aria-label="Fechar" className="p-2 -mr-2">
                <IconeFechar />
              </button>
            </div>

            {itens.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <p className="font-serif text-xl italic text-cinza">Sua sacolinha está vazia.</p>
                <Link href="/colecoes" onClick={() => setAberta(false)} className="text-sm uppercase tracking-[0.2em] text-oliva underline underline-offset-8">
                  Ver as peças
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-areia overflow-y-auto px-6">
                  {itens.map((i) => (
                    <li key={i.slug} className="flex gap-4 py-5">
                      <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl">
                        <FotoProduto src={i.foto} nome={i.nome} sizes="80px" zoom={false} />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <p className="font-serif text-lg leading-tight">{i.nome}</p>
                        <p className="mt-1 text-sm text-cinza">{formatarPreco(i.preco)}</p>
                        <div className="mt-auto flex w-fit items-center gap-3 rounded-full border border-areia px-2 py-1">
                          <button onClick={() => alterar(i.slug, -1)} aria-label="Diminuir" className="p-1"><IconeMenos /></button>
                          <span className="w-4 text-center text-sm">{i.qtd}</span>
                          <button onClick={() => alterar(i.slug, 1)} aria-label="Aumentar" className="p-1"><IconeMais /></button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-areia px-6 py-6">
                  <div className="mb-4 flex items-baseline justify-between">
                    <span className="text-sm uppercase tracking-[0.2em] text-cinza">Total</span>
                    <span className="font-serif text-2xl">{formatarPreco(total)}</span>
                  </div>
                  <a
                    href={linkWhatsApp(mensagemSacolinha(itens))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-3 rounded-full bg-oliva px-6 py-4 text-sm uppercase tracking-[0.18em] text-marfim transition-colors duration-500 hover:bg-oliva-escuro"
                  >
                    <IconeWhatsApp width="20" height="20" /> Enviar pedido pelo WhatsApp
                  </a>
                  <p className="mt-3 text-center text-xs text-cinza">
                    Você combina pagamento e entrega direto com a gente.
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
