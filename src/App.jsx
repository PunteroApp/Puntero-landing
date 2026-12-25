import { useState } from "react"
import Navbar from "./components/layout/Navbar"
import Hero from "./components/sections/Hero"
import HowItWorks from "./components/sections/HowItWorks"
import Showcase from "./components/sections/Showcase"
import Extras from "./components/sections/Extras"
import Faq from "./components/sections/Faq"
import FinalCTA from "./components/sections/FinalCTA"
import Footer from "./components/layout/Footer"
import { futbol } from "./data/futbol"
import { padel } from "./data/padel"

const deportes = { futbol, padel }

// `/` y `/padel/` son la misma página con un deporte ya elegido: así cada uno
// tiene su link, con su título al compartirlo.
function App ({ inicial }) {
    const [deporte, setDeporte] = useState(inicial)

    function elegir (clave) {
        setDeporte(clave)
        document.title = deportes[clave].pestana
        history.replaceState(null, "", deportes[clave].ruta + location.hash)
    }

    return (
        <>
            <Navbar />
            <main>
                <Hero deportes={deportes} elegido={deporte} elegir={elegir} />
                <Showcase key={deporte} bloques={deportes[deporte].bloques} />
                <HowItWorks />
                <Extras />
                <Faq />
                <FinalCTA />
            </main>
            <Footer />
        </>
    )
}

export default App
