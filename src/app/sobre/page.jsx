import Link from "next/link";
import FotoProduto from "@/components/FotoProduto";
import Revelar from "@/components/Revelar";
import FotoParallax from "@/components/FotoParallax";
import { IconeSeta } from "@/components/Icones";
import { loja } from "@/lib/loja";

export const metadata = {
  title: "Sobre",
  description: `A história da ${loja.marca} e o processo artesanal por trás de cada colar.`,
};

export default function Sobre() {
  const { titulo, intro, foto, processo, numerologia } = loja.sobre;
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-32 md:px-10 md:pt-40">
        <Revelar>
          <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-dourado">Sobre a marca</p>
          <h1 className="max-w-4xl font-serif text-5xl font-light leading-[1.02] md:text-8xl">{titulo}</h1>
        </Revelar>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:grid-cols-2 md:items-start md:gap-20 md:px-10 md:pb-32">
        <FotoParallax src={foto} nome={loja.marca} />
        <div className="space-y-6 text-lg leading-relaxed text-cinza md:pt-10">
          {intro.map((t, i) => (
            <Revelar key={i} atraso={i * 0.1}><p>{t}</p></Revelar>
          ))}
          <Revelar atraso={0.3}>
            <p className="pt-4 font-serif text-3xl italic text-oliva-escuro">— {loja.artesa}</p>
            <p className="mt-1 text-sm uppercase tracking-[0.2em]">{loja.cidade}</p>
          </Revelar>
        </div>
      </section>

      <section className="bg-oliva-escuro py-20 text-creme md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Revelar>
            <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-areia-escura">O processo</p>
            <h2 className="font-serif text-4xl font-light md:text-6xl">Do mineral à <span className="italic text-areia">intenção</span></h2>
          </Revelar>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[22px] bg-creme/10 md:grid-cols-5">
            {processo.map((p, i) => (
              <Revelar key={p.titulo} atraso={i * 0.1} className="h-full">
                <li className="flex h-full flex-col bg-oliva-escuro p-7 md:p-8">
                  <span className="font-serif text-5xl font-light italic text-areia-escura">{i + 1}</span>
                  <h3 className="mt-6 font-serif text-2xl">{p.titulo}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-creme/70">{p.texto}</p>
                </li>
              </Revelar>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 text-center md:py-32">
        <Revelar>
          <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-dourado">Numerologia</p>
          <p className="font-serif text-3xl font-light leading-snug md:text-4xl">{numerologia}</p>
          <Link href="/colecoes" className="group mt-10 inline-flex items-center gap-3 rounded-full bg-oliva px-7 py-4 text-[13px] uppercase tracking-[0.2em] text-marfim transition-colors duration-500 hover:bg-oliva-escuro">
            Encontre a sua peça <IconeSeta className="transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </Revelar>
      </section>
    </>
  );
}
