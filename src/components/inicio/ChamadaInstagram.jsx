import FotoProduto from "../FotoProduto";
import Revelar from "../Revelar";
import { IconeInstagram } from "../Icones";
import { linkInstagram, loja, produtos } from "@/lib/loja";

export default function ChamadaInstagram() {
  const fotos = produtos.filter((p) => p.fotos.length).slice(-4);
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Revelar className="text-center">
          <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-dourado">Acompanhe</p>
          <h2 className="font-serif text-4xl font-light md:text-6xl">
            <a href={linkInstagram()} target="_blank" rel="noopener noreferrer" className="hover:text-oliva">
              @{loja.instagram}
            </a>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-cinza">Novas peças, bastidores e o significado de cada pedra.</p>
        </Revelar>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {fotos.map((p, i) => (
            <Revelar key={p.slug} atraso={i * 0.1}>
              <a href={linkInstagram()} target="_blank" rel="noopener noreferrer" className="group block aspect-square overflow-hidden rounded-[18px]">
                <FotoProduto src={p.fotos[0]} nome={p.nome} sizes="(max-width: 768px) 50vw, 25vw" />
              </a>
            </Revelar>
          ))}
        </div>
        <Revelar className="mt-10 text-center">
          <a
            href={linkInstagram()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-tinta px-7 py-4 text-[13px] uppercase tracking-[0.2em] transition-colors duration-500 hover:bg-tinta hover:text-marfim"
          >
            <IconeInstagram width="18" height="18" /> Seguir no Instagram
          </a>
        </Revelar>
      </div>
    </section>
  );
}
