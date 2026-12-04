import Link from "next/link";
import Image from "next/image";
import { caminhoFoto, linkInstagram, linkWhatsApp, loja } from "@/lib/loja";

export default function Rodape() {
  return (
    <footer className="bg-oliva-escuro text-creme">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3 md:px-10">
        <div>
          <div className="flex items-center gap-4">
            <Image src={caminhoFoto("/fotos/logo.png")} alt={`Logo ${loja.marca}`} width={64} height={64} className="rounded-full" />
            <div>
              <p className="font-serif text-2xl uppercase tracking-[0.12em]">{loja.marca}</p>
              <p className="text-[10px] uppercase tracking-[0.5em] text-areia-escura">{loja.subtitulo}</p>
            </div>
          </div>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-creme/70">
            {loja.slogan}. Feito à mão em {loja.cidade}.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-areia-escura">Navegue</p>
          <ul className="space-y-3 text-sm">
            <li><Link href="/colecoes" className="hover:text-areia">Coleções</Link></li>
            <li><Link href="/sobre" className="hover:text-areia">Sobre</Link></li>
            <li><Link href="/contato" className="hover:text-areia">Contato</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-areia-escura">Fale com a gente</p>
          <ul className="space-y-3 text-sm">
            <li><a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="hover:text-areia">WhatsApp</a></li>
            <li><a href={linkInstagram()} target="_blank" rel="noopener noreferrer" className="hover:text-areia">@{loja.instagram}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-creme/10 py-6 text-center text-xs text-creme/50">
        © {new Date().getFullYear()} {loja.marca}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
