# Aceite Bitcoin — site

Site estático da Aceite Bitcoin em **português do Brasil**, feito com HTML, CSS e
JavaScript simples: sem framework, sem build e sem Lovable. O site ao vivo
continua no Lovable até o Lucas aprovar a troca. **Não mudar o DNS nem o
domínio aceitebitcoin.tech.**

## Versão Brasil (2026-12-10)

O conteúdo vem do protótipo «Modelo do site Aceite Bitcoin» (Muse), que era
uma página única com navegação por `#/rota`. Aqui cada rota virou uma página
HTML real, com título, descrição e endereço próprios (melhor para o Google e
para compartilhar links). Diferenças em relação ao protótipo:

- Sem a faixa «Modelo de revisão», sem a página de relatório de revisão e sem o link para o GitHub no rodapé.
- Logotipo: o arquivo oficial `assets/logo-horizontal-cream.png`, no lugar da cópia embutida no protótipo.
- Fotos extraídas para `assets/fotos/` e comprimidas (de 6,9 MB embutidos para 1,9 MB).
- Botão principal com verde `#0C7A49` (contraste 5,3:1 com texto branco, nível AA). O verde `#0F9156` dava 4,0:1.
- Sem cidade no caso da The Boys (regra da marca: sem cidades nem países no marketing público).
- «Confirmação em segundos» virou «o pagamento aparece na tela em segundos»: o que aparece logo é o pagamento detectado; a confirmação na rede leva mais tempo.
- O modo de observação (a Aceite e o sistema não mexem no dinheiro) vale para pagamentos on-chain. Em Segurança e no Glossário ficou explicado que, com Lightning, o nó precisa de uma carteira ativa.
- `/contacto` virou `/contato` e `/marcas` virou `/parceiros` (com redirecionamento permanente no `vercel.json`).

## Estrutura

| Página | Arquivo |
|---|---|
| Início | `index.html` |
| Sobre | `sobre.html` |
| Como funciona | `como-funciona.html` |
| Serviços (visão geral) | `servicos.html` |
| Conversa inicial gratuita | `servicos/conversa-inicial.html` |
| Carteiras e autocustódia | `servicos/carteiras.html` |
| BTCPay Server | `servicos/btcpay.html` |
| Material de sinalização | `servicos/material-sinalizacao.html` |
| Produtos | `produtos.html` |
| Para o seu negócio | `vendas.html` |
| Parceiros | `parceiros.html` |
| Casos | `casos.html` |
| Segurança e não custódia | `seguranca.html` |
| Glossário | `glossario.html` |
| FAQ | `faq.html` |
| Contato | `contato.html` |
| Demonstração interativa | `demo.html` |
| Apoiar a Aceite | `apoiar.html` |
| Privacidade / Cookies / Termos | `privacidade.html`, `cookies.html`, `termos.html` |
| Página não encontrada | `404.html` |

- `styles.css`: todos os estilos.
- `main.js`: menu no celular, filtros de serviços da página inicial, ano no rodapé e formulário de contato (abre o WhatsApp da Aceite ou o e-mail do visitante, sem servidor).
- `demo.js`: simulação do pagamento na página `/demo`. Não cria faturas nem fala com nenhum servidor; o som só toca depois de um clique.
- O site funciona sem JavaScript: o conteúdo de todas as páginas está no HTML.

## Regras da marca (não negociáveis)

- Paleta: `#123F31`, `#0F9156`, `#FAF8ED`, `#CCF4A2` (lima só em pequenos acentos), sem vermelho. Tipografia Poppins.
- Logótipos oficiais em `assets/` (ficheiros originais do Google Drive). Nunca recriar o logótipo nem usar o símbolo ₿ como logótipo.
- Nunca inventar clientes, testemunhos, números, resultados ou parceiros. O que não estiver confirmado está marcado `[CONFIRMAR]`.
- Sem preços no site. Sem cidades ou países no marketing público. Sem hype, sem promessas de enriquecimento, sem QR fixo.
- Não nomear o “Clube da Aceite” em público. O kit físico é “material de sinalização”.
- O fundador não é a cara da marca (na página Sobre não há nome nem foto em destaque).

## O que ficou como [CONFIRMAR]

- **Vídeo:** não há vídeo na home. Está previsto um vídeo curto do fluxo de pagamento, gravado numa loja real — assinalado como nota na página `/demo`. Não há filmagem real disponível; nunca fingir um vídeo.
- **Doação (Apoiar):** destino da doação (carteira/ligação de pagamento BTCPay) por definir pelo Lucas. Botão desativado até lá. Sem QR fixo, sem valores fixos.
- **Casos:** a The Boys autorizou o uso do nome, do logotipo e do site (10/12/2026). O logotipo está em `assets/parceiros/the-boys-logo.webp` e o link aponta para theboysgyn.github.io. Fotos da barbearia e resultados continuam `[CONFIRMAR]`. A página não diz a cidade (regra da marca), embora o site da barbearia diga.
- **Material de sinalização:** fotografia real do material instalado, dimensões e materiais exatos.
- **Parceiros:** firma de advocacia por escolher.
- **Legal:** denominação legal, NIF, morada, lei aplicável e foro — a publicar após a constituição da empresa.
- **Contato:** o formulário abre o WhatsApp da Aceite (caminho principal) ou o programa de e-mail do visitante, com a mensagem pronta. Sem backend e sem Supabase: decisão de 19/12/2026 aposentar o Supabase/painel por agora (projeto e dados intactos, sem apagar); painel real é o Notion e automações futuras vão para o n8n. Não reativar o Supabase sem decisão nova do Lucas.
- **Integrações BTCPay:** Nuvemshop e Loja Integrada não têm plugin oficial verificado — ligação por API, a avaliar caso a caso.
- **Sobre:** apresentação da equipa por definir.

