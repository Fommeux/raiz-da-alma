import Revelar from "../Revelar";

const itens = [
  { titulo: "Pedras naturais", texto: "Cada pedra escolhida pela cor, energia e significado." },
  { titulo: "Feito à mão", texto: "Peças únicas, montadas uma a uma, sem produção em série." },
  { titulo: "Pronto para presentear", texto: "Saquinho de juta e etiqueta com afirmação escrita à mão." },
];

export default function Faixa() {
  return (
    <section className="border-y border-areia bg-marfim/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3 md:px-10">
        {itens.map((i, n) => (
          <Revelar key={i.titulo} atraso={n * 0.12} className="text-center">
            <p className="font-serif text-2xl italic text-oliva-escuro">{i.titulo}</p>
            <p className="mx-auto mt-2 max-w-[260px] text-sm leading-relaxed text-cinza">{i.texto}</p>
          </Revelar>
        ))}
      </div>
    </section>
  );
}
