import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { CaretDown, ArrowUpRight, Info } from '@phosphor-icons/react'
import { netWorth, formatMoney, formatCompact } from '../data'

function Select({ label }: { label: string }) {
  return (
    <button className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-fg transition hover:bg-surface-2">
      {label}
      <CaretDown size={15} className="text-muted" />
    </button>
  )
}

export function NetWorthCard() {
  return (
    <section className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted">
            Net Worth <Info size={12} />
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-semibold tracking-tight">{formatMoney(netWorth.total)}</span>
            <span className="flex items-center gap-1 text-sm font-medium text-positive">
              <ArrowUpRight size={16} />
              {formatMoney(netWorth.monthChangeTotal)}
            </span>
            <span className="text-sm text-muted">1 month change</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Select label="Net worth performance" />
          <Select label="1 month" />
        </div>
      </div>

      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={netWorth.series} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
            <defs>
              <linearGradient id="nwFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--color-border)" vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--color-faint)', fontSize: 12 }}
              interval="preserveStartEnd"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={56}
              tick={{ fill: 'var(--color-faint)', fontSize: 12 }}
              tickFormatter={(v: number) => formatCompact(v)}
              ticks={[-650000, 0, 650000, 1300000, 1950000]}
              domain={[-650000, 1950000]}
            />
            <Tooltip
              cursor={{ stroke: 'var(--color-border-strong)' }}
              contentStyle={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border-strong)',
                borderRadius: 10,
                color: 'var(--color-fg)',
                fontSize: 12,
              }}
              formatter={(value) => [formatMoney(Number(value)), 'Net worth']}
            />
            <Area
              type="linear"
              dataKey="value"
              stroke="var(--color-accent)"
              strokeWidth={2.5}
              fill="url(#nwFill)"
              dot={false}
              isAnimationActive
              animationBegin={150}
              animationDuration={1200}
              animationEasing="ease-out"
              activeDot={{ r: 4, fill: 'var(--color-accent)', stroke: 'var(--color-shell)', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
