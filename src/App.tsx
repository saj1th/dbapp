import { Bell } from '@phosphor-icons/react'
import { CanvasTexture } from './components/CanvasTexture'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { NetWorthCard } from './components/NetWorthCard'
import { AccountGroups } from './components/AccountGroups'
import { SummaryPanel } from './components/SummaryPanel'
import { ThemeToggle } from './components/ThemeToggle'

function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-shell text-fg">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        {/* global utility bar (sits on the dark shell, above the panel) */}
        <div className="flex items-center justify-end gap-3 px-6 py-2.5">
          <ThemeToggle />
          <button className="grid size-8 place-items-center rounded-md text-muted transition hover:bg-white/5 hover:text-fg">
            <Bell size={17} />
          </button>
        </div>

        <main className="relative flex-1 overflow-y-auto rounded-tl-2xl border-l border-t border-border bg-canvas">
          {/* Pixel-dot mountain canvas texture, pinned to the viewport, behind content */}
          <CanvasTexture className="sticky top-0 -mb-[100vh] h-screen w-full" />
          <div className="relative">
            <TopBar />
            <div className="grid grid-cols-1 gap-6 px-8 pb-12 xl:grid-cols-[minmax(0,1fr)_340px]">
              <div className="space-y-6">
                <NetWorthCard />
                <AccountGroups />
              </div>
              <SummaryPanel />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
