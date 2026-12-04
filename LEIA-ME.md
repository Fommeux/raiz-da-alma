# Raiz da Alma: site

## Como ver o site no computador
1. Instale o Node.js (nodejs.org, versão LTS).
2. Abra o terminal nesta pasta e rode `npm install` (só na primeira vez).
3. Rode `npm run dev` e abra http://localhost:3000

## Onde mudar cada coisa

| Quero mudar…                                   | Arquivo                       |
|------------------------------------------------|-------------------------------|
| Produtos, preços, descrições, fotos, destaques | `src/data/produtos.json`      |
| Nome da artesã, cidade, WhatsApp, Instagram, frase da abertura, textos, depoimentos, cuidados | `src/data/loja.json` |
| Fotos                                          | pasta `public/fotos/`         |
| Imagem que aparece ao compartilhar o link      | `public/og.jpg` (1200×630)    |
| Cores e fontes                                 | `src/app/globals.css` (bloco `@theme`) |

### Adicionar um produto
Copie um bloco `{ ... }` inteiro em `produtos.json`, cole logo depois de outro
(com uma vírgula entre eles) e troque os campos:

- `slug`: o endereço da peça, sem acento e sem espaço (ex.: `colar-lua-cheia`)
- `preco`: número com ponto (ex.: `189.90`)
- `categoria`: `colares`, `pulseiras`, `brincos`, `aneis` ou `conjuntos`
- `destaque`: `true` aparece em "Mais amadas"; `false` não aparece
- `fotos`: lista de fotos, ex.: `["/fotos/lua-1.jpg", "/fotos/lua-2.jpg"]` (a primeira é a capa)
- `fotos360`: (opcional) sequência de fotos girando a peça, em ordem

Sem foto? Deixe `"fotos": []`: o site mostra um espaço elegante com o nome da peça.

### Trocar uma foto
Coloque o arquivo em `public/fotos/` (de preferência .jpg, vertical 4:5, até ~400 KB)
e escreva o nome dele no produto. Use letras minúsculas, sem espaço e sem acento.

### Cuidado com o JSON
- Textos sempre entre aspas duplas `"…"`.
- Vírgula entre itens, mas **não** depois do último.
- Se o site quebrar depois de editar, quase sempre é uma vírgula ou aspa faltando.

### Visualização 360° (peça girando ao arrastar)
1. Fotografe a peça girando em volta dela (ou girando a peça num prato), sempre da mesma
   distância e com a mesma luz: de 12 a 36 fotos, todas do mesmo tamanho.
2. Salve numa pasta, numeradas em ordem: `public/fotos/lua-360/01.jpg`, `02.jpg`, …
3. No produto, liste todas em ordem:
   `"fotos360": ["/fotos/lua-360/01.jpg", "/fotos/lua-360/02.jpg", "..."]`
O site cria sozinho a opção "360°" na galeria da peça.

### Filtros de preço
As faixas ficam em `loja.json`, em `"faixasPreco"`. Mude os valores `min` e `max` como quiser.

### Cuidados diferentes para uma peça
Por padrão, todas as peças mostram os cuidados de `"cuidadosPadrao"` (em `loja.json`).
Para uma peça específica, adicione nela: `"cuidados": ["Cuidado 1", "Cuidado 2"]`.

## Publicar na Vercel
1. Entre em vercel.com com a sua conta do GitHub.
2. Clique em **Add New → Project** e escolha o repositório `raiz-da-alma`.
3. Não mude nada e clique em **Deploy**. Em ~1 minuto o site está no ar.
4. Depois de publicado, troque `"siteUrl"` em `loja.json` pelo endereço final (ex.: o seu domínio).
Cada vez que você salvar uma mudança no GitHub, a Vercel atualiza o site sozinha.
