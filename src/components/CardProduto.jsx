"use client";
import Link from "next/link";
import FotoProduto from "./FotoProduto";
import { IconeMais } from "./Icones";
import { useSacolinha } from "./Sacolinha";
import { formatarPreco } from "@/lib/loja";

export default function CardProduto({ produto, className = "" }) {
  const { adicionar } = useSacolinha();
  return (
    <article className={`group relative ${className}`}>
      <Link href={`/produto/${produto.slug}`} className="block">
        <div className="aspect-[4/5] overflow-hidden rounded-[22px]">
          <FotoProduto src={produto.fotos[0]} nome={produto.nome} />
        </div>
        <div className="mt-4 px-1">
          <h3 className="font-serif text-xl leading-tight md:text-2xl">{produto.nome}</h3>
          <p className="mt-1 text-sm text-cinza">{formatarPreco(produto.preco)}</p>
        </div>
      </Link>
      <button
        onClick={() => adicionar(produto)}
        aria-label={`Colocar ${produto.nome} na sacolinha`}
        className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-marfim/85 text-tinta backdrop-blur transition-all duration-500 hover:bg-oliva hover:text-marfim"
      >
        <IconeMais />
      </button>
    </article>
  );
}
