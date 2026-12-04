"use client";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import CardProduto from "./CardProduto";
import { loja, produtos } from "@/lib/loja";

const ordens = [
  { id: "", nome: "Destaques" },
  { id: "menor", nome: "Menor preço" },
  { id: "maior", nome: "Maior preço" },
];

function Chip({ ativo, children, ...props }) {
  return (
    <button
      {...props}
      className={`shrink-0 rounded-full border px-4 py-2 text-[13px] tracking-wide transition-colors duration-500 ${
        ativo ? "border-oliva bg-oliva text-marfim" : "border-areia-escura/50 hover:border-oliva hover:text-oliva"
      }`}
    >
      {children}
    </button>
  );
}

export default function ListaColecoes() {
  const params = useSearchParams();
  const router = useRouter();
  const caminho = usePathname();
  const tipo = params.get("tipo") || "";
  const preco = params.get("preco") || "";
  const ordem = params.get("ordem") || "";

  const mudar = (chave, valor) => {
    const p = new URLSearchParams(params.toString());
    if (valor) p.set(chave, valor);
    else p.delete(chave);
    const q = p.toString();
    router.replace(q ? `${caminho}?${q}` : caminho, { scroll: false });
  };

  const contagem = (id) => produtos.filter((p) => p.categoria === id).length;

  const lista = useMemo(() => {
    const faixa = loja.faixasPreco.find((f) => f.id === preco);
    let r = produtos.filter(
      (p) => (!tipo || p.categoria === tipo) && (!faixa || (p.preco >= faixa.min && p.preco < faixa.max))
    );
    if (ordem === "menor") r = [...r].sort((a, b) => a.preco - b.preco);
    else if (ordem === "maior") r = [...r].sort((a, b) => b.preco - a.preco);
    else r = [...r].sort((a, b) => Number(b.destaque) - Number(a.destaque));
    return r;
  }, [tipo, preco, ordem]);

  const titulo = tipo ? loja.categorias.find((c) => c.id === tipo)?.nome : "Todas as peças";

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-32 md:px-10 md:pt-40">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
        <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-dourado">Coleções</p>
        <h1 className="font-serif text-5xl font-light leading-none md:text-7xl">
          {titulo} <sup className="font-sans text-sm tracking-wider text-cinza">({String(lista.length).padStart(2, "0")})</sup>
        </h1>
      </motion.div>

      {/* Filtros */}
      <div className="mt-10 space-y-4 border-y border-areia py-5">
        <div className="sem-barra -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          <Chip ativo={!tipo} onClick={() => mudar("tipo", "")}>Todas</Chip>
          {loja.categorias.map((c) => (
            <Chip key={c.id} ativo={tipo === c.id} onClick={() => mudar("tipo", c.id)}>
              {c.nome} <span className="opacity-60">({contagem(c.id)})</span>
            </Chip>
          ))}
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="sem-barra -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
            <Chip ativo={!preco} onClick={() => mudar("preco", "")}>Qualquer preço</Chip>
            {loja.faixasPreco.map((f) => (
              <Chip key={f.id} ativo={preco === f.id} onClick={() => mudar("preco", f.id)}>{f.nome}</Chip>
            ))}
          </div>
          <label className="flex items-center gap-3 text-[13px] text-cinza">
            Ordenar
            <select
              value={ordem}
              onChange={(e) => mudar("ordem", e.target.value)}
              className="rounded-full border border-areia-escura/50 bg-transparent px-4 py-2 text-base text-tinta md:text-[13px]"
            >
              {ordens.map((o) => <option key={o.id} value={o.id}>{o.nome}</option>)}
            </select>
          </label>
        </div>
      </div>

      {/* Grade */}
      {lista.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-serif text-3xl italic text-cinza">Nenhuma peça por aqui ainda.</p>
          <button onClick={() => router.replace(caminho, { scroll: false })} className="mt-6 text-[13px] uppercase tracking-[0.2em] underline underline-offset-8">
            Limpar filtros
          </button>
        </div>
      ) : (
        <motion.div layout className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8 md:gap-y-14 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {lista.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.8, delay: Math.min(i, 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <CardProduto produto={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
