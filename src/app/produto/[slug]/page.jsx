import { notFound } from "next/navigation";
import Galeria from "@/components/produto/Galeria";
import InfoProduto from "@/components/produto/InfoProduto";
import CardProduto from "@/components/CardProduto";
import Titulo from "@/components/Titulo";
import { formatarPreco, loja, produtoPorSlug, produtos } from "@/lib/loja";

export const dynamicParams = false;

export function generateStaticParams() {
  return produtos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = produtoPorSlug(slug);
  if (!p) return {};
  const descricao = `${p.afirmacao} ${p.descricao}`.slice(0, 160);
  return {
    title: p.nome,
    description: descricao,
    openGraph: {
      title: `${p.nome} · ${formatarPreco(p.preco)}`,
      description: descricao,
      images: p.fotos[0] ? [{ url: p.fotos[0] }] : undefined,
    },
  };
}

export default async function PaginaProduto({ params }) {
  const { slug } = await params;
  const produto = produtoPorSlug(slug);
  if (!produto) notFound();

  const parecidos = [
    ...produtos.filter((p) => p.slug !== slug && p.categoria === produto.categoria && p.fotos.length),
  ].slice(0, 4);

  const dadosGoogle = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: produto.nome,
    description: produto.descricao,
    image: produto.fotos.map((f) => loja.siteUrl + f),
    brand: { "@type": "Brand", name: loja.marca },
    offers: { "@type": "Offer", price: produto.preco, priceCurrency: "BRL", availability: "https://schema.org/InStock" },
  };

  return (
    <>
      <section className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-10 px-5 pb-20 pt-28 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-16 md:px-10 md:pt-36">
        <Galeria fotos={produto.fotos} fotos360={produto.fotos360} nome={produto.nome} />
        <InfoProduto produto={produto} />
      </section>

      {parecidos.length > 0 && (
        <section className="bg-marfim py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <Titulo sobre="Continue explorando">
              Você também pode <span className="italic text-oliva">amar</span>
            </Titulo>
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-8">
              {parecidos.map((p) => <CardProduto key={p.slug} produto={p} />)}
            </div>
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosGoogle).replace(/</g, "\\u003c") }} />
    </>
  );
}
