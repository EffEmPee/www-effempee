Site pessoal — definição do projeto
2 de dez. de 2026 · @Felipe
Resumo
Especificação fechada do MVP, pronta para implementação. É um site pessoal único que funciona como apresentação, blog, caderno de notas e currículo. Ele é feito em Astro com Keystatic, conteúdo em Markdoc, hospedagem na Vercel, tema claro com destaque terracota, e é escrito em português, com as traduções já previstas na estrutura de pastas.
Tema
Decisão
Objetivo
Falar com a comunidade e os amigos e documentar o que aprendo (técnico ou não)
Home
Apresentação curta, posts mais recentes e links para as seções
Público
Varia de post para post; nenhum público fixo
Idioma
Português agora; traduções no futuro, isoladas por subpasta (pt-br/, en/)
Formatos
Posts longos, notas curtas/TIL, notas de leitura, links comentados, textos pessoais
Nomenclatura
Rotas, seções e campos em inglês (Blog, About, Projects, Now); o texto do site segue em português
Currículo
Página /about no estilo da Devon Zuegel, com versão para impressão (salvar como PDF pelo navegador)
Projetos
Fase 2
Cor
Terracota #B53C0A, com accent-strong e accent-soft
Tipografia
Fraunces nos títulos, IBM Plex Sans no corpo, IBM Plex Mono nos detalhes
Stack
Astro + Keystatic (modo local), conteúdo em Markdoc
Deploy
Vercel, com URL configurável por SITE_URL
Analytics
Umami self-hosted (Vercel + Neon), carregado só em produção
Publicação
Rascunhos e posts com data futura ficam fora do site; deploy diário via GitHub Actions publica os agendados
Foto
Placeholder em src/assets/home/, substituído depois
Newsletter e comentários
Fase 2; o /rss.xml cobre o MVP
1. Estrutura de páginas e seções
No MVP são quatro páginas principais. Todo o conteúdo escrito vive numa coleção só (posts), e o campo type separa post longo, nota, leitura, link e texto pessoal (post, note, reading, link, personal). Assim, um formato novo vira uma opção no campo, e não uma seção nova. Rotas, nomes de seção e campos ficam em inglês. O texto do site continua em português. Cada idioma tem sua subpasta de conteúdo (ver seção 4).
Página
Rota
Seções
Fase
Home
/
Apresentação curta (foto + 2–3 frases), linha "Now", 5 posts recentes, links para as seções
MVP
Blog
/blog
Lista agrupada por ano (data em mono + título + tipo), filtro por tipo, nuvem de tags
MVP
Post
/blog/[slug]
Título, data, tipo, tempo de leitura, tags, conteúdo, links para anterior/próximo
MVP
About
/about
Bio, o que faço hoje, experiência, formação, habilidades por categoria e contato; CSS de impressão para salvar em PDF
MVP
Tag
/tags/[tag]
Posts com aquela tag
MVP
Type
/blog/type/[type]
A mesma lista, filtrada (ex.: /blog/type/note)
MVP
RSS feed
/rss.xml
Todos os posts
MVP
404
—
Mensagem curta + links
MVP
Projects
/projects e /projects/[slug]
Lista no estilo do Will Crichton; página por projeto com contexto e decisões
Depois
Now
/now
O que estou fazendo/estudando neste mês
Depois
Uses
/uses
Setup, ferramentas, editor
Depois
English
/en/blog/[slug]
Tradução dos posts, com o mesmo slug do original
Depois
Navegação: nome/logo à esquerda; Blog, About e (depois) Projects à direita. O rodapé tem RSS, GitHub, LinkedIn e e-mail.
Home, de cima para baixo:
1.  Foto pequena + "Oi, eu sou o Felipe" + 2–3 frases sobre o que você faz e o que a pessoa vai encontrar ali
2.  Uma linha "Now" (ex.: "estudando Go e escrevendo sobre front-end"), editável no Keystatic
3.  "Posts recentes": 5 itens com data, título e tipo; o link "ver todos" leva a /blog
4.  Bloco de links: About, Blog, RSS, redes
Mapa do site
A home leva ao Blog e ao About. Tudo que está no bloco tracejado só entra depois do MVP.
2. Direção visual
Fundo claro e levemente quente, texto quase preto e uma única cor de destaque terracota, usada com economia: links, marcadores e detalhes. A personalidade vem da cor e da fonte dos títulos. O layout continua simples, numa coluna única.
Paleta
Token
Hex
Uso
Contraste no fundo
bg
#FAF8F5
Fundo da página
—
surface
#F1EDE6
Blocos de código, citações, destaques
—
border
#E4DED4
Divisórias, bordas
—
text
#1C1B19
Texto principal
16,2:1
muted
#6B665E
Datas, metadados, legendas
5,4:1
accent
#B53C0A
Links, sublinhados, marcador do tipo
5,5:1 (5,0:1 no surface)
accent-strong
#9A3412
Hover e links visitados
6,9:1
accent-soft
#FBE3D6
Seleção de texto, marca-texto
decorativo
A cor de destaque está definida: terracota. Todas as combinações de texto passam no WCAG AA (4,5:1). O accent não deve ser usado em texto sobre accent-soft.
Tipografia
Papel
Fonte sugerida
Alternativa
Onde
Títulos
Fraunces (serifada variável, com um toque "suave" que dá personalidade)
Instrument Serif
Nome na home, títulos de página e de post, h2/h3
Corpo
IBM Plex Sans
Geist
Texto corrido, navegação
Detalhe
IBM Plex Mono
Geist Mono
Datas, tags, tipo do post, código
• Corpo com 18 px, altura de linha de 1,65 e coluna de 65–70 caracteres (cerca de 680 px)
• Escala de títulos com razão 1,25; h1 dos posts em Fraunces, peso médio, nunca em negrito pesado
• Fontes hospedadas no próprio site via Fontsource: @fontsource-variable/fraunces (eixos wght e SOFT), @fontsource/ibm-plex-sans (400, 400 itálico, 500, 600) e @fontsource/ibm-plex-mono (400)
Layout e detalhes
• Coluna única centralizada, muito espaço em branco e nada de cards com sombra
• Lista do blog no estilo da Huyen: data em mono e muted à esquerda, título à direita, tipo como etiqueta pequena
• Links sublinhados na cor accent, com sublinhado mais grosso no hover
• Um detalhe de assinatura, como um marcador terracota antes dos títulos ou um sublinhado ondulado no nome da home
Tom
Primeira pessoa, como uma conversa entre colegas: português informal, mas cuidadoso, frases curtas e nada de jargão de marketing. A microcópia segue a mesma linha ("Posts recentes", "ver todos →", "Isso aqui é uma nota curta, não um tutorial"). Nos textos pessoais, dá para ser mais solto. Nos técnicos, é melhor ir direto ao ponto.
3. Funcionalidades priorizadas
O MVP é o mínimo para publicar o primeiro texto e mostrar o currículo: um site 100% estático, com o Keystatic rodando só no seu computador. O resto entra por ordem de valor, uma coisa de cada vez.
MVP
#
Funcionalidade
Detalhe
1
Coleção posts no Keystatic
Campos title, date, type, summary, tags, externalUrl, draft; conteúdo em Markdoc; uma subpasta por idioma
2
Home
Apresentação, foto, linha "Now" e 5 posts recentes
3
Blog
Agrupado por ano, com filtro por tipo e página por tag
4
Página de post
Tipografia caprichada, tempo de leitura, Shiki, âncoras nos títulos, anterior/próximo entre posts publicados
5
About
Singleton completo (bio, foco atual, experiência, formação, habilidades, contato) e CSS de impressão
6
Regra de publicação
draft: false e date ≤ hoje (fuso de São Paulo) em todas as listagens, rotas de post, anterior/próximo e RSS
7
Deploy agendado
Workflow diário no GitHub Actions que aciona o deploy hook da Vercel (DEPLOY_HOOK_URL)
8
RSS, sitemap e SEO básico
/rss.xml, sitemap, title, description e imagem OG padrão, tudo a partir de SITE_URL
9
Analytics
Umami self-hosted; script só em produção, configurado por variáveis de ambiente
10
Acessibilidade e responsivo
Contraste AA, foco visível, HTML semântico, bom no celular
11
Keystatic em modo local
Painel /keystatic só no npm run dev; produção 100% estática
12
Deploy na Vercel
Build estático, preview por branch, variáveis documentadas em .env.example
13
i18n preparado
Config de i18n do Astro (pt-br como padrão, sem prefixo; en reservado) e pasta en/ criada; nenhuma rota /en ainda
Depois (em ordem sugerida)
#
Funcionalidade
Detalhe
1
Projects
Lista e página por projeto, nova coleção projects no Keystatic
2
Keystatic em modo GitHub
Escrever pelo navegador ou pelo celular; exige adapter da Vercel e rotas sob demanda
3
Busca
Pagefind: índice estático, sem servidor
4
Imagem OG por post
Gerada no build com o título do post
5
Séries
Agrupa posts em sequência (ex.: uma série sobre aprender Go)
6
/now e /uses
Páginas simples, cada uma um singleton
7
Traduções para inglês
Rotas /en/blog/[slug], link "ler em inglês" e hreflang entre as versões
8
Newsletter
Envio a partir do RSS (ex.: Buttondown)
9
Comentários
Giscus (via GitHub Discussions), só nos posts técnicos
10
PDF do currículo gerado no build
No MVP, o PDF sai da impressão do navegador
11
Backlinks entre notas
"Mencionado em", estilo jardim digital
Newsletter e comentários ficam para a fase 2. No MVP, o /rss.xml atende quem quer acompanhar o site.
4. Especificação técnica do MVP
Esta seção é o contrato de implementação: o MVP está pronto quando todos os critérios da seção 5 passarem. As versões abaixo são as atuais em dezembro de 2026.
Stack e inicialização
Pacote
Papel
Versão de referência
astro
Framework e build estático
7.4
@keystatic/core + @keystatic/astro
CMS em modo local
0.6 / 6.0 (suporta Astro 5 a 7)
@astrojs/markdoc
Renderiza o conteúdo .mdoc
2.1 (exige Astro 7.4+)
@astrojs/react
Necessário para o painel do Keystatic
7.1
@astrojs/rss e @astrojs/sitemap
Feed e sitemap
4.0 / 3.7
Fontsource (3 pacotes)
Fontes auto-hospedadas
5.3
npm create astro@latest site-pessoal -- --template minimal
cd site-pessoal
npx astro add react markdoc sitemap
npm i @keystatic/core @keystatic/astro @astrojs/rss \
  @fontsource-variable/fraunces @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono
