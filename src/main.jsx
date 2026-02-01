import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
 import './index.css'
import { Netflix }from './Netflix.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Netflix />
  </StrictMode>,
)