## Deploy

- Repositório GitHub: `aceitebitcoincontact-maker/aceite-bitcoin-site`
- Vercel: projeto ligado ao repositório, equipa “grupo Aceite Bitcoin”. Cada push no `main` faz deploy automático.
- `vercel.json`: URLs limpos (ex.: `/parceiros` → `parceiros.html`), redirecionamentos, cabeçalhos de segurança (incluindo CSP) e cache dos arquivos.
- SEO: `sitemap.xml`, `robots.txt`, imagem de compartilhamento `assets/social.jpg` (1200×630), ícones `assets/icone-*.png` e `apple-touch-icon.png`, `site.webmanifest` e dados estruturados da empresa na página inicial. Todos feitos a partir dos logotipos oficiais.

## Desenvolvimento local

```bash
python3 -m http.server 8000
```

Abrir `http://localhost:8000/sobre.html` (o servidor simples não entende os endereços sem `.html`; na Vercel eles funcionam).

## Auditoria de erros e redesenho — 2026-12-10

Auditoria completa das 20 páginas (links, HTTP, imagens, CSS, HTML,
ortografia pt-PT, demonstração e botões) e correção de todos os erros
encontrados, antes do redesenho empresarial.

**Erros corrigidos:**
- `/favicon.ico` devolvia 404 (não existia favicon). Criado `favicon.ico` a partir do logótipo oficial e adicionado um rewrite em `vercel.json` (`/favicon.ico` → `/assets/logo-stacked-green.png`) como garantia.
- `.revelar` escondia o conteúdo por omissão (opacity: 0) e dependia do JavaScript para o mostrar: se o `main.js` falhasse, as secções ficavam invisíveis. Agora o estado escondido só existe quando o JavaScript está ativo (`html.js`, adicionado pelo `main.js`).
- Seletor CSS com espaço a mais: `.faq-item[open ]` → `.faq-item[open]`.
- Emoji em botões: “♥ Apoiar a Aceite” (cabeçalho e rodapé, 20 páginas) e “🔔/🔕 Som ligado/desligado” (demonstração) — removidos, texto simples.
- Ícones emoji em cartões: 💬 🔑 🧾 (home e produtos), 💰 🔒 🌍 ⚡ 🗝️ ✨ (vendas), 📱 🔑 ⏱️ (como-funciona), 🪧 🏷️ 🎏 (material de sinalização) — removidos; as secções passam a tabelas e listas de definições.
- Círculos numerados (1, 2, 3) e prefixos “N ·”: home, como-funciona, vendas (1·–4·) e conversa-inicial (1, 2, 3) — removidos; o processo passa a lista de definições.
- Navegação duplicada: “Serviços ▾” e “Produtos” ligavam ambos para `/produtos`. Removido o item “Produtos” de topo; “Serviços ▾” passa a incluir “Todos os serviços e materiais” e fica ativo nas páginas de serviços.
- Secção de vídeo vazia na home (“Vídeo a filmar [CONFIRMAR]”) — removida; o vídeo passa a ser uma nota na página `/demo`.
- Demonstração interativa completa na home — retirada da home; fica só na página `/demo`, com uma chamada compacta na home.
- Fotografias de stock a fingir produtos/lojas: removidas de sobre, produtos (3), vendas, casos e da home; a home usa uma só fotografia contextual (`balcao.jpg`, legendada como ilustrativa) e os materiais ficam sem fotografia até haver fotografia real.

**Sem erros — verificado:** todas as 20 páginas devolvem HTTP 200; todos os assets (CSS, JS, imagens) devolvem 200; URL inexistente devolve 404; sem etiquetas HTML por fechar, sem IDs duplicados, sem imagens sem `alt`, sem `href` vazios; CSS com chavetas e parênteses equilibrados; sem texto de placeholder (TODO/lorem); ortografia e gramática em pt-PT consistentes; páginas legais coerentes; glossário e FAQ corretos; formulário de contato funciona (WhatsApp/e-mail); demonstração interativa funciona (simular/repor, som só após clique).

**Redesenho empresarial:** home de empresa (introdução editorial + faixa de factos + tabela de serviços + tipos de negócio + processo em lista de definições + chamada compacta à demonstração + faixa de parceiros + empresa e contacto); Sobre como página editorial (valores e situação atual em listas de definições); Produtos com serviços e materiais em tabelas; Vendas com introdução editorial, benefícios em lista de definições e faixa de contacto; Como funciona com processo e requisitos em listas de definições; Glossário em lista de definições; Casos sem fotografia de stock. Referências: BitLuso e BTCPay Server.
