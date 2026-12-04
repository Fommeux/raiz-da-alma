import Link from "next/link";
export default function NaoEncontrada() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="text-[11px] uppercase tracking-[0.35em] text-dourado">Página não encontrada</p>
      <h1 className="mt-4 font-serif text-5xl font-light">Esta pedra rolou para longe</h1>
      <Link href="/colecoes" className="mt-8 text-[13px] uppercase tracking-[0.2em] underline underline-offset-8">Ver as peças</Link>
    </section>
  );
}
