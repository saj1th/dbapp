import {
  SquaresFour,
  Stack,
  CreditCard,
  ChartBar,
  ChartPie,
  MapTrifold,
  CalendarDots,
  Target,
  TrendUp,
  ThumbsUp,
  MagnifyingGlass,
  Bell,
  Gear,
  SidebarSimple,
  SignOut,
  type Icon,
} from '@phosphor-icons/react'
import { useNavigate } from '@tanstack/react-router'
import { logout } from '../auth'

type NavItem = { label: string; icon: Icon; active?: boolean }

const NAV: NavItem[] = [
  { label: 'Dashboard', icon: SquaresFour },
  { label: 'Accounts', icon: Stack, active: true },
  { label: 'Transactions', icon: CreditCard },
  { label: 'Cash Flow', icon: ChartBar },
  { label: 'Reports', icon: ChartPie },
  { label: 'Budget', icon: MapTrifold },
  { label: 'Recurring', icon: CalendarDots },
  { label: 'Goals', icon: Target },
  { label: 'Investments', icon: TrendUp },
  { label: 'Advice', icon: ThumbsUp },
]

function IconButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="grid size-8 place-items-center rounded-md text-muted transition hover:bg-white/5 hover:text-fg">
      {children}
    </button>
  )
}

export function Sidebar() {
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate({ to: '/login' })
  }

  return (
    <aside className="flex w-64 shrink-0 flex-col bg-sidebar">
      {/* brand + quick actions */}
      <div className="flex items-center gap-2 px-4 py-4">
        <div className="grid size-8 place-items-center rounded-lg bg-accent/15 text-accent">
          <span className="text-lg">✦</span>
        </div>
        <div className="ml-auto flex items-center gap-0.5">
          <IconButton>
            <MagnifyingGlass size={17} />
          </IconButton>
          <IconButton>
            <Bell size={17} />
          </IconButton>
          <IconButton>
            <Gear size={17} />
          </IconButton>
          <IconButton>
            <SidebarSimple size={17} />
          </IconButton>
        </div>
      </div>

      {/* nav */}
      <nav className="flex-1 space-y-1 px-3 py-2">
        {NAV.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.label}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                item.active
                  ? 'bg-white/[0.06] font-medium text-fg'
                  : 'text-muted hover:bg-white/[0.03] hover:text-fg'
              }`}
            >
              <Icon size={18} className={item.active ? 'text-accent' : ''} />
              {item.label}
            </a>
          )
        })}
      </nav>

      {/* footer */}
      <div className="space-y-3 px-4 py-4">
        <div className="group flex items-center gap-2 rounded-lg border border-border bg-surface px-2 py-2">
          <div className="grid size-7 place-items-center rounded-full bg-white/10 text-xs font-semibold">M</div>
          <span className="text-sm">Mike</span>
          <button
            onClick={handleLogout}
            title="Sign out"
            className="ml-auto grid size-7 place-items-center rounded-md text-faint transition hover:bg-white/5 hover:text-fg"
          >
            <SignOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  )
}
