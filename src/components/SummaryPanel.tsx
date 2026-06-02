import { useState } from 'react'
import { summary, formatMoney } from '../data'

const TONE_DOT: Record<string, string> = {
  neutral: 'bg-white/40',
  positive: 'bg-positive',
  negative: 'bg-negative',
}
const TONE_BAR: Record<string, string> = {
  neutral: 'bg-white/40',
  positive: 'bg-positive',
  negative: 'bg-negative',
}

function Segment({
  items,
  total,
}: {
  items: { label: string; value: number; tone: string }[]
  total: number
}) {
  return (
    <div className="flex h-2 w-full origin-left animate-[grow-x_900ms_ease-out_both] overflow-hidden rounded-full bg-white/5">
      {items.map((it, i) => (
        <div
          key={it.label}
          className={`${TONE_BAR[it.tone]} h-full ${i > 0 ? 'ml-0.5' : ''}`}
          style={{ width: `${(it.value / total) * 100}%` }}
        />
      ))}
    </div>
  )
}

function Block({
  title,
  total,
  items,
}: {
  title: string
  total: number
  items: { label: string; value: number; tone: string }[]
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-base font-semibold">{title}</span>
        <span className="text-base font-semibold">{formatMoney(total)}</span>
      </div>
      <div className="mt-3">
        <Segment items={items} total={total} />
      </div>
      <ul className="mt-4 space-y-3">
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-2 text-sm">
            <span className={`size-2 rounded-full ${TONE_DOT[it.tone]}`} />
            <span className="text-muted">{it.label}</span>
            <span className="ml-auto font-medium text-fg">{formatMoney(it.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SummaryPanel() {
  const [tab, setTab] = useState<'totals' | 'percent'>('totals')

  return (
    <aside className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Summary</h2>
        <div className="flex rounded-lg border border-border bg-canvas p-0.5 text-sm">
          {(['totals', 'percent'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1 capitalize transition ${
                tab === t ? 'bg-white/[0.08] text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-8">
        <Block title="Assets" total={summary.assets.total} items={summary.assets.items} />
        <Block title="Liabilities" total={summary.liabilities.total} items={summary.liabilities.items} />
      </div>

      <button className="mt-8 w-full text-center text-sm font-medium text-accent transition hover:text-accent-strong">
        Download CSV
      </button>
    </aside>
  )
}
