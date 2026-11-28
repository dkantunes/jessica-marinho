# Landing page · Jéssica Marinho | Marketing Digital & Estratégia

Landing page de alta conversão para os serviços de tráfego pago, social media, SEO e gestão de e-commerce de Jéssica Marinho. Todos os contatos levam ao WhatsApp (com mensagem pronta) ou ao Instagram.

## Tecnologias

- **Next.js 16** (App Router) com **TypeScript**, exportado como site estático (pasta `out/`)
- **Tailwind CSS 4** com os tokens da paleta da marca em `src/app/globals.css`
- **Motion** (Framer Motion) para animações, respeitando a preferência do sistema por menos movimento
- **Radix UI Dialog** para os modais dos pacotes e o menu mobile (foco preso no modal, ESC, clique fora, retorno do foco)
- **Lucide** para ícones de interface; WhatsApp e Instagram vêm do Simple Icons
- Fontes **Fraunces** (títulos) e **Instrument Sans** (textos), hospedadas no próprio projeto
- Componentes do **21st.dev**: *Magnetic Button* (botões principais) e *Vertical How It Works Timeline* (base da seção "Como funciona")

## Rodar no computador

Requisito: Node.js 20.9 ou mais recente.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Para gerar a versão final e conferir localmente:

```bash
npm run build     # gera a pasta out/
npm run preview   # serve a pasta out/ em http://localhost:3000
```

## Onde editar

| O que mudar | Arquivo |
| --- | --- |
| WhatsApp, Instagram, mensagens automáticas do WhatsApp, título e descrição para o Google | `src/config/site.ts` |
| Foto da seção "Sobre" | coloque a imagem em `public/images/` e preencha `photo` em `src/config/site.ts` (ex.: `"/images/jessica-marinho.jpg"`, de preferência vertical 4:5) |
| Os 10 pacotes (nome, chamada, descrição, serviços, categorias) | `src/content/packages.ts` |
| Seção de resultados (números em destaque, prints e legendas) | `src/content/results.ts` e imagens em `public/images/resultados/` |
| Textos de cada seção | `src/components/sections/` |
| Cores e escala tipográfica | `src/app/globals.css` |
| Imagem de compartilhamento (WhatsApp, Instagram, Facebook) | `public/og.jpg` (1200 × 630) |
| Logotipo (cabeçalho e menu) e selo circular (rodapé e composição do topo) | `public/images/logo-jessica-marinho.webp` e `public/images/selo-jessica-marinho.webp` (as versões .png ficam como arquivo-fonte) |
| Ícone da aba do navegador | `src/app/icon.png` e `src/app/apple-icon.png` |

## Publicar

### GitHub Pages (configurado neste projeto)

Site no ar: **https://dkantunes.github.io/jessica-marinho/**

O arquivo `.github/workflows/deploy.yml` publica o site automaticamente a cada envio para a branch `main`: ele gera o site estático e o coloca na branch `gh-pages`, que é a fonte do GitHub Pages. Não é preciso rodar nada no computador: edite, envie (commit/push) e, em cerca de 2 minutos, o site atualizado está no ar. Para acompanhar, abra a aba *Actions* do repositório.

- Endereço, caminho, SEO e imagem de compartilhamento são ajustados sozinhos.
- **Domínio próprio:**
  1. Em *Settings → Secrets and variables → Actions → Variables*, crie a variável `CUSTOM_DOMAIN` com o domínio (ex.: `www.jessicamarinho.com.br`).
  2. Em *Settings → Pages*, informe o mesmo domínio e configure o DNS conforme as instruções do GitHub.
  3. Rode a publicação de novo (aba *Actions* → *Publicar no GitHub Pages* → *Run workflow*).

### Alternativas

- **Vercel:** importe o repositório em vercel.com; não é preciso configurar nada. Com domínio próprio, defina `NEXT_PUBLIC_SITE_URL`.
- **Netlify:** comando de build `npm run build`, pasta de publicação `out`.
- **Hospedagem tradicional (Hostinger, Locaweb etc.):** crie `.env.local` com `NEXT_PUBLIC_SITE_URL=https://www.seudominio.com.br`, rode `npm install` e `npm run build` e envie o conteúdo da pasta `out/` para a pasta pública (geralmente `public_html`).

### Depois de publicar

- Cadastre o site no Google Search Console e envie o sitemap (`/sitemap.xml`).
- Teste a imagem de compartilhamento colando o link em uma conversa do WhatsApp.

## O que já está implementado

- Header fixo com transição ao rolar, item ativo destacado e menu mobile em painel
- Hero com composição editorial inspirada no planejamento de feed, animada na entrada
- Seção de resultados reais com números em destaque e prints do painel de vendas ampliáveis (setas do teclado navegam entre eles)
- 10 pacotes com filtro por serviço; cada card abre seu próprio modal (bottom sheet no celular)
- Botão "Tenho interesse neste pacote" abre o WhatsApp com o nome do pacote na mensagem
- Selo de acompanhamento semanal, seção de processo, sobre (com espaço para foto) e CTA final
- Botão flutuante de WhatsApp com tooltip, exibido após a primeira dobra
- SEO técnico: title, description, canonical, Open Graph, Twitter Card, JSON-LD (Person + Service), sitemap, robots, favicon, HTML semântico e hierarquia de títulos
- Acessibilidade: link "Pular para o conteúdo", navegação completa por teclado, foco visível, contraste revisado, `prefers-reduced-motion`
- Performance: página 100% estática, fontes locais com preload, sem imagens pesadas na primeira dobra

## Estrutura

```
src/
  app/            layout, página, estilos globais, sitemap, robots, ícones
  components/
    layout/       header, footer, logo
    sections/     hero, proposta, serviços (cards + modal), processo, sobre, CTA final
    ui/           botões, magnetic button (21st.dev), reveal, categorias, WhatsApp flutuante
    icons/        ícones de WhatsApp e Instagram
  config/site.ts  contatos, mensagens e dados gerais
  content/        dados dos pacotes
  fonts/          arquivos de fonte
public/           og.jpg e pasta images/ (para a foto)
```
