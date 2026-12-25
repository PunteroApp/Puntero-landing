import App from "./App"
import Privacidad from "./pages/Privacidad"
import NoEncontrada from "./pages/NoEncontrada"

// Cada HTML dice cuál es en el `data-pagina` de su #root: la usan el navegador
// y el build, que la deja escrita para los buscadores.
export const paginas = {
    futbol: <App deporte="futbol" />,
    padel: <App deporte="padel" />,
    privacidad: <Privacidad />,
    404: <NoEncontrada />,
}
