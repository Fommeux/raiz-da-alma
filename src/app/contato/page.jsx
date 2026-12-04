import FormularioContato from "@/components/FormularioContato";
import Revelar from "@/components/Revelar";
import { IconeInstagram, IconeWhatsApp } from "@/components/Icones";
import { linkInstagram, linkWhatsApp, loja } from "@/lib/loja";

export const metadata = {
  title: "Contato",
  description: `Fale com a ${loja.marca} pelo WhatsApp ou Instagram.`,
};

const telefone = (n) => n.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");

export default function Contato() {
  const { titulo, texto, horario } = loja.contato;
  return (
    <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 pt-32 md:grid-cols-2 md:gap-20 md:px-10 md:pt-40">
      <div>
        <Revelar>
          <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-dourado">Contato</p>
          <h1 className="font-serif text-5xl font-light leading-[1.02] md:text-7xl">{titulo}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cinza">{texto}</p>
        </Revelar>

        <div className="mt-12 space-y-4">
          <Revelar atraso={0.1}>
            <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 rounded-[22px] bg-marfim p-6 transition-colors duration-500 hover:bg-areia/60">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-oliva text-marfim"><IconeWhatsApp width="22" height="22" /></span>
              <span>
                <span className="block text-[11px] uppercase tracking-[0.25em] text-cinza">WhatsApp</span>
                <span className="font-serif text-2xl">{telefone(loja.whatsapp)}</span>
              </span>
            </a>
          </Revelar>
          <Revelar atraso={0.2}>
            <a href={linkInstagram()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 rounded-[22px] bg-marfim p-6 transition-colors duration-500 hover:bg-areia/60">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-tinta"><IconeInstagram /></span>
              <span>
                <span className="block text-[11px] uppercase tracking-[0.25em] text-cinza">Instagram</span>
                <span className="font-serif text-2xl">@{loja.instagram}</span>
              </span>
            </a>
          </Revelar>
          {horario && (
            <Revelar atraso={0.3}>
              <p className="px-2 pt-2 text-sm text-cinza">Atendimento: {horario}</p>
            </Revelar>
          )}
        </div>
      </div>

      <Revelar atraso={0.15}>
        <FormularioContato />
      </Revelar>
    </section>
  );
}
