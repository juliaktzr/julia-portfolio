import { Analytics } from '@vercel/analytics/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { consoleGreeting } from './content'

console.log(
  `%c${consoleGreeting.banner}`,
  'color:#7A2E3A;font-family:monospace;font-size:12px;line-height:1.1',
)
console.log(`%c${consoleGreeting.line}`, 'color:#565B6D;font-size:12px')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
)
