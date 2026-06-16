import { config, collection, singleton, fields, component, NotEditable } from '@keystatic/core'

// ─── Component blocks compartilhados entre coleções ──────────────────────────

const documentComponentBlocks = {
  callout: component({
    label: 'Callout — Caixa de Destaque',
    preview: ({ fields: f }) => {
      const palette: Record<string, { border: string; bg: string }> = {
        info:    { border: '#1F5AE0', bg: '#eff6ff' },
        warning: { border: '#d97706', bg: '#fffbeb' },
        success: { border: '#16a34a', bg: '#f0fdf4' },
        danger:  { border: '#dc2626', bg: '#fef2f2' },
        neutral: { border: '#9ca3af', bg: '#f9fafb' },
      }
      const { border, bg } = palette[f.variant.value] ?? palette.info
      return (
        <div style={{
          borderLeft: `4px solid ${border}`,
          background: bg,
          padding: '12px 16px',
          borderRadius: '0 6px 6px 0',
          fontSize: '14px',
          lineHeight: 1.5,
        }}>
          {f.title.value && (
            <strong style={{ display: 'block', marginBottom: '4px', fontWeight: 600 }}>
              {f.title.value}
            </strong>
          )}
          <div>{f.content.element}</div>
        </div>
      )
    },
    schema: {
      variant: fields.select({
        label: 'Variante',
        options: [
          { label: 'Info (azul)', value: 'info' },
          { label: 'Aviso (amarelo)', value: 'warning' },
          { label: 'Positivo (verde)', value: 'success' },
          { label: 'Negativo / Risco (vermelho)', value: 'danger' },
          { label: 'Neutro (cinza)', value: 'neutral' },
        ],
        defaultValue: 'info',
      }),
      title: fields.text({ label: 'Título (opcional)' }),
      content: fields.child({
        kind: 'block',
        placeholder: 'Conteúdo do callout...',
        formatting: 'inherit',
        links: 'inherit',
      }),
    },
  }),

  highlight: component({
    label: 'Marca-texto Colorido',
    chromeless: true,
    preview: ({ fields: f }) => {
      const bg: Record<string, string> = {
        yellow: '#fef08a',
        green:  '#bbf7d0',
        blue:   '#bfdbfe',
        red:    '#fecaca',
        orange: '#fed7aa',
      }
      return (
        <mark style={{
          background: bg[f.color.value] ?? bg.yellow,
          padding: '1px 3px',
          borderRadius: '2px',
          color: 'inherit',
        }}>
          {f.content.element}
        </mark>
      )
    },
    schema: {
      color: fields.select({
        label: 'Cor do Destaque',
        options: [
          { label: 'Amarelo', value: 'yellow' },
          { label: 'Verde', value: 'green' },
          { label: 'Azul', value: 'blue' },
          { label: 'Vermelho', value: 'red' },
          { label: 'Laranja', value: 'orange' },
        ],
        defaultValue: 'yellow',
      }),
      content: fields.child({
        kind: 'inline',
        placeholder: 'Texto destacado...',
        formatting: { inlineMarks: 'inherit' },
      }),
    },
  }),

  metricsGrid: component({
    label: 'Grade de Métricas Financeiras',
    preview: ({ fields: f }) => (
      <NotEditable>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
          gap: '8px',
          padding: '12px',
          background: '#f8fafc',
          borderRadius: '8px',
        }}>
          {f.metrics.elements.map((m, i) => (
            <div key={i} style={{
              background: 'white',
              border: '1px solid #e2e8f0',
              padding: '10px 12px',
              borderRadius: '6px',
            }}>
              <div style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {m.fields.label.value || 'Indicador'}
              </div>
              <div style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a', marginTop: '2px' }}>
                {m.fields.value.value || '—'}
              </div>
              {m.fields.change.value && (
                <div style={{
                  fontSize: '11px',
                  marginTop: '2px',
                  color: m.fields.changeType.value === 'up'   ? '#16a34a' :
                         m.fields.changeType.value === 'down' ? '#dc2626' : '#64748b',
                }}>
                  {m.fields.changeType.value === 'up' ? '↑' : m.fields.changeType.value === 'down' ? '↓' : '→'}{' '}
                  {m.fields.change.value}
                </div>
              )}
            </div>
          ))}
        </div>
      </NotEditable>
    ),
    schema: {
      metrics: fields.array(
        fields.object({
          label:      fields.text({ label: 'Indicador (ex: ROE, Margem EBITDA)' }),
          value:      fields.text({ label: 'Valor (ex: 15,3%, R$ 2,1 B)' }),
          change:     fields.text({ label: 'Variação (ex: +2,1 p.p., +300 M)' }),
          changeType: fields.select({
            label: 'Direção',
            options: [
              { label: 'Subiu ↑ (verde)',    value: 'up' },
              { label: 'Caiu ↓ (vermelho)',  value: 'down' },
              { label: 'Estável → (cinza)',   value: 'neutral' },
            ],
            defaultValue: 'neutral',
          }),
        }),
        {
          label: 'Métricas',
          itemLabel: (props) => props.fields.label.value || 'Métrica',
        }
      ),
    },
  }),
}