npm i -D @astrojs/check typescript
Árvore de pastas
site-pessoal/
├── .github/workflows/
│   └── scheduled-deploy.yml      # deploy diário para publicar posts agendados
├── public/
│   ├── favicon.svg
│   └── og-default.png            # imagem OG padrão
├── src/
│   ├── assets/
│   │   ├── home/avatar.svg       # placeholder usado pela Home e pelo About
│   │   └── about/                # uploads futuros do About pelo Keystatic
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── PostList.astro        # lista agrupada por ano (data mono + título + tipo)
│   │   ├── TypeFilter.astro
│   │   ├── FormattedDate.astro
│   │   └── markdoc/Heading.astro # títulos com âncora
│   ├── content/
│   │   ├── home.yaml             # singleton home
│   │   ├── about.mdoc            # singleton about (frontmatter + bio)
│   │   └── posts/
│   │       ├── pt-br/ola-mundo.mdoc
│   │       └── en/.gitkeep       # traduções (fase 2), mesmo slug do original
│   ├── layouts/
│   │   ├── BaseLayout.astro      # head, SEO, fontes, Umami
│   │   └── PostLayout.astro
│   ├── lib/
│   │   ├── posts.ts              # isPublished, getPublishedPosts, postSlug, postLang
│   │   ├── site.ts               # nome, descrição, navegação, redes
│   │   └── slugify.ts            # slug de tags
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── 404.astro
│   │   ├── rss.xml.ts
│   │   ├── blog/index.astro
│   │   ├── blog/[slug].astro
│   │   ├── blog/type/[type].astro
│   │   └── tags/[tag].astro
│   ├── styles/global.css         # tokens, tipografia, @media print
│   └── content.config.ts
├── astro.config.mjs
├── keystatic.config.ts
├── markdoc.config.mjs            # Shiki + títulos com âncora
├── .env.example
└── package.json
Configuração
O site é 100% estático. A integração do Keystatic injeta rotas sob demanda (/keystatic e /api/keystatic), por isso ela só entra no astro dev: assim o build de produção não gera nenhuma função. Se o astro dev reclamar de adapter ausente, adicione @astrojs/vercel como adapter, sem mudar output.
// astro.config.mjs
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';

