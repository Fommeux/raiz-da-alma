import Revelar from "./Revelar";

/** Título de seção padrão: uma linha pequena + título grande */
export default function Titulo({ sobre, children, centro = false, className = "" }) {
  return (
    <Revelar className={`${centro ? "text-center" : ""} ${className}`}>
      {sobre && <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-dourado">{sobre}</p>}
      <h2 className="font-serif text-4xl font-light leading-[1.05] md:text-6xl">{children}</h2>
    </Revelar>
  );
}
