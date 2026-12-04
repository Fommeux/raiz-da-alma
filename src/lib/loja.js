import produtos from "@/data/produtos.json";
import loja from "@/data/loja.json";

export { produtos, loja };

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Monta o caminho de uma foto da pasta /public */
export const caminhoFoto = (src) => (src ? base + src : null);

export const formatarPreco = (valor) =>
  Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const produtoPorSlug = (slug) => produtos.find((p) => p.slug === slug);

export const destaques = () => produtos.filter((p) => p.destaque);

export const nomeCategoria = (id) =>
  loja.categorias.find((c) => c.id === id)?.nome ?? id;

/** Link do WhatsApp com uma mensagem pronta */
export const linkWhatsApp = (mensagem = "") =>
  `https://wa.me/${loja.whatsapp}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;

export const mensagemProduto = (p) =>
  `Olá! Vim pelo site da ${loja.marca} e me apaixonei pelo *${p.nome}* (${formatarPreco(p.preco)}). Ele está disponível?`;

export const mensagemSacolinha = (itens) => {
  const linhas = itens.map(
    (i) => `• ${i.qtd}x ${i.nome} — ${formatarPreco(i.preco * i.qtd)}`
  );
  const total = itens.reduce((s, i) => s + i.preco * i.qtd, 0);
  return [
    `Olá! Vim pelo site da ${loja.marca} e gostaria de fazer este pedido:`,
    "",
    ...linhas,
    "",
    `*Total: ${formatarPreco(total)}*`,
    "",
    "Como fazemos para pagamento e entrega?",
  ].join("\n");
};

export const linkInstagram = () => `https://instagram.com/${loja.instagram}`;
