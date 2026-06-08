import { useState } from 'react'
import { Palette } from '@phosphor-icons/react'
import { applyTheme, getStoredTheme, type ThemeName } from '../theme'

const LABELS: Record<ThemeName, string> = {
  default: 'Default',
  'ivory-gold': 'Ivory & Gold',
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeName>(getStoredTheme)
  const next: ThemeName = theme === 'default' ? 'ivory-gold' : 'default'

  return (
    <button
      onClick={() => {
        applyTheme(next)
        setTheme(next)
      }}
      title={`Theme: ${LABELS[theme]} — switch to ${LABELS[next]}`}
      aria-label={`Switch to ${LABELS[next]} theme`}
      className="grid size-8 place-items-center rounded-md text-muted transition hover:bg-white/5 hover:text-fg"
    >
      <Palette size={17} weight={theme === 'ivory-gold' ? 'fill' : 'light'} />
    </button>
  )
}
