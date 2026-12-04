"use client";
import { useEffect, useRef, useState } from "react";
import { caminhoFoto } from "@/lib/loja";

/**
 * Gira a peça ao arrastar. Recebe a sequência de fotos (fotos360)
 * tiradas em volta da peça, em ordem.
 */
export default function Visualizador360({ quadros, nome }) {
  const [atual, setAtual] = useState(0);
  const [mexeu, setMexeu] = useState(false);
  const arraste = useRef(null);
  const caixa = useRef(null);
  const n = quadros.length;

  // Dá uma volta lenta sozinha até a cliente tocar
  useEffect(() => {
    if (mexeu || n < 2) return;
    const id = setInterval(() => setAtual((a) => (a + 1) % n), 140);
    const parar = setTimeout(() => clearInterval(id), 140 * n * 1.5);
    return () => { clearInterval(id); clearTimeout(parar); };
  }, [mexeu, n]);

  const inicio = (e) => {
    setMexeu(true);
    arraste.current = { x: e.clientX, quadro: atual };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const mover = (e) => {
    if (!arraste.current) return;
    const largura = caixa.current?.clientWidth || 300;
    const passo = largura / n; // arrastar a largura toda = uma volta
    const delta = Math.round((arraste.current.x - e.clientX) / passo);
    setAtual((((arraste.current.quadro + delta) % n) + n) % n);
  };
  const fim = () => (arraste.current = null);

  const teclado = (e) => {
    if (e.key === "ArrowLeft") { setMexeu(true); setAtual((a) => (a - 1 + n) % n); }
    if (e.key === "ArrowRight") { setMexeu(true); setAtual((a) => (a + 1) % n); }
  };

  return (
    <div
      ref={caixa}
      tabIndex={0}
      role="slider"
      aria-label={`${nome}: arraste para girar`}
      aria-valuemin={1}
      aria-valuemax={n}
      aria-valuenow={atual + 1}
      onKeyDown={teclado}
      onPointerDown={inicio}
      onPointerMove={mover}
      onPointerUp={fim}
      onPointerCancel={fim}
      className="relative h-full w-full cursor-grab touch-pan-y select-none bg-areia active:cursor-grabbing"
    >
      {quadros.map((q, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={q}
          src={caminhoFoto(q)}
          alt={i === 0 ? nome : ""}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ opacity: i === atual ? 1 : 0 }}
        />
      ))}
      <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-marfim/85 px-4 py-2 text-[11px] uppercase tracking-[0.2em] backdrop-blur">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 12a9 4 0 0 0 18 0M21 12a9 4 0 0 0-18 0" /><path d="m18 15 3-3M6 9l-3 3" /></svg>
        Arraste para girar
      </div>
    </div>
  );
}
