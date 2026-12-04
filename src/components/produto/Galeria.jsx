"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FotoProduto from "../FotoProduto";
import Visualizador360 from "./Visualizador360";
import { IconeFechar, IconeSeta } from "../Icones";
import { caminhoFoto } from "@/lib/loja";

const suave = [0.22, 1, 0.36, 1];

export default function Galeria({ fotos, fotos360 = [], nome }) {
  const tem360 = fotos360.length > 1;
  const itens = [...(tem360 ? [{ tipo: "360" }] : []), ...fotos.map((src) => ({ tipo: "foto", src }))];
  const [atual, setAtual] = useState(0);
  const [direcao, setDirecao] = useState(1);
  const [ampliada, setAmpliada] = useState(null);
  const [lupa, setLupa] = useState(null);
  const arrastou = useRef(false);

  const ir = (i) => {
    const novo = (i + itens.length) % itens.length;
    setDirecao(novo > atual ? 1 : -1);
    setAtual(novo);
  };

  if (itens.length === 0) {
    return (
      <div className="aspect-[4/5] overflow-hidden rounded-[28px]">
        <FotoProduto src={null} nome={nome} />
      </div>
    );
  }

  const item = itens[atual];

  return (
    <div className="min-w-0 md:flex md:flex-row-reverse md:gap-5">
      {/* Foto principal */}
      <div className="relative aspect-[4/5] min-w-0 flex-1 overflow-hidden md:max-h-[80vh] rounded-[28px] bg-areia">
        <AnimatePresence initial={false} custom={direcao} mode="popLayout">
          <motion.div
            key={atual}
            custom={direcao}
            className="absolute inset-0"
            initial={{ opacity: 0, x: direcao * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direcao * -40 }}
            transition={{ duration: 0.7, ease: suave }}
            drag={item.tipo === "foto" && itens.length > 1 ? "x" : false}
            dragSnapToOrigin
            onDragStart={() => (arrastou.current = true)}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              setTimeout(() => (arrastou.current = false), 50);
              if (info.offset.x < -60) ir(atual + 1);
              else if (info.offset.x > 60) ir(atual - 1);
            }}
          >
            {item.tipo === "360" ? (
              <Visualizador360 quadros={fotos360} nome={nome} />
            ) : (
              <button
                type="button"
                className="relative block h-full w-full cursor-zoom-in overflow-hidden"
                onClick={() => !arrastou.current && setAmpliada(item.src)}
                onPointerMove={(e) => {
                  if (e.pointerType !== "mouse") return;
                  const r = e.currentTarget.getBoundingClientRect();
                  setLupa(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
                }}
                onPointerLeave={() => setLupa(null)}
                aria-label="Ampliar foto"
              >
                <div
                  className="h-full w-full transition-transform duration-700 ease-calma"
                  style={{ transform: lupa ? "scale(2)" : "scale(1)", transformOrigin: lupa || "center" }}
                >
                  <FotoProduto src={item.src} nome={nome} zoom={false} prioridade={atual === 0} sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
              </button>
            )}
          </motion.div>
        </AnimatePresence>

        {itens.length > 1 && (
          <>
            <button onClick={() => ir(atual - 1)} aria-label="Foto anterior" className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-marfim/80 backdrop-blur md:flex">
              <IconeSeta className="rotate-180" />
            </button>
            <button onClick={() => ir(atual + 1)} aria-label="Próxima foto" className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-marfim/80 backdrop-blur md:flex">
              <IconeSeta />
            </button>
            <div className="absolute inset-x-0 top-4 flex justify-center gap-1.5 md:hidden">
              {itens.map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === atual ? "w-6 bg-marfim" : "w-1.5 bg-marfim/60"}`} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Miniaturas */}
      {itens.length > 1 && (
        <div className="sem-barra mt-3 flex gap-3 overflow-x-auto md:mt-0 md:w-20 md:flex-col">
          {itens.map((it, i) => (
            <button
              key={i}
              onClick={() => ir(i)}
              aria-label={it.tipo === "360" ? "Ver em 360 graus" : `Foto ${i + 1}`}
              className={`relative aspect-[4/5] w-16 shrink-0 overflow-hidden rounded-xl border transition-all duration-500 md:w-full ${
                i === atual ? "border-oliva opacity-100" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              {it.tipo === "360" ? (
                <span className="flex h-full w-full items-center justify-center bg-areia font-serif text-lg italic">360°</span>
              ) : (
                <FotoProduto src={it.src} nome={nome} zoom={false} sizes="80px" />
              )}
            </button>
          ))}
        </div>
      )}

      <Ampliada src={ampliada} nome={nome} fechar={() => setAmpliada(null)} />
    </div>
  );
}

/** Foto em tela cheia: toque para aproximar e arraste para ver os detalhes */
function Ampliada({ src, nome, fechar }) {
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    if (!src) return;
    setZoom(false);
    document.body.style.overflow = "hidden";
    const tecla = (e) => e.key === "Escape" && fechar();
    window.addEventListener("keydown", tecla);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", tecla); };
  }, [src, fechar]);

  return (
    <AnimatePresence>
      {src && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-creme"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.img
            src={caminhoFoto(src)}
            alt={nome}
            draggable={false}
            onClick={() => setZoom(!zoom)}
            drag={zoom}
            dragConstraints={{ left: -400, right: 400, top: -500, bottom: 500 }}
            dragElastic={0.1}
            animate={{ scale: zoom ? 2.4 : 1, x: zoom ? undefined : 0, y: zoom ? undefined : 0 }}
            transition={{ duration: 0.6, ease: suave }}
            className={`max-h-[92vh] max-w-[96vw] select-none rounded-2xl object-contain ${zoom ? "cursor-grab" : "cursor-zoom-in"}`}
          />
          <p className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-marfim/85 px-4 py-2 text-[11px] uppercase tracking-[0.2em]">
            {zoom ? "Arraste para explorar" : "Toque para aproximar"}
          </p>
          <button onClick={fechar} aria-label="Fechar" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-marfim shadow">
            <IconeFechar />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
