import Titulo from "../Titulo";
import Revelar from "../Revelar";
import { loja } from "@/lib/loja";

export default function Depoimentos() {
  return (
    <section className="bg-areia/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Titulo sobre="Quem já usa" centro>
          Palavras de <span className="italic text-oliva">clientes</span>
        </Titulo>
        <div className="sem-barra -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
          {loja.depoimentos.map((d, i) => (
            <Revelar key={i} atraso={i * 0.12} className="w-[82vw] shrink-0 snap-center md:w-auto">
              <figure className="relative flex h-full flex-col rounded-[22px] bg-marfim p-8 md:p-10">
                {d.exemplo && (
                  <span className="absolute right-5 top-5 rounded-full bg-areia px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cinza">exemplo</span>
                )}
                <span className="font-serif text-6xl leading-none text-areia-escura">“</span>
                <blockquote className="mt-2 flex-1 font-serif text-xl leading-snug md:text-2xl">{d.texto}</blockquote>
                <figcaption className="mt-6 text-xs uppercase tracking-[0.25em] text-cinza">{d.nome}</figcaption>
              </figure>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  );
}
