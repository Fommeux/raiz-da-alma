import { loja, produtos } from "@/lib/loja";
export const dynamic = "force-static";
export default function sitemap() {
  const paginas = ["", "/colecoes", "/sobre", "/contato"].map((p) => ({ url: loja.siteUrl + p }));
  return [...paginas, ...produtos.map((p) => ({ url: `${loja.siteUrl}/produto/${p.slug}` }))];
}
