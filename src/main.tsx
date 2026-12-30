import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './contexts/ThemeProvider'
import PortfolioApp from './PortfolioApp'
import './styles/fonts.css'
import './styles/theme.css'

const root = document.getElementById('root')
if (!root) throw new Error('Missing portfolio root element')

createRoot(root).render(
  <StrictMode>
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  </StrictMode>,
)
