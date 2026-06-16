# Site Pessoal — Lucas Brigido

Site profissional com CMS integrado (Keystatic). Design editorial financeiro — Astro + Tailwind + Keystatic.

---

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse em `http://localhost:4321`

O painel de administração fica em `http://localhost:4321/keystatic`

---

## Usar o painel (`/keystatic`)

Em desenvolvimento, o painel já funciona sem login — tudo é salvo localmente nos arquivos do projeto.

### Publicar / despublicar um artigo

1. Acesse `/keystatic` → **Artigos do Blog**
2. Abra o artigo desejado
3. Marque ou desmarque o campo **"Publicado"**
4. Clique em **Save**

Artigos com "Publicado" desmarcado são rascunhos — não aparecem no site em produção.

### Criar um novo artigo

1. `/keystatic` → **Artigos do Blog** → **Create entry**
2. Preencha Título (gera o slug automaticamente), Data, Categoria, Resumo
3. Escreva o conteúdo no editor rico
4. Marque **Publicado** quando estiver pronto
5. **Save**

### Editar o CV

1. `/keystatic` → **Currículo (CV)**
2. Edite os blocos: Resumo, Experiências, Formação, Competências, Idiomas, Liderança
3. Para trocar o PDF: campo **"Arquivo PDF do Currículo"** → faça upload do arquivo
4. **Save**

### Configurações do site (WhatsApp, e-mail, hero)

1. `/keystatic` → **Configurações do Site**
2. Edite os campos: WhatsApp, E-mail, LinkedIn, GitHub, Manchete, Subtítulo, Linha de Edição
3. **Save**

---

## Como a publicação funciona (produção)

Ao salvar no painel em produção:
1. Keystatic cria um commit no repositório GitHub
2. Vercel/Netlify detecta o novo commit e refaz o build automaticamente
3. O site atualiza em 1–2 minutos

O dono nunca precisa editar arquivos manualmente.

---

## Conectar GitHub + Keystatic Cloud (para produção)

1. Crie uma conta gratuita em [keystatic.cloud](https://keystatic.cloud)
2. Crie um novo projeto e conecte ao repositório GitHub deste site
3. No `keystatic.config.ts`, altere o `storage`:

```typescript
storage: {
  kind: 'github',
  repo: 'seu-usuario/seu-repositorio',
},
```

4. Configure as variáveis de ambiente no painel da Vercel/Netlify:

```
KEYSTATIC_GITHUB_CLIENT_ID=...
KEYSTATIC_GITHUB_CLIENT_SECRET=...
KEYSTATIC_SECRET=...
```

Os valores são gerados no painel do Keystatic Cloud.

---

## Deploy na Vercel

1. Faça push do projeto para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com) → **New Project** → importe o repositório
3. Build command: `npm run build`
4. Output directory: `dist`
5. Adicione as variáveis de ambiente do Keystatic Cloud
6. **Deploy**

A partir daí, todo push no GitHub e toda edição pelo painel geram um novo build automático.

---

## Estrutura de arquivos

```
src/
├── components/        # Masthead, Footer, ArticleCard, ProjectCard, Eyebrow, Byline, CTAButton
├── content/
│   ├── blog/          # Artigos (.mdoc com frontmatter)
│   ├── cv/            # Dados do CV (index.yaml)
│   ├── projects/      # Projetos (.yaml)
│   └── settings/      # Configurações do site (index.yaml)
├── layouts/           # BaseLayout
├── pages/             # Rotas do site
└── styles/            # global.css (Tailwind + Google Fonts)
keystatic.config.ts    # Schema do CMS
tailwind.config.mjs    # Design tokens (cores, fontes)
```

---

## Conteúdo a preencher

Pelo painel `/keystatic`, substitua todos os `// PREENCHER:`:

- [ ] **Settings**: WhatsApp, e-mail, LinkedIn, GitHub, manchete do hero, linha de edição
- [ ] **CV**: Resumo, experiências, formação, competências, idiomas, liderança e PDF
- [ ] **Projetos**: Adicione seus projetos reais
- [ ] **Artigos**: Publique seus artigos iniciais (substitua os de exemplo)
