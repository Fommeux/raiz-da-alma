"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { IconeFechar, IconeMenu, IconeSacola } from "./Icones";
import { useSacolinha } from "./Sacolinha";
import { loja } from "@/lib/loja";

const links = [
  { href: "/", nome: "Início" },
  { href: "/colecoes", nome: "Coleções" },
  { href: "/sobre", nome: "Sobre" },
  { href: "/contato", nome: "Contato" },
];

export default function Cabecalho() {
  const [menu, setMenu] = useState(false);
  const [rolou, setRolou] = useState(false);
  const { quantidade, setAberta } = useSacolinha();
  const caminho = usePathname();

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 30);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => setMenu(false), [caminho]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ease-calma ${
        rolou || menu ? "bg-creme/90 py-3 shadow-[0_1px_0_0_var(--color-areia)] backdrop-blur-md" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
        <button className="-ml-2 p-2 md:hidden" onClick={() => setMenu(!menu)} aria-label="Menu">
          {menu ? <IconeFechar /> : <IconeMenu />}
        </button>

        <nav className="hidden gap-9 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[13px] uppercase tracking-[0.2em] transition-colors duration-500 hover:text-oliva ${
                caminho === l.href ? "text-oliva" : "text-tinta"
              }`}
            >
              {l.nome}
            </Link>
          ))}
        </nav>

        <Link href="/" className="absolute left-1/2 -translate-x-1/2 text-center leading-none">
          <span className="block whitespace-nowrap font-serif text-[22px] tracking-[0.1em] uppercase md:text-[28px] md:tracking-[0.12em]">{loja.marca}</span>
          <span className="mt-1 block text-[9px] uppercase tracking-[0.55em] text-dourado">{loja.subtitulo}</span>
        </Link>

        <button onClick={() => setAberta(true)} className="relative -mr-2 p-2" aria-label="Abrir sacolinha">
          <IconeSacola />
          {quantidade > 0 && (
            <span className="absolute right-0 top-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-oliva px-1 text-[10px] text-marfim">
              {quantidade}
            </span>
          )}
        </button>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.nav
            className="overflow-hidden md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col items-center gap-6 px-5 pb-10 pt-8">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-serif text-3xl">
                    {l.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
