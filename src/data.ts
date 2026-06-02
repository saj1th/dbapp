export type AccountRow = {
  name: string
  sub?: string
  value: number
  updated: string
  icon: 'cash' | 'gem'
}

export type AccountGroup = {
  name: string
  total: number
  changeAbs: number
  changePct?: number
  defaultOpen: boolean
  accounts: AccountRow[]
}

export const netWorth = {
  total: 1945500,
  monthChangeTotal: 1980500,
  series: [
    { label: 'Jun 1', value: -20000 },
    { label: '', value: 240000 },
    { label: '', value: 520000 },
    { label: '', value: 810000 },
    { label: '', value: 1120000 },
    { label: '', value: 1450000 },
    { label: '', value: 1720000 },
    { label: 'Jun 2', value: 1945500 },
  ],
}

export const groups: AccountGroup[] = [
  {
    name: 'Credit Cards',
    total: 35000,
    changeAbs: 0,
    changePct: 0,
    defaultOpen: false,
    accounts: [
      { name: 'Sapphire Reserve', sub: 'Credit Card', value: 35000, updated: '2 hours ago', icon: 'cash' },
    ],
  },
  {
    name: 'Cash',
    total: 500000,
    changeAbs: 500000,
    defaultOpen: true,
    accounts: [
      { name: 'Cash', sub: 'Cash Management', value: 500000, updated: '4 minutes ago', icon: 'cash' },
    ],
  },
  {
    name: 'Valuables',
    total: 1480500,
    changeAbs: 1480500,
    defaultOpen: true,
    accounts: [
      { name: 'Jewelry', value: 1480500, updated: 'Just now', icon: 'gem' },
    ],
  },
]

export const summary = {
  assets: {
    total: 1980500,
    items: [
      { label: 'Valuables', value: 1480500, tone: 'neutral' as const },
      { label: 'Cash', value: 500000, tone: 'positive' as const },
    ],
  },
  liabilities: {
    total: 35000,
    items: [{ label: 'Credit Cards', value: 35000, tone: 'negative' as const }],
  },
}

export function formatMoney(value: number, opts: { cents?: boolean } = {}): string {
  const sign = value < 0 ? '-' : ''
  return (
    sign +
    '$' +
    Math.abs(value).toLocaleString('en-US', {
      minimumFractionDigits: opts.cents === false ? 0 : 2,
      maximumFractionDigits: opts.cents === false ? 0 : 2,
    })
  )
}

export function formatCompact(value: number): string {
  const abs = Math.abs(value)
  const sign = value < 0 ? '-' : ''
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2).replace(/\.00$/, '')}M`
  if (abs >= 1_000) return `${sign}$${Math.round(abs / 1_000)}K`
  return `${sign}$${abs}`
}
