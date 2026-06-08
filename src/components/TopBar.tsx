import { ArrowsClockwise, Plus } from '@phosphor-icons/react'

export function TopBar() {
  return (
    <header className="flex items-center gap-4 px-8 pt-7 pb-4">
      <h1 className="text-2xl font-semibold tracking-tight">Accounts</h1>
      <div className="ml-auto flex items-center gap-3">
        <button className="flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-sm font-medium text-fg transition hover:bg-surface-2">
          <ArrowsClockwise size={15} />
          Refresh all
        </button>
        <button className="flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-on-accent shadow-[0_1px_0_0_#ffffff20_inset] transition hover:bg-accent-strong">
          <Plus size={16} />
          Add account
        </button>
      </div>
    </header>
  )
}