const isDev = process.argv.includes('dev');
// Lê .env, .env.local e .env.[mode], além das variáveis injetadas pela Vercel
const env = loadEnv(isDev ? 'development' : 'production', process.cwd(), '');

export default defineConfig({
  site: env.SITE_URL || 'http://localhost:4321',
  output: 'static',
  i18n: {
    locales: ['pt-br', 'en'],
    defaultLocale: 'pt-br',
    routing: { prefixDefaultLocale: false }, // /blog/... e, na fase 2, /en/blog/...
  },
  integrations: [
    react(), // só para o painel do Keystatic; nenhuma página pública usa React
    markdoc(),
    sitemap(),
    ...(isDev ? [keystatic()] : []),
  ],
});
Variável
Onde
Uso
SITE_URL
Vercel + .env
URL canônica (sitemap, RSS, OG); fallback http://localhost:4321
PUBLIC_UMAMI_SCRIPT_URL
Vercel
URL do script.js da instância Umami
PUBLIC_UMAMI_WEBSITE_ID
Vercel
ID do site no Umami
PUBLIC_SITE_DOMAIN
Vercel
Valor de data-domains; impede que previews e localhost contem visitas
DEPLOY_HOOK_URL
Secret do GitHub Actions
Deploy hook da Vercel acionado pelo workflow agendado; nunca vai no .env
# .env.example — copie para .env e preencha. Na Vercel, cadastre as mesmas chaves.

