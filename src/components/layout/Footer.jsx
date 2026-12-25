import { links, secciones } from "../../data/nav"
import Container from "../ui/Container"
import Marca from "../ui/Marca"

const clase = "py-1 hover:text-ink transition-colors"

// `inicio` va adelante de las anclas en las páginas que no tienen las secciones.
export default function Footer ({ inicio = "" }) {

    return (
        <footer className="border-t border-line py-12 md:py-16">
            <Container>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <a href={inicio || "#"} className="inline-block rounded-lg"><Marca /><span className="sr-only">, {inicio ? "ir al inicio" : "volver arriba"}</span></a>
                        <p className="mt-3 max-w-xs text-sm text-ink-dim">Un proyecto hecho por y para los que juegan.</p>
                    </div>
                    <nav aria-label="Pie" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-muted">
                        {secciones.map(l => <a className={clase} href={inicio + l.href} key={l.href}>{l.label}</a>)}
                        <a href={links.app} className={clase}>Entrar</a>
                        <a href={links.instagram} className={clase}>Instagram</a>
                        <a href="/privacidad/" className={clase}>Privacidad</a>
                    </nav>
                </div>
            </Container>
        </footer>
    )
}
