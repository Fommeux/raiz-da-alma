"use client";
import { useState } from "react";
import { IconeWhatsApp } from "./Icones";
import { linkWhatsApp, loja } from "@/lib/loja";

const assuntos = ["Dúvida sobre uma peça", "Peça personalizada", "Presente", "Outro assunto"];

/**
 * Formulário simples: ao enviar, abre o WhatsApp com a mensagem pronta.
 * Assim não é preciso servidor nem e-mail para receber os contatos.
 */
export default function FormularioContato() {
  const [dados, setDados] = useState({ nome: "", assunto: assuntos[0], mensagem: "" });
  const [erro, setErro] = useState("");
  const mudar = (e) => setDados({ ...dados, [e.target.name]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();
    if (!dados.nome.trim() || !dados.mensagem.trim()) {
      setErro("Preencha seu nome e a mensagem, por favor.");
      return;
    }
    setErro("");
    const texto = `Olá! Meu nome é ${dados.nome.trim()}.\n*Assunto:* ${dados.assunto}\n\n${dados.mensagem.trim()}\n\n(Mensagem enviada pelo site da ${loja.marca})`;
    window.open(linkWhatsApp(texto), "_blank", "noopener");
  };

  const campo = "mt-2 w-full rounded-2xl border border-areia-escura/50 bg-marfim px-5 py-4 text-base outline-none transition-colors duration-500 focus:border-oliva";

  return (
    <form onSubmit={enviar} className="rounded-[28px] bg-areia/50 p-6 md:p-10" noValidate>
      <h2 className="font-serif text-3xl">Envie uma mensagem</h2>
      <p className="mt-2 text-sm text-cinza">Ao enviar, o WhatsApp abre com sua mensagem pronta.</p>

      <label className="mt-8 block text-[12px] uppercase tracking-[0.2em] text-cinza" htmlFor="nome">Seu nome</label>
      <input id="nome" name="nome" value={dados.nome} onChange={mudar} autoComplete="name" className={campo} />

      <label className="mt-6 block text-[12px] uppercase tracking-[0.2em] text-cinza" htmlFor="assunto">Assunto</label>
      <select id="assunto" name="assunto" value={dados.assunto} onChange={mudar} className={campo}>
        {assuntos.map((a) => <option key={a}>{a}</option>)}
      </select>

      <label className="mt-6 block text-[12px] uppercase tracking-[0.2em] text-cinza" htmlFor="mensagem">Mensagem</label>
      <textarea id="mensagem" name="mensagem" rows={5} value={dados.mensagem} onChange={mudar} className={`${campo} resize-none`} />

      {erro && <p role="alert" className="mt-4 text-sm text-[#9a3b2e]">{erro}</p>}

      <button type="submit" className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-oliva px-6 py-4 text-[13px] uppercase tracking-[0.18em] text-marfim transition-colors duration-500 hover:bg-oliva-escuro">
        <IconeWhatsApp width="20" height="20" /> Enviar pelo WhatsApp
      </button>
    </form>
  );
}
