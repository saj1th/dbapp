import { useState } from 'react'
import { CaretDown, CaretRight, ArrowUpRight, CurrencyDollar, Diamond } from '@phosphor-icons/react'
import { groups, formatMoney, type AccountGroup, type AccountRow } from '../data'

function RowIcon({ icon }: { icon: AccountRow['icon'] }) {
  return (
    <div className="grid size-9 shrink-0 place-items-center rounded-full bg-white/[0.06] text-muted">
      {icon === 'gem' ? <Diamond size={16} className="text-accent" /> : <CurrencyDollar size={16} />}
    </div>
  )
}

function Group({ group }: { group: AccountGroup }) {
  const [open, setOpen] = useState(group.defaultOpen)
  const positive = group.changeAbs > 0

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-white/[0.02]"
      >
        {open ? (
          <CaretDown size={18} className="text-muted" />
        ) : (
          <CaretRight size={18} className="text-muted" />
        )}
        <span className="text-base font-semibold">{group.name}</span>
        {positive ? (
          <span className="flex items-center gap-1 text-sm font-medium text-positive">
            <ArrowUpRight size={15} />
            {formatMoney(group.changeAbs)}
          </span>
        ) : (
          <span className="text-sm text-muted">
            {formatMoney(group.changeAbs)} ({group.changePct ?? 0}%)
          </span>
        )}
        <span className="text-sm text-muted">1 month change</span>
        <span className="ml-auto text-base font-semibold">{formatMoney(group.total)}</span>
      </button>

      {open && (
        <div className="border-t border-border">
          {group.accounts.map((acct) => (
            <div key={acct.name} className="flex items-center gap-3 px-5 py-3.5">
              <RowIcon icon={acct.icon} />
              <div>
                <div className="text-sm font-medium text-fg">{acct.name}</div>
                {acct.sub && <div className="text-xs text-muted">{acct.sub}</div>}
              </div>
              <div className="ml-auto text-right">
                <div className="text-sm font-medium text-fg">{formatMoney(acct.value)}</div>
                <div className="text-xs text-faint">{acct.updated}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function AccountGroups() {
  return (
    <div className="space-y-4">
      {groups.map((g) => (
        <Group key={g.name} group={g} />
      ))}
    </div>
  )
}