# URL canônica do site, sem barra no fim.
# Sem valor, o build usa http://localhost:4321
SITE_URL=https://seudominio.com

# Umami self-hosted (Vercel + Neon). O script só é incluído em produção
# e só quando SCRIPT_URL e WEBSITE_ID estiverem preenchidos.
PUBLIC_UMAMI_SCRIPT_URL=https://umami.seudominio.com/script.js
PUBLIC_UMAMI_WEBSITE_ID=00000000-0000-0000-0000-000000000000
# Domínio(s) que podem enviar eventos, separados por vírgula
PUBLIC_SITE_DOMAIN=seudominio.com

# DEPLOY_HOOK_URL não fica aqui: cadastre como secret no GitHub
# (Settings → Secrets and variables → Actions).
Conteúdo e isolamento por idioma
O idioma de um post vem da subpasta, não de um campo no frontmatter. Um arquivo só pode estar numa pasta, então pasta e idioma nunca se contradizem. Uma tradução usa o mesmo slug na outra pasta, e é isso que liga as duas versões. No Astro, o idioma é o primeiro segmento do id da entrada (postLang), e o slug da URL é o resto (postSlug).
No Keystatic
Arquivo
id no Astro
URL
Blog (pt-br) → "Olá, mundo"
src/content/posts/pt-br/ola-mundo.mdoc
pt-br/ola-mundo
/blog/ola-mundo
Blog (en) → "Hello, world"
src/content/posts/en/ola-mundo.mdoc
en/ola-mundo
/en/blog/ola-mundo (fase 2)
Home
src/content/home.yaml
home
/
About / CV
src/content/about.mdoc
about
/about
// keystatic.config.ts
import { config, collection, singleton, fields } from '@keystatic/core';

