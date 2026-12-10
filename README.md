# Aceite Bitcoin — site (reconstrução)

Site estático da Aceite Bitcoin, reconstruído do zero com HTML/CSS/JS, sem
dependência do Lovable. O site ao vivo continua no Lovable até o Lucas
aprovar a troca — **não mudar o DNS nem o domínio aceitebitcoin.tech**.

## Redesenho empresarial (2026-12-10)

O site foi redesenhado como **site empresarial** — não uma landing page.
A home apresenta a empresa (o que é, o que faz, para quem) com uma faixa de
factos e uma tabela de serviços, em vez de um herói escuro com slogan e
fotografia de stock. As páginas usam listas de definições e tabelas em vez de
cartões repetidos com ícones emoji e números. Não há fotografias de stock a
fingir que mostram produtos ou lojas reais: as fotografias reais ficam
marcadas `[CONFIRMAR]` até existirem. Ver o relatório de erros corrigidos
nesta data no final deste ficheiro.

## Estrutura

| Página | Ficheiro |
|---|---|
| Home | `index.html` |
| Como funciona | `como-funciona.html` |
| Demonstração interativa | `demo.html` |
| Sobre | `sobre.html` |
| Serviços — Conversa inicial gratuita | `servicos/conversa-inicial.html` |
| Serviços — Carteiras e autocustódia | `servicos/carteiras.html` |
| Serviços — BTCPay Server | `servicos/btcpay.html` |
| Serviços — Material de sinalização | `servicos/material-sinalizacao.html` |
| Produtos | `produtos.html` |
| Parceiros | `parceiros.html` |
| Casos | `casos.html` |
| Segurança e não custódia | `seguranca.html` |
| Glossário | `glossario.html` |
| FAQ | `faq.html` |
| Contacto | `contacto.html` |
| Página de vendas | `vendas.html` |
| Apoiar a Aceite (doações) | `apoiar.html` |
| Privacidade / Cookies / Termos | `privacidade.html`, `cookies.html`, `termos.html` |
| 404 | `404.html` |

Estilos: `styles.css`. Interações: `main.js` (menu, revelação ao rolar).
Demonstração: `demo.js` (simulação do fluxo de pagamento, som só após clique).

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
- **Casos:** nome, fotografia real e resultados do primeiro piloto, pendentes de autorização do comerciante.
- **Material de sinalização:** fotografia real do material instalado, dimensões e materiais exatos.
- **Parceiros:** firma de advocacia por escolher.
- **Legal:** denominação legal, NIF, morada, lei aplicável e foro — a publicar após a constituição da empresa.
- **Contacto:** o envio direto pelo formulário está por confirmar; o formulário atual abre o programa de e-mail do visitante (mailto).
- **Integrações BTCPay:** Nuvemshop e Loja Integrada não têm plugin oficial verificado — ligação por API, a avaliar caso a caso.
- **Sobre:** apresentação da equipa por definir.

## Deploy

- Repositório GitHub: `aceitebitcoincontact-maker/aceite-bitcoin-site`
- Vercel: projeto ligado ao repositório, equipa “grupo Aceite Bitcoin”. Cada push no `main` faz deploy automático.
- `vercel.json`: URLs limpos (ex.: `/parceiros` → `parceiros.html`) e cabeçalhos de segurança básicos.

## Desenvolvimento local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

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

**Sem erros — verificado:** todas as 20 páginas devolvem HTTP 200; todos os assets (CSS, JS, imagens) devolvem 200; URL inexistente devolve 404; sem etiquetas HTML por fechar, sem IDs duplicados, sem imagens sem `alt`, sem `href` vazios; CSS com chavetas e parênteses equilibrados; sem texto de placeholder (TODO/lorem); ortografia e gramática em pt-PT consistentes; páginas legais coerentes; glossário e FAQ corretos; formulário de contacto funciona (mailto); demonstração interativa funciona (simular/repor, som só após clique).

**Redesenho empresarial:** home de empresa (introdução editorial + faixa de factos + tabela de serviços + tipos de negócio + processo em lista de definições + chamada compacta à demonstração + faixa de parceiros + empresa e contacto); Sobre como página editorial (valores e situação atual em listas de definições); Produtos com serviços e materiais em tabelas; Vendas com introdução editorial, benefícios em lista de definições e faixa de contacto; Como funciona com processo e requisitos em listas de definições; Glossário em lista de definições; Casos sem fotografia de stock. Referências: BitLuso e BTCPay Server.
