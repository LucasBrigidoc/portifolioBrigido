# Brief para o Claude Code — Site pessoal (CV + Portfólio + Blog editorial + Painel)

> Cole este documento inteiro no Claude Code como prompt inicial. Ele descreve **o quê** construir, **com que stack**, **com que design** e **com que painel de administração**. Os textos de conteúdo (bio, experiências, artigos) eu forneço depois — use placeholders claros marcados com `// PREENCHER:`.

---

## 0. Objetivo e público

Construir um site pessoal que funcione como **vitrine profissional para recrutadores de finanças** (investment analysis, M&A advisory, equity research). Em poucos segundos deve comunicar credibilidade técnica e seriedade, e dar acesso fácil a: currículo, contato e provas de trabalho (projetos e artigos).

**Requisito central:** o dono atualiza TODO o conteúdo (CV, projetos e artigos) por um **painel de administração no navegador, sem mexer em código** (ver seção 2).

Perfil do dono: estudante de Engenharia de Produção (UFC), foco em corporate finance, valuation e M&A. Diferencial editorial: usar a base de engenharia como ângulo único nos artigos.

**Prioridades, nesta ordem:** clareza e profissionalismo > edição sem código (painel) > performance/SEO > estética editorial > extras.

---

## 1. Stack e setup

- **Framework:** Astro.
- **CMS / painel:** **Keystatic** (`@keystatic/core` + `@keystatic/astro`), com o conteúdo versionado no próprio repositório (markdown/MDX para artigos; YAML/JSON para CV e projetos).
- **Modo de renderização:** as páginas públicas continuam **estáticas (prerendered)** para máxima velocidade; **apenas as rotas do painel Keystatic rodam sob demanda (server)**. Isso exige um adaptador de deploy (Vercel ou Netlify). Configure seguindo a documentação oficial atual do `@keystatic/astro` (não invente a config — siga o setup recomendado da versão instalada do Astro).
- **Autenticação do painel:** usar **GitHub como storage + Keystatic Cloud para login** (gratuito), de modo que, no site publicado, o dono faça login e as edições sejam gravadas como commits no repositório do GitHub. Em desenvolvimento, usar o modo `local`. `// PREENCHER:` repositório GitHub e projeto Keystatic Cloud.
- **Estilo:** Tailwind CSS, com os design tokens da seção 3 no `tailwind.config`.
- **Deploy:** Vercel ou Netlify (push no GitHub → build automático). Incluir `README.md` curto: como rodar (`npm install`, `npm run dev`), como acessar o painel local, e como publicar.
- **Acessibilidade e SEO desde o início:** HTML semântico, `<meta>`, Open Graph + Twitter cards (link bonito ao enviar a recrutador), `sitemap.xml`, favicon.

(Padrão é Astro + Keystatic. Não trocar sem pedido.)

---

## 2. Painel de administração (Keystatic) — gerenciar sem código

Criar uma área de administração acessível em **`/keystatic`** (linkada discretamente; não aparece no menu público). Pelo painel, o dono deve conseguir:

- **Artigos do blog:** criar, editar, **publicar/despublicar (rascunho)** e **apagar** — CRUD completo, com editor de texto rico (markdown/MDX), upload de imagem de capa, e os campos do frontmatter da seção 5.
- **CV / página Sobre:** editar todos os blocos (resumo, experiências, formação, competências, idiomas, liderança) e **trocar o arquivo do PDF** do currículo.
- **Projetos:** adicionar, editar, reordenar e remover projetos (título, categoria, descrição, tags, link, imagem).
- **Configurações do site:** número de WhatsApp, e-mail, URLs de LinkedIn/GitHub, textos do hero — tudo editável, nada hard-coded.

**Como a publicação funciona (deixar explicado no README):** ao salvar/publicar no painel, o Keystatic grava um commit no GitHub → Vercel/Netlify refaz o build → o site atualiza em segundos. O dono nunca edita arquivos manualmente.

### Modelo de conteúdo do Keystatic (definir em `keystatic.config.ts`)