// Mesmo schema para os dois idiomas; o idioma vem da pasta.
const postSchema = {
  title: fields.slug({
    name: { label: 'Title', validation: { isRequired: true } },
    slug: { label: 'Slug', description: 'Vira a URL: /blog/<slug>' },
  }),
  date: fields.date({
    label: 'Date',
    description: 'Data futura = post agendado; só aparece no site a partir desse dia.',
    defaultValue: { kind: 'today' },
    validation: { isRequired: true },
  }),
  type: fields.select({
    label: 'Type',
    options: [
      { label: 'Post', value: 'post' },
      { label: 'Note / TIL', value: 'note' },
      { label: 'Reading', value: 'reading' },
      { label: 'Link', value: 'link' },
      { label: 'Personal', value: 'personal' },
    ],
    defaultValue: 'post',
  }),
  summary: fields.text({ label: 'Summary', multiline: true }),
  tags: fields.array(fields.text({ label: 'Tag' }), {
    label: 'Tags',
    itemLabel: (p) => p.value,
  }),
  externalUrl: fields.url({ label: 'External URL', description: 'Só para o tipo Link.' }),
  draft: fields.checkbox({ label: 'Draft', defaultValue: true }),
  content: fields.markdoc({ label: 'Content' }),
};

export default config({
  // Fase 2: { kind: 'github', repo: 'usuario/repo' }
  storage: { kind: 'local' },
  ui: {
    brand: { name: 'Felipe' },
    navigation: { Content: ['posts', 'postsEn'], Pages: ['home', 'about'] },
  },
  collections: {
    posts: collection({
      label: 'Blog (pt-br)',
      slugField: 'title',
      path: 'src/content/posts/pt-br/*',
      entryLayout: 'content',
      format: { contentField: 'content' },
      columns: ['title', 'date'],
      schema: postSchema,
    }),
    // Pronta para a fase 2; posts em inglês ainda não geram rotas.
    postsEn: collection({
      label: 'Blog (en)',
      slugField: 'title',
      path: 'src/content/posts/en/*',
      entryLayout: 'content',
      format: { contentField: 'content' },
      columns: ['title', 'date'],
      schema: postSchema,
    }),
  },
  singletons: {
    // Sem barra no fim → src/content/home.yaml
    home: singleton({
      label: 'Home',
      path: 'src/content/home',
      schema: {
        intro: fields.text({ label: 'Intro', multiline: true }),
        now: fields.text({ label: 'Now' }),
        photo: fields.image({
          label: 'Photo',
          directory: 'src/assets/home',
          publicPath: '../assets/home/',
        }),
      },
    }),
    // Com contentField → src/content/about.mdoc (frontmatter + bio)
    about: singleton({
      label: 'About / CV',
      path: 'src/content/about',
      entryLayout: 'content',
      format: { contentField: 'bio' },
      schema: {
        photo: fields.image({
          label: 'Photo',
          directory: 'src/assets/about',
          publicPath: '../assets/about/',
        }),
        currentFocus: fields.text({ label: 'Current focus', multiline: true }),
        experience: fields.array(
          fields.object({
            company: fields.text({ label: 'Company', validation: { isRequired: true } }),
            role: fields.text({ label: 'Role', validation: { isRequired: true } }),
            location: fields.text({ label: 'Location' }),
            start: fields.text({ label: 'Start' }),
            end: fields.text({ label: 'End', description: 'Vazio = atual' }),
            description: fields.text({ label: 'Description', multiline: true }),
          }),
          { label: 'Experience', itemLabel: (p) => `${p.fields.role.value} · ${p.fields.company.value}` }
        ),
        education: fields.array(
          fields.object({
            institution: fields.text({ label: 'Institution', validation: { isRequired: true } }),
            degree: fields.text({ label: 'Degree / course' }),
            start: fields.text({ label: 'Start' }),
            end: fields.text({ label: 'End' }),
          }),
          { label: 'Education', itemLabel: (p) => p.fields.institution.value }
        ),
        skills: fields.array(
          fields.object({
            category: fields.text({ label: 'Category' }),
            items: fields.array(fields.text({ label: 'Skill' }), {
              label: 'Skills',
              itemLabel: (p) => p.value,
            }),
          }),
          { label: 'Skills', itemLabel: (p) => p.fields.category.value }
        ),
        contact: fields.object(
          {
            email: fields.text({ label: 'E-mail' }),
            github: fields.url({ label: 'GitHub' }),
            linkedin: fields.url({ label: 'LinkedIn' }),
            x: fields.url({ label: 'X' }),
          },
          { label: 'Contact' }
        ),
        bio: fields.markdoc({ label: 'Bio' }),
      },
    }),
  },
});
// src/content.config.ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // id = '<idioma>/<slug>', ex.: 'pt-br/ola-mundo'
  loader: glob({ base: './src/content/posts', pattern: '{pt-br,en}/*.mdoc' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z.enum(['post', 'note', 'reading', 'link', 'personal']).default('post'),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    externalUrl: z.url().nullish(),
    draft: z.boolean().default(false),
  }),
});

