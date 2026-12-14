import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BengaluruApp from './BengaluruApp.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BengaluruApp />
  </StrictMode>,
)