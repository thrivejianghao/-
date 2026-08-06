import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './player.css'
import './business.css'
import App from './GateApp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