const home = defineCollection({
  loader: glob({ base: './src/content', pattern: 'home.yaml' }),
  schema: ({ image }) =>
    z.object({
      intro: z.string(),
      now: z.string().optional(),
      photo: image().optional(),
    }),
});

const about = defineCollection({
  loader: glob({ base: './src/content', pattern: 'about.mdoc' }),
  schema: ({ image }) =>
    z.object({
      photo: image().optional(),
      currentFocus: z.string().optional(),
      experience: z.array(z.object({
        company: z.string(), role: z.string(), location: z.string().optional(),
        start: z.string().optional(), end: z.string().optional(),
        description: z.string().optional(),
      })).default([]),
      education: z.array(z.object({
        institution: z.string(), degree: z.string().optional(),
        start: z.string().optional(), end: z.string().optional(),
      })).default([]),
      skills: z.array(z.object({
        category: z.string(), items: z.array(z.string()).default([]),
      })).default([]),
      contact: z.object({
        email: z.string().optional(), github: z.url().nullish(),
        linkedin: z.url().nullish(), x: z.url().nullish(),
      }).default({}),
    }),
});

export const collections = { posts, home, about };
O placeholder fica em src/assets/home/avatar.svg, e tanto o home.yaml quanto o about.mdoc apontam para ele com photo: ../assets/home/avatar.svg. Quando a foto for trocada pelo Keystatic, cada singleton grava na sua própria pasta (home/ ou about/), sem conflito de nome.
Regra de publicação e agendamento
Um post está publicado quando draft é false e date é menor ou igual a hoje no fuso de São Paulo. A regra fica num único helper, e nenhuma página chama getCollection('posts') diretamente. Isso vale para /, /blog, /tags/[tag], /blog/type/[type], anterior/próximo e /rss.xml. Vale também para o getStaticPaths de /blog/[slug]: posts não publicados nem chegam a ganhar página. Como o site é estático, "hoje" é o dia do build. Por isso o deploy diário é o que publica os posts agendados.
// src/lib/posts.ts
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Lang = 'pt-br' | 'en';

const TIME_ZONE = 'America/Sao_Paulo';

/** Hoje como 'YYYY-MM-DD' no fuso de São Paulo (en-CA formata assim). */
const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date());

/** 'pt-br/ola-mundo' → 'pt-br' */
export const postLang = (post: Post) => post.id.split('/')[0] as Lang;