- **Collection `articles`** (artigos, em `src/content/blog/`): campos `title`, `date`, `category` (enum: Finanças / Consultoria / Investimentos / Certificações & Resumos), `excerpt`, `cover` (imagem, opcional), `published` (boolean — em produção, ocultar não publicados), `body` (markdown/MDX).
- **Collection `projects`**: `title`, `category`, `description`, `tags` (lista), `link` (opcional), `image` (opcional), `order`.
- **Singleton `cv`**: `summary` (texto rico), `experience` (lista de {cargo, organização, período, descrição}), `education` (lista), `skills` (lista por grupo), `languages`, `leadership`, `pdf` (arquivo).
- **Singleton `settings`**: `whatsapp`, `email`, `linkedin`, `github`, `heroHeadline`, `heroDek`, `editionLine` (ex.: "FORTALEZA, CE • EDIÇÃO 2026").

---

## 3. Identidade visual — Design System

**Conceito:** "jornal financeiro sério com acabamento fintech". Referências: Wall Street Journal e InfoMoney (hierarquia tipográfica forte, fios finos, grid editorial, sobriedade) cruzadas com a limpeza e o azul-marinho de uma fintech moderna. Deve parecer **uma página de jornal financeiro premium**, nunca um "template de portfólio genérico".

### 3.1 Paleta (usar exatamente estes valores como tokens)

| Token | Hex | Uso |
|---|---|---|
| `paper` | `#FAF8F3` | fundo principal (off-white quente, sensação de papel) |
| `ink` | `#14181F` | texto principal (quase preto, levemente azulado) |
| `navy` | `#0A2540` | header, footer, seções de destaque, marca |
| `blue` | `#1F5AE0` | links e elementos interativos (azul fintech) |
| `blue-hover` | `#1745B0` | hover de links/botões |
| `rule` | `#DCD6C8` | fios e bordas finas sobre o papel |
| `muted` | `#5C6470` | metadados (datas, bylines, legendas) |
| `accent` | `#5B8DEF` | acento premium, **uso mínimo** (ex.: detalhe em selo/destaque) |

Regra: site claro (papel) por padrão; **header e footer em `navy` com texto claro** para criar contraste editorial. Dark mode é opcional (fase 2).

### 3.2 Tipografia (Google Fonts, gratuitas)

- **Manchetes / display:** `Libre Caslon Display` (look de jornal clássico, alto contraste).
- **Corpo de texto e artigos:** `Spectral` (serifada, ótima leitura longa, ar editorial).
- **UI, navegação, botões, labels:** `IBM Plex Sans` (institucional, sério).
- **Números, tickers, kickers e metadados:** `IBM Plex Mono` (toque de terminal/dados — detalhe fintech).

### 3.3 Princípios de layout

- Largura máxima de conteúdo ~1200px; coluna de leitura de artigo ~680px.
- **Fios finos (1px, cor `rule`)** separando seções — assinatura visual de jornal.
- **Kickers/eyebrows**: rótulos curtos em `IBM Plex Mono`, MAIÚSCULAS, `letter-spacing` amplo, em `blue` ou `muted` (ex.: `EQUITY RESEARCH`, `M&A`, `CCUFC`).
- **Drop cap** (capitular) no 1º parágrafo do hero e dos artigos.
- Hierarquia forte: manchetes grandes em serifa, deks menores, bylines com data.
- Espaço em branco generoso; nada de sombras pesadas ou gradientes chamativos.
- Microinterações **discretas**: underline animado em links (estilo jornal), fade-in suave ao rolar.
- 100% responsivo (mobile-first); tabelas e cards reorganizando bem no celular.

---

## 4. Estrutura do site (sitemap)

```
/                 Home (capa de jornal)
/sobre            CV / currículo completo + download do PDF
/projetos         Portfólio de projetos
/blog             Índice de artigos (com filtro por categoria)
/blog/[slug]      Página de artigo individual
/contato          Contato (WhatsApp, e-mail, LinkedIn, form opcional)
/keystatic        Painel de administração (privado, fora do menu público)
```

Navegação pública: **masthead fixo e fino** (nome à esquerda em Caslon, links em IBM Plex Sans à direita). No mobile, menu hambúrguer.

### Detalhe por página

