import { DocumentRenderer } from '@keystatic/core/renderer'
import type { DocumentElement } from '@keystatic/core'
import type { ReactNode } from 'react'

interface Props {
  document: DocumentElement[]
  noDrop?: boolean
}

function Callout({ variant, title, content }: { variant: string; title: string; content: ReactNode }) {
  return (
    <div className={`callout callout-${variant}`}>
      {title && <p className="callout-title">{title}</p>}
      <div>{content}</div>
    </div>
  )
}

function Highlight({ color, content }: { color: string; content: ReactNode }) {
  return <mark className={`highlight-${color}`}>{content}</mark>
}

function MetricsGrid({ metrics }: {
  metrics: ReadonlyArray<{
    label: string
    value: string
    change: string
    changeType: string
  }>
}) {
  return (
    <div className="metrics-grid">
      {metrics?.map((m, i) => (
        <div key={i} className="metric-card">
          <div className="metric-label">{m.label}</div>
          <div className="metric-value">{m.value}</div>
          {m.change && (
            <div className={`metric-change metric-change-${m.changeType}`}>
              {m.changeType === 'up' ? '↑' : m.changeType === 'down' ? '↓' : '→'} {m.change}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default function ArticleBody({ document, noDrop }: Props) {
  return (
    <div className={`article-body${noDrop ? '' : ' drop-cap'}`}>
      <DocumentRenderer
        document={document}
        renderers={{
          block: {
            layout: ({ layout, children }) => (
              <div
                className="content-layout"
                style={{ gridTemplateColumns: layout.map((n) => `${n}fr`).join(' ') }}
              >
                {children.map((child, i) => (
                  <div key={i} className="content-layout-area">{child}</div>
                ))}
              </div>
            ),
          },
        }}
        componentBlocks={{
          callout: Callout as any,
          highlight: Highlight as any,
          metricsGrid: MetricsGrid as any,
        }}
      />
    </div>
  )
}