/** 'pt-br/ola-mundo' → 'ola-mundo' */
export const postSlug = (post: Post) => post.id.split('/').slice(1).join('/');

/** A única regra de publicação do site. */
export const isPublished = (post: Post) =>
  !post.data.draft && post.data.date.toISOString().slice(0, 10) <= today();

/** Posts publicados de um idioma, do mais novo para o mais antigo. */
export async function getPublishedPosts(lang: Lang = 'pt-br'): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    (post) => postLang(post) === lang && isPublished(post),
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Anterior/próximo calculados só entre posts publicados. */
export function getAdjacent(posts: Post[], current: Post) {
  const i = posts.findIndex((p) => p.id === current.id);
  return { newer: posts[i - 1], older: posts[i + 1] };
}
A data salva pelo Keystatic (2026-12-02) vira meia-noite UTC no z.coerce.date(). Comparar a parte YYYY-MM-DD com o "hoje" de São Paulo evita que o post apareça às 21h do dia anterior.
# .github/workflows/scheduled-deploy.yml
name: Scheduled deploy

on:
  schedule:
    - cron: '10 3 * * *' # todo dia às 00:10 em São Paulo (03:10 UTC)
  workflow_dispatch: # botão "Run workflow" para disparar na mão

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Acionar o deploy hook da Vercel
        env:
          DEPLOY_HOOK_URL: ${{ secrets.DEPLOY_HOOK_URL }}
        run: |
          if [ -z "$DEPLOY_HOOK_URL" ]; then
            echo "::error::Secret DEPLOY_HOOK_URL não configurada"
            exit 1
          fi
          curl --fail --silent --show-error -X POST "$DEPLOY_HOOK_URL"
O deploy hook é criado na Vercel em Settings → Git → Deploy Hooks, apontando para a branch de produção. O agendador do GitHub pode atrasar alguns minutos nos horários de pico, e um post agendado aparece no primeiro deploy do dia dele.
Layout, estilos e analytics
O BaseLayout.astro concentra fontes, SEO e o script do Umami. O script só entra no HTML quando o build é de produção e as duas variáveis obrigatórias existem. Em npm run dev e em builds sem Umami configurado, nada é carregado. As variáveis PUBLIC_* são embutidas no HTML durante o build.
---
// src/layouts/BaseLayout.astro
import '@fontsource-variable/fraunces/soft.css'; // eixos wght + SOFT
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/400-italic.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '../styles/global.css';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import { SITE } from '../lib/site';

interface Props {
  title?: string;
  description?: string;
  image?: string;
}

const { title, description = SITE.description, image = '/og-default.png' } = Astro.props;
const pageTitle = title ? `${title} · ${SITE.name}` : SITE.name;
const canonical = new URL(Astro.url.pathname, Astro.site);
const ogImage = new URL(image, Astro.site);

const {
  PUBLIC_UMAMI_SCRIPT_URL,
  PUBLIC_UMAMI_WEBSITE_ID,
  PUBLIC_SITE_DOMAIN,
} = import.meta.env;
const loadUmami =
  import.meta.env.PROD && PUBLIC_UMAMI_SCRIPT_URL && PUBLIC_UMAMI_WEBSITE_ID;
---

