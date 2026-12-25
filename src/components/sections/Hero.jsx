import Container from "../ui/Container"
import Button from "../ui/Button"
import Telefono from "../ui/Telefono"
import anotarse from "../../assets/capturas/anotarse-oscuro.webp"
import enVivo from "../../assets/capturas/en-vivo-oscuro.webp"

export default function Hero () {
    return (
        <section className="relative overflow-hidden py-10 md:py-20 lg:py-24">
            <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 h-[500px] w-[900px] rounded-full bg-primary/20 blur-3xl" aria-hidden="true"></div>
            <div className="relative">
                <Container>
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
                        <div className="text-center lg:text-left">
                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Organizá tus partidos con amigos, sin quilombo.</h1>
                            <p className="mt-6 text-base md:text-lg text-ink-muted max-w-xl mx-auto lg:mx-0">Compartí un link por WhatsApp para que se anoten, cargá los goles en vivo y que quede todo guardado. Para tu grupo de fútbol o pádel.</p>
                            <div id="cta-portada" className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                <Button href="https://app.puntero.com.ar">Empezá gratis</Button>
                                <Button variant="ghost" href="#app">Ver cómo se ve</Button>
                            </div>
                        </div>
                        <div className="mx-auto grid w-full max-w-72 sm:max-w-md lg:max-w-lg grid-cols-1 sm:grid-cols-2 items-start gap-3 md:gap-5">
                            <Telefono lazy={false} src={anotarse} alt="Link para anotarse a un partido: fecha, cancha, cupo y lista de anotados, sin necesidad de tener cuenta." />
                            <Telefono lazy={false} className="mt-10 max-sm:hidden" src={enVivo} alt="Partido en vivo: marcador 2 a 1, minuto a minuto de los goles y los jugadores en la cancha." />
                        </div>
                    </div>
                </Container>
            </div>
        </section>
    )
}
