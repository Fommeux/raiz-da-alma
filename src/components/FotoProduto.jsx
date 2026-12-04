import Image from "next/image";
import { caminhoFoto } from "@/lib/loja";

/**
 * Mostra a foto da peça. Se ainda não houver foto,
 * mostra um espaço reservado elegante com o nome da peça.
 */
export default function FotoProduto({ src, nome, className = "", sizes = "(max-width: 768px) 80vw, 33vw", prioridade = false, zoom = true }) {
  if (!src) {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-areia via-creme to-areia ${className}`}>
        <svg className="absolute inset-0 h-full w-full text-areia-escura/40" viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <path d="M40 30 Q100 150 160 30" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1 5" strokeLinecap="round" />
          <ellipse cx="100" cy="205" rx="16" ry="20" fill="none" stroke="currentColor" strokeWidth="0.8" />
        </svg>
        <div className="relative px-6 text-center">
          <p className="font-serif text-2xl italic text-oliva-escuro">{nome}</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-cinza">foto em breve</p>
        </div>
      </div>
    );
  }
  return (
    <div className={`relative h-full w-full overflow-hidden bg-areia ${className}`}>
      <Image
        src={caminhoFoto(src)}
        alt={nome}
        fill
        sizes={sizes}
        priority={prioridade}
        className={`object-cover ${zoom ? "transition-transform duration-[1600ms] ease-calma group-hover:scale-[1.06]" : ""}`}
      />
    </div>
  );
}