<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{pageTitle}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="alternate" type="application/rss+xml" title={SITE.name} href="/rss.xml" />
    <meta property="og:title" content={pageTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={ogImage} />
    <meta property="og:url" content={canonical} />
    {loadUmami && (
      <script
        is:inline
        defer
        src={PUBLIC_UMAMI_SCRIPT_URL}
        data-website-id={PUBLIC_UMAMI_WEBSITE_ID}
        data-domains={PUBLIC_SITE_DOMAIN}
      ></script>
    )}
  </head>
  <body>
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo"><slot /></main>
    <Footer />
  </body>
</html>
/* src/styles/global.css — tokens (só tema claro) */
:root {
  color-scheme: light;
  --bg: #faf8f5;
  --surface: #f1ede6;
  --border: #e4ded4;
  --text: #1c1b19;
  --muted: #6b665e;
  --accent: #b53c0a;
  --accent-strong: #9a3412;
  --accent-soft: #fbe3d6;
  --font-display: 'Fraunces Variable', Georgia, serif;
  --font-body: 'IBM Plex Sans', system-ui, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, monospace;
  --measure: 42.5rem; /* ~680 px */
}

body {
  background: var(--bg);
  color: var(--text);
  font: 400 1.125rem/1.65 var(--font-body);
}

h1, h2, h3 {
  font-family: var(--font-display);
  font-weight: 500;
  font-variation-settings: 'SOFT' 50;
}

a { color: var(--accent); text-underline-offset: 0.2em; }
a:hover { color: var(--accent-strong); text-decoration-thickness: 2px; }
::selection { background: var(--accent-soft); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
No /about, o CSS de impressão fica na própria página, num <style is:global>, e por isso não afeta as outras rotas. Header e Footer usam as classes .site-header e .site-footer.
@media print {
  .site-header,
  .site-footer,
  .skip-link { display: none; }
  body { background: #fff; color: #000; font-size: 11pt; }
  a { color: inherit; text-decoration: none; }
  .cv-section { break-inside: avoid; }
  @page { margin: 16mm; }
}
// markdoc.config.mjs — destaque de código e títulos com âncora
import { defineMarkdocConfig, component, nodes } from '@astrojs/markdoc/config';
import shiki from '@astrojs/markdoc/shiki';

export default defineMarkdocConfig({
  extends: [shiki({ theme: 'github-light' })],
  nodes: {
    heading: {
      ...nodes.heading, // mantém os ids gerados pelo Astro
      render: component('./src/components/markdoc/Heading.astro'),
    },
  },
});
5. Critérios de aceite
O MVP está entregue quando todos os itens abaixo passam. Tudo que está na tabela "Depois" da seção 3 fica fora do escopo.
Build e Keystatic
[ ] npm run build e npm run check terminam sem erros
[ ] O build de produção não tem rotas sob demanda, e /keystatic não existe em dist/
[ ] Em npm run dev, /keystatic abre, e um post criado pelo painel é gravado em src/content/posts/pt-br/<slug>.mdoc
[ ] Editar Home e About pelo painel grava em src/content/home.yaml e src/content/about.mdoc
[ ] Nenhuma página pública carrega JavaScript de React
Publicação
[ ] Um post com draft: true não aparece em /, /blog, /blog/type/[type], /tags/[tag], anterior/próximo, /rss.xml nem no sitemap, e não tem página própria
[ ] Um post com data de amanhã se comporta igual ao rascunho; com a data de hoje (São Paulo), ele aparece
[ ] Um arquivo em posts/en/ com o mesmo slug de um post em pt-br/ não quebra o build nem aparece no site
[ ] Tags com acento ou espaço geram URLs slugificadas (ex.: "Front-end Avançado" vira /tags/front-end-avancado)
Configuração e deploy
[ ] Sem SITE_URL, canonical, sitemap e RSS usam http://localhost:4321; com a variável, usam o valor dela
[ ] Em dev, ou sem as variáveis do Umami, o HTML não tem o script; no build de produção com as variáveis, ele tem o script com data-website-id e data-domains
[ ] O .env.example documenta todas as variáveis da tabela de configuração
[ ] "Run workflow" no GitHub Actions dispara um deploy na Vercel, e sem a secret o job falha com mensagem clara
Visual e acessibilidade
[ ] Tokens, fontes e tamanhos seguem a seção 2, sem tema escuro
[ ] Todo texto passa no contraste AA, o foco é visível e há link "Pular para o conteúdo"
[ ] Imprimir /about (Ctrl+P → Salvar como PDF) esconde header e footer e não quebra blocos no meio
[ ] O placeholder de src/assets/home/avatar.svg aparece na Home e no About