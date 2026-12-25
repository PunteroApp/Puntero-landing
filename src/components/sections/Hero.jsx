import Container from "../ui/Container"
import Button from "../ui/Button"
import Telefono from "../ui/Telefono"
import { titulo } from "../../data/comun"

export default function Hero ({ deportes, elegido, elegir }) {
    const { bajada, portada } = deportes[elegido]

    return (
        <section className="relative overflow-hidden py-10 md:py-20 lg:py-24">
            <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 h-[500px] w-[900px] rounded-full bg-primary/20 blur-3xl" aria-hidden="true"></div>
            <div className="relative">
                <Container>
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
                        <div className="text-center lg:text-left">
                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">{titulo}</h1>
                            <div role="group" aria-label="Deporte" className="mt-6 inline-flex gap-1 rounded-full border border-line bg-surface p-1">
                                {Object.entries(deportes).map(([clave, d]) => (
                                    <button key={clave} type="button" aria-pressed={clave === elegido} onClick={() => elegir(clave)}
                                        className={`min-w-28 rounded-full border px-5 py-2 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent ${clave === elegido ? "border-primary bg-primary/15 text-primary" : "border-transparent text-ink-muted hover:text-ink"}`}>
                                        {d.nombre}
                                    </button>
                                ))}
                            </div>
                            <p className="mt-6 text-base md:text-lg text-ink-muted max-w-xl mx-auto lg:mx-0">{bajada}</p>
                            <div id="cta-portada" className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                <Button href="https://app.puntero.com.ar">Empezá gratis</Button>
                                <Button variant="ghost" href="#app">Ver cómo se ve</Button>
                            </div>
                        </div>
                        <div className="mx-auto grid w-full max-w-72 sm:max-w-md lg:max-w-lg grid-cols-1 sm:grid-cols-2 items-start gap-3 md:gap-5">
                            <Telefono lazy={false} src={portada[0].image} alt={portada[0].alt} />
                            <Telefono lazy={false} className="mt-10 max-sm:hidden" src={portada[1].image} alt={portada[1].alt} />
                        </div>
                    </div>
                </Container>
            </div>
        </section>
    )
}
