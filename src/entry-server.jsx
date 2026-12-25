import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { paginas } from './pages'

export const render = (pagina) => renderToString(<StrictMode>{paginas[pagina]}</StrictMode>)