// ─── Layout de colunas disponíveis no documento ───────────────────────────────
// [1,1] = 50/50 | [1,2] = 1/3+2/3 | [2,1] = 2/3+1/3 | [1,1,1] = três iguais
const documentLayouts = [[1, 1], [1, 2], [2, 1], [1, 1, 1]] as const

// ─── Config ───────────────────────────────────────────────────────────────────

export default config({
  storage: {
    kind: 'local',
  },

  ui: {
    brand: { name: 'Portfólio — Painel' },
  },

  collections: {
    // ─── Blog editorial geral ───────────────────────────────────────────────
    articles: collection({
      label: 'Artigos do Blog',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'body' },
      schema: {
        title: fields.slug({ name: { label: 'Título' } }),
        date: fields.date({ label: 'Data de Publicação' }),
        category: fields.select({
          label: 'Categoria',
          options: [
            { label: 'Finanças', value: 'financas' },
            { label: 'Consultoria', value: 'consultoria' },
            { label: 'Investimentos', value: 'investimentos' },
            { label: 'Certificações & Resumos', value: 'certificacoes' },
          ],
          defaultValue: 'financas',
        }),
        excerpt: fields.text({
          label: 'Resumo (aparece na listagem)',
          multiline: true,
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: 'Imagem de Capa (opcional)',
          directory: 'public/images/blog',
          publicPath: '/images/blog/',
        }),
        published: fields.checkbox({
          label: 'Publicado (rascunhos não aparecem em produção)',
          defaultValue: false,
        }),
        body: fields.document({
          label: 'Conteúdo do Artigo',
          formatting: true,
          dividers: true,
          links: true,
          images: { directory: 'public/images/blog', publicPath: '/images/blog/' },
          tables: true,
          layouts: documentLayouts,
          componentBlocks: documentComponentBlocks,
        }),
        attachments: fields.array(
          fields.object({
            label: fields.text({ label: 'Nome do arquivo', validation: { isRequired: true } }),
            description: fields.text({ label: 'Descrição (opcional)' }),
            file: fields.file({
              label: 'Arquivo (xlsx, pptx, pdf, csv…)',
              directory: 'public/files/attachments',
              publicPath: '/files/attachments/',
            }),
          }),
          { label: 'Arquivos para Download / Visualização', itemLabel: (props) => props.fields.label.value || 'Arquivo' }
        ),
      },
    }),

    // ─── Séries de análise (mega-artigo / pasta de empresa) ─────────────────
    series: collection({
      label: 'Séries de Análise',
      slugField: 'title',
      path: 'src/content/series/*',
      format: { contentField: 'body' },
      schema: {
        title: fields.slug({ name: { label: 'Nome da Série / Empresa' } }),
        ticker: fields.text({
          label: 'Ticker (ex: PETR4, VALE3)',
          description: 'Código de negociação na bolsa. Deixe em branco se não for uma empresa listada.',
        }),
        sector: fields.text({ label: 'Setor / Indústria' }),
        category: fields.select({
          label: 'Tipo de Análise',
          options: [
            { label: 'Empresa Listada (B3)', value: 'b3' },
            { label: 'Empresa Privada', value: 'privada' },
            { label: 'Setor / Indústria', value: 'setor' },
            { label: 'Macro / Cenário', value: 'macro' },
          ],
          defaultValue: 'b3',
        }),
        description: fields.text({
          label: 'Descrição curta (aparece na listagem)',
          multiline: true,
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: 'Imagem de Capa',
          directory: 'public/images/series',
          publicPath: '/images/series/',
        }),
        published: fields.checkbox({
          label: 'Publicado',
          defaultValue: true,
        }),
        attachments: fields.array(
          fields.object({
            label: fields.text({ label: 'Nome do arquivo', validation: { isRequired: true } }),
            description: fields.text({ label: 'Descrição (opcional)' }),
            file: fields.file({
              label: 'Arquivo (xlsx, pptx, pdf, csv…)',
              directory: 'public/files/attachments',
              publicPath: '/files/attachments/',
            }),
          }),
          { label: 'Arquivos para Download / Visualização', itemLabel: (props) => props.fields.label.value || 'Arquivo' }
        ),
        body: fields.document({
          label: 'Artigo Principal (visão geral da empresa)',
          formatting: true,
          dividers: true,
          links: true,
          images: { directory: 'public/images/series', publicPath: '/images/series/' },
          tables: true,
          layouts: documentLayouts,
          componentBlocks: documentComponentBlocks,
        }),
      },
    }),

    // ─── Subartigos das séries (análises periódicas) ─────────────────────────
    subArticles: collection({
      label: 'Subartigos (Análises Periódicas)',
      slugField: 'title',
      path: 'src/content/sub-articles/*',
      format: { contentField: 'body' },
      schema: {
        title: fields.slug({ name: { label: 'Título do Subartigo' } }),
        series: fields.relationship({
          label: 'Série / Empresa',
          description: 'Selecione a série à qual este subartigo pertence.',
          collection: 'series',
          validation: { isRequired: true },
        }),
        date: fields.date({ label: 'Data de Publicação' }),
        type: fields.select({
          label: 'Tipo de Análise',
          options: [
            { label: 'Resultado Trimestral', value: 'resultado-trimestral' },
            { label: 'Resultado Anual', value: 'resultado-anual' },
            { label: 'Atualização de Valuation', value: 'valuation' },
            { label: 'Evento Relevante', value: 'evento' },
            { label: 'Nota Rápida', value: 'nota' },
            { label: 'Outro', value: 'outro' },
          ],
          defaultValue: 'resultado-trimestral',
        }),
        excerpt: fields.text({
          label: 'Resumo',
          multiline: true,
          validation: { isRequired: true },
        }),
        published: fields.checkbox({
          label: 'Publicado',
          defaultValue: true,
        }),
        attachments: fields.array(
          fields.object({
            label: fields.text({ label: 'Nome do arquivo', validation: { isRequired: true } }),
            description: fields.text({ label: 'Descrição (opcional)' }),
            file: fields.file({
              label: 'Arquivo (xlsx, pptx, pdf, csv…)',
              directory: 'public/files/attachments',
              publicPath: '/files/attachments/',
            }),
          }),
          { label: 'Arquivos para Download / Visualização', itemLabel: (props) => props.fields.label.value || 'Arquivo' }
        ),
        body: fields.document({
          label: 'Conteúdo',
          formatting: true,
          dividers: true,
          links: true,
          images: { directory: 'public/images/series', publicPath: '/images/series/' },
          tables: true,
          layouts: documentLayouts,
          componentBlocks: documentComponentBlocks,
        }),
      },
    }),

    // ─── Pastas de Projetos ──────────────────────────────────────────────────
    projectFolders: collection({
      label: 'Pastas de Projetos',
      slugField: 'name',
      path: 'src/content/project-folders/*',
      schema: {
        name: fields.slug({ name: { label: 'Nome da Pasta' } }),
        description: fields.text({
          label: 'Descrição da pasta (aparece no topo da seção)',
          multiline: true,
        }),
        order: fields.number({ label: 'Ordem (menor = primeiro)' }),
      },
    }),

    // ─── Projetos ────────────────────────────────────────────────────────────
    projects: collection({
      label: 'Projetos',
      slugField: 'title',
      path: 'src/content/projects/*',
      schema: {
        title: fields.slug({ name: { label: 'Título do Projeto' } }),
        folder: fields.relationship({
          label: 'Pasta',
          description: 'Pasta onde este projeto ficará agrupado na página /projetos.',
          collection: 'projectFolders',
        }),
        category: fields.text({ label: 'Categoria / Badge (ex: Valuation, M&A)' }),
        description: fields.text({
          label: 'Descrição',
          multiline: true,
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value || 'Tag',
        }),
        link: fields.url({ label: 'Link (opcional)' }),
        image: fields.image({
          label: 'Imagem (opcional)',
          directory: 'public/images/projects',
          publicPath: '/images/projects/',
        }),
        order: fields.number({ label: 'Ordem de exibição (menor = primeiro)' }),
        body: fields.document({
          label: 'Detalhamento do Projeto (conteúdo rico)',
          description: 'Opcional. Use para descrever metodologia, resultados, contexto, etc.',
          formatting: true,
          dividers: true,
          links: true,
          images: { directory: 'public/images/projects', publicPath: '/images/projects/' },
          tables: true,
          layouts: documentLayouts,
          componentBlocks: documentComponentBlocks,
        }),
        attachments: fields.array(
          fields.object({
            label: fields.text({ label: 'Nome do arquivo', validation: { isRequired: true } }),
            description: fields.text({ label: 'Descrição (opcional)' }),
            file: fields.file({
              label: 'Arquivo (xlsx, pptx, pdf, csv…)',
              directory: 'public/files/attachments',
              publicPath: '/files/attachments/',
            }),
          }),
          { label: 'Arquivos para Download / Visualização', itemLabel: (props) => props.fields.label.value || 'Arquivo' }
        ),
      },
    }),
  },

  singletons: {
    cv: singleton({
      label: 'Currículo (CV)',
      path: 'src/content/cv/index',
      schema: {
        summary: fields.text({
          label: 'Resumo Profissional',
          multiline: true,
          validation: { isRequired: true },
        }),
        experience: fields.array(
          fields.object({
            organization: fields.text({ label: 'Empresa / Organização', validation: { isRequired: true } }),
            period: fields.text({ label: 'Período total (ex: Fev 2025 – Presente)' }),
            logo: fields.image({
              label: 'Logo da Empresa',
              description: 'PNG transparente recomendado, 200×200px.',
              directory: 'public/images/companies',
              publicPath: '/images/companies/',
            }),
            companyLinkedin: fields.url({
              label: 'LinkedIn da Empresa (opcional)',
            }),
            positions: fields.array(
              fields.object({
                role: fields.text({ label: 'Cargo', validation: { isRequired: true } }),
                startDate: fields.text({ label: 'Início (ex: Mar 2025)' }),
                current: fields.checkbox({ label: 'Cargo atual (exibe "Atualmente")', defaultValue: false }),
                endDate: fields.text({ label: 'Término (ex: Fev 2026) — deixe vazio se for cargo atual' }),
                routine: fields.document({
                  label: 'Rotina / Atividades',
                  formatting: true,
                  links: true,
                  componentBlocks: documentComponentBlocks,
                }),
                results: fields.document({
                  label: 'Resultados',
                  formatting: true,
                  links: true,
                  componentBlocks: documentComponentBlocks,
                }),
              }),
              {
                label: 'Cargos (do mais recente para o mais antigo)',
                itemLabel: (props) => props.fields.role.value || 'Cargo',
              }
            ),
            images: fields.array(
              fields.image({
                label: 'Imagem',
                directory: 'public/images/companies',
                publicPath: '/images/companies/',
              }),
              {
                label: 'Galeria de Imagens (opcional)',
                itemLabel: () => 'Imagem',
              }
            ),
            projectLink: fields.relationship({
              label: 'Pasta de projetos relacionada',
              description: 'Selecione a pasta de projetos que se relaciona a esta experiência.',
              collection: 'projectFolders',
            }),
          }),
          {
            label: 'Experiências',
            itemLabel: (props) => props.fields.organization.value || 'Empresa',
          }
        ),
        certifications: fields.array(
          fields.object({
            name: fields.text({ label: 'Nome do Curso / Certificação', validation: { isRequired: true } }),
            issuer: fields.text({ label: 'Emissor / Plataforma' }),
            year: fields.text({ label: 'Ano / Período' }),
            credential: fields.url({ label: 'Link do certificado (opcional)' }),
            description: fields.text({ label: 'Descrição (opcional)', multiline: true }),
          }),
          {
            label: 'Cursos & Certificações',
            itemLabel: (props) => props.fields.name.value || 'Certificação',
          }
        ),
        education: fields.array(
          fields.object({
            degree: fields.text({ label: 'Curso / Grau', validation: { isRequired: true } }),
            institution: fields.text({ label: 'Instituição', validation: { isRequired: true } }),
            period: fields.text({ label: 'Período' }),
          }),
          {
            label: 'Formação Acadêmica',
            itemLabel: (props) => `${props.fields.degree.value} — ${props.fields.institution.value}`,
          }
        ),
        skills: fields.array(
          fields.object({
            group: fields.text({ label: 'Grupo (ex: Valuation, Programação)' }),
            items: fields.text({ label: 'Itens (separados por vírgula)' }),
          }),
          {
            label: 'Competências',
            itemLabel: (props) => props.fields.group.value || 'Grupo',
          }
        ),
        languages: fields.array(
          fields.object({
            language: fields.text({ label: 'Idioma' }),
            level: fields.text({ label: 'Nível (ex: Avançado, Nativo)' }),
          }),
          {
            label: 'Idiomas',
            itemLabel: (props) => props.fields.language.value || 'Idioma',
          }
        ),
        leadership: fields.text({
          label: 'Liderança e Atividades Extracurriculares',
          multiline: true,
        }),
        pdf: fields.file({
          label: 'Arquivo PDF do Currículo',
          directory: 'public/files',
          publicPath: '/files/',
        }),
        availability: fields.object({
          visible: fields.checkbox({
            label: 'Exibir bloco de disponibilidade no site',
            defaultValue: true,
          }),
          seeking: fields.text({
            label: 'Buscando (ex: Estágio, CLT, Freelance)',
          }),
          hours: fields.text({
            label: 'Horas semanais (ex: 30h semanais)',
          }),
          schedule: fields.text({
            label: 'Horário disponível (ex: Manhã e tarde)',
          }),
          note: fields.text({
            label: 'Observação adicional (opcional)',
            multiline: true,
          }),
        }, { label: 'Disponibilidade' }),
      },
    }),

    settings: singleton({
      label: 'Configurações do Site',
      path: 'src/content/settings/index',
      schema: {
        whatsapp: fields.text({
          label: 'WhatsApp (só números, ex: 5585999999999)',
          description: 'Usado no link wa.me/...',
        }),
        email: fields.text({ label: 'E-mail de contato' }),
        linkedin: fields.url({ label: 'URL do LinkedIn' }),
        heroHeadline: fields.text({
          label: 'Manchete do Hero (frase principal da home)',
          validation: { isRequired: true },
        }),
        heroDek: fields.text({
          label: 'Subtítulo / Dek do Hero',
          multiline: true,
        }),
        editionLine: fields.text({
          label: 'Linha de Edição (ex: FORTALEZA, CE • EDIÇÃO 2026)',
        }),
      },
    }),
  },
})