**/ (Home — formato "capa")**
- Masthead com o nome em destaque, fio acima/abaixo e a "linha de edição" em mono (vinda de `settings.editionLine`).
- Hero como matéria de capa: manchete + dek (de `settings`), capitular, e 2 CTAs: **"Baixar CV (PDF)"** e **"Falar no WhatsApp"**.
- Faixa de "destaques" em mono: 3–4 métricas/credenciais. `// PREENCHER`
- "Projetos em destaque" (3 cards) → /projetos.
- "Últimos artigos" (3 últimos publicados) → /blog.
- Rodapé navy com contatos e redes (de `settings`).

**/sobre (CV)** — renderiza o singleton `cv`. Botão proeminente **"Baixar currículo (PDF)"** (arquivo do painel). Blocos: Experiência, Formação, Competências, Idiomas, Liderança. Duas colunas no desktop, uma no mobile. CTA de WhatsApp ao final.

**/projetos** — grid de cards estilo "matéria" (kicker + manchete + dek + tags), vindo da collection `projects`.

**/blog (índice)** — cabeçalho de "caderno"; filtro por **categoria** (Finanças, Consultoria, Investimentos, **Certificações & Resumos**); lista com kicker, manchete (link), dek, data e tempo de leitura. Mostrar apenas artigos com `published = true`.

**/blog/[slug] (artigo)** — kicker (categoria), manchete em Caslon, dek, byline + data + tempo de leitura, fio; corpo em `Spectral` (~680px) com capitular, bons estilos de `h2/h3`, citações, listas, **tabelas** e blocos de código/fórmulas; rodapé com tags, relacionados e CTA de contato.

**/contato** — botão grande de **WhatsApp** (`https://wa.me/<numero>` de `settings`), e-mail (mailto), LinkedIn; formulário opcional via Formspree (endpoint em variável de ambiente).

---

## 5. Requisitos funcionais (checklist de aceite)

- [ ] **Painel `/keystatic`** funcionando: login e edição de CV, projetos, artigos e settings sem tocar em código.
- [ ] **Artigos**: criar, editar, apagar e publicar/despublicar pelo painel; rascunhos não aparecem em produção.
- [ ] **CV editável** pelo painel + troca do arquivo `cv.pdf`; download funcionando.
- [ ] **Projetos** gerenciáveis (adicionar/editar/remover/reordenar) pelo painel.
- [ ] **WhatsApp** com `wa.me` abrindo conversa direta (número vindo de settings).
- [ ] **Blog em markdown/MDX** via content collection do Keystatic; filtro por categoria (incl. "Certificações & Resumos").
- [ ] **SEO/Open Graph** em todas as páginas + sitemap + favicon.
- [ ] **Responsivo** e acessível (contraste, teclado, alt text).
- [ ] Performance alta (Lighthouse > 90 em performance e a11y) nas páginas públicas estáticas.
- [ ] Design fiel à seção 3 (paleta, fontes e fios aplicados de verdade).
- [ ] Conteúdo placeholder marcado com `// PREENCHER:`.

---

## 6. Conteúdo que vou fornecer depois (deixe placeholders)

- Bio / resumo profissional (curto e longo).
- Experiências, formação e competências.
- 3–6 projetos (título, descrição, stack/tags, link).
- Número de WhatsApp, e-mail, URLs de LinkedIn/GitHub.
- Arquivo `cv.pdf`.
- Repositório GitHub + acesso ao Keystatic Cloud (para o painel publicado).
- 2–3 artigos iniciais (1 finanças, 1 consultoria, 1 resumo de certificação) para testar os layouts.

---

## 7. Entregáveis esperados do Claude Code

1. Projeto Astro + Keystatic completo, rodando com `npm run dev` (com painel local).
2. `keystatic.config.ts` com as collections e singletons da seção 2.
3. Tokens de design no Tailwind conforme seção 3.
4. As rotas da seção 4 com componentes reutilizáveis (Masthead, Footer, ArticleCard, Eyebrow, Byline, CTAButton) consumindo o conteúdo do Keystatic.
5. 1–2 artigos + 1 CV + 2 projetos de exemplo já cadastrados para demonstrar os templates e o painel.
6. `README.md` com: rodar localmente, usar o painel (`/keystatic`), publicar/despublicar artigo, conectar GitHub + Keystatic Cloud, e deploy na Vercel/Netlify.
