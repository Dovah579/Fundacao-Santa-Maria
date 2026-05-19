import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Modificar voz para que possam ouvir os teclados, voz deixar rápida, ler as navegações.
// CADE O MONGODB PARA GUARDAR AS COISAS?!