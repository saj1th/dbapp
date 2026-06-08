import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { IconContext } from '@phosphor-icons/react'
import { RouterProvider } from '@tanstack/react-router'
import './index.css'
import { router } from './router'
import { applyTheme, getStoredTheme } from './theme'

applyTheme(getStoredTheme())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IconContext.Provider value={{ weight: 'light' }}>
      <RouterProvider router={router} />
    </IconContext.Provider>
  </StrictMode>,
)
