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

// `/` y `/padel/` son la misma página con lo propio de cada deporte.
function App ({ deporte }) {
    return (
        <>
            <Navbar />
            <main>
                <Hero deportes={deportes} elegido={deporte} />
                <Showcase bloques={deportes[deporte].bloques} />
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
