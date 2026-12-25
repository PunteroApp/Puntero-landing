import Container from "../components/ui/Container"
import Marca from "../components/ui/Marca"
import Button from "../components/ui/Button"
import Footer from "../components/layout/Footer"
import { actualizada, apartados } from "../data/privacidad"
import { links } from "../data/nav"

export default function Privacidad () {
    return (
        <>
            <header className="border-b border-line">
                <Container>
                    <div className="flex h-16 items-center justify-between">
                        <a href="/" className="rounded-lg"><Marca /><span className="sr-only">, ir al inicio</span></a>
                        <Button variant="ghost" size="chico" href={links.app}>Entrar</Button>
                    </div>
                </Container>
            </header>
            <main className="py-12 md:py-16">
                <Container>
                    <div className="max-w-2xl">
                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Privacidad</h1>
                        <p className="mt-3 text-sm text-ink-dim">Actualizada el {actualizada}.</p>
                        {apartados.map(a => (
                            <section key={a.titulo} className="mt-10">
                                <h2 className="text-xl font-bold">{a.titulo}</h2>
                                {a.parrafos?.map(p => <p key={p} className="mt-3 text-ink-muted">{p}</p>)}
                                {a.lista && <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
                                    {a.lista.map(i => <li key={i}>{i}</li>)}
                                </ul>}
                            </section>
                        ))}
                        <section className="mt-10">
                            <h2 className="text-xl font-bold">Contacto</h2>
                            <p className="mt-3 text-ink-muted">Para consultas o pedidos sobre tus datos, escribinos a <a className="underline text-ink" href={`mailto:${links.mail}`}>{links.mail}</a> o por mensaje a <a className="underline text-ink" href={links.instagram}>@puntero.app en Instagram</a>.</p>
                        </section>
                    </div>
                </Container>
            </main>
            <Footer inicio="/" />
        </>
    )
}
