import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { paginas } from './pages'

const root = document.getElementById('root')
const pagina = <StrictMode>{paginas[root.dataset.pagina]}</StrictMode>

// En el build el HTML ya viene escrito; en `npm run dev` llega vacío.
if (root.hasChildNodes()) hydrateRoot(root, pagina)
else createRoot(root).render(pagina)
