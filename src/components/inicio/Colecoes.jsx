import Link from "next/link";
import FotoProduto from "../FotoProduto";
import Titulo from "../Titulo";
import Revelar from "../Revelar";
import { loja, produtos } from "@/lib/loja";

export default function Colecoes() {
  const cards = loja.categorias.map((c) => {
    const daCategoria = produtos.filter((p) => p.categoria === c.id);
    const comFoto = daCategoria.find((p) => p.fotos.length > 0);
    return { ...c, total: daCategoria.length, foto: c.foto || comFoto?.fotos[0] || null };
  });

  return (
    <section className="bg-marfim py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Titulo sobre="Explore" centro>
          Nossas <span className="italic text-oliva">coleções</span>
        </Titulo>

        <div className="mt-12 grid grid-cols-2 gap-4 md:mt-16 md:grid-cols-4 md:gap-6">
          {cards.map((c, i) => {
            const grande = i === 0;
            const conteudo = (
              <>
                <div className={`overflow-hidden rounded-[22px] ${grande ? "aspect-[4/5] md:aspect-auto md:h-full" : "aspect-[4/5]"}`}>
                  <FotoProduto src={c.foto} nome={c.nome} sizes="(max-width: 768px) 50vw, 33vw" />
                </div>
                <div className={`${grande ? "absolute inset-x-0 bottom-0 rounded-b-[22px] bg-gradient-to-t from-tinta/60 to-transparent p-5 pt-16 text-marfim md:p-8" : "mt-3 px-1"}`}>
                  <h3 className={`font-serif leading-none ${grande ? "text-3xl md:text-5xl" : "text-xl md:text-2xl"}`}>
                    {c.nome} <sup className="font-sans text-[11px] tracking-wider opacity-70">({String(c.total).padStart(2, "0")})</sup>
                  </h3>
                  <p className={`mt-1 text-xs md:text-sm ${grande ? "text-marfim/85" : "text-cinza"}`}>
                    {c.total > 0 ? c.descricao : "Em breve"}
                  </p>
                </div>
              </>
            );
            return (
              <Revelar
                key={c.id}
                atraso={(i % 3) * 0.1}
                className={grande ? "relative col-span-2 md:row-span-2 md:h-full" : ""}
              >
                {c.total > 0 ? (
                  <Link href={`/colecoes?tipo=${c.id}`} className={`group block ${grande ? "h-full" : ""}`}>
                    {conteudo}
                  </Link>
                ) : (
                  <div className="opacity-80">{conteudo}</div>
                )}
              </Revelar>
            );
          })}
        </div>
      </div>
    </section>
  );
}
