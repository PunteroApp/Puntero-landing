import Container from "../ui/Container"
import Marca from "../ui/Marca"
import Button from "../ui/Button"
import { Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { links } from "../../data/nav"




export default function Navbar () {

    const [open, setOpen] = useState(false);
    const [pasoPortada, setPasoPortada] = useState(false);
    const botonMenu = useRef(null);

    // El botón de la barra aparece cuando el de la portada ya no se ve:
    // así nunca hay dos verdes juntos ni un tramo sin ninguno.
    useEffect(() => {
        const portada = document.getElementById("cta-portada");
        const observador = new IntersectionObserver(([e]) => setPasoPortada(!e.isIntersecting), { rootMargin: "-64px 0px 0px 0px" });
        observador.observe(portada);
        return () => observador.disconnect();
    }, []);

    useEffect(() => {
        if (!open) return;
        const cerrar = (e) => {
            if (e.key !== "Escape") return;
            setOpen(false);
            botonMenu.current.focus();
        };
        document.addEventListener("keydown", cerrar);
        return () => document.removeEventListener("keydown", cerrar);
    }, [open]);

    return (
        <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-line">
            <nav>
                <Container>
                    <div className="flex items-center justify-between h-16">
                        <a href="#" className="rounded-lg focus-visible:outline-2 focus-visible:outline-accent"><Marca /><span className="sr-only">, volver arriba</span></a>
                        <div className="hidden lg:flex items-center gap-8">
                            {links.map(l => {
                                return <a className="text-sm py-1 text-ink-muted hover:text-ink transition-colors" href={l.href} key={l.href}>{l.label}</a>
                            })}
                        </div>
                        <div className="flex items-center gap-1 lg:gap-3">
                            <Button variant="ghost" className="max-lg:hidden" href="https://app.puntero.com.ar">Entrar</Button>
                            <Button size="chico" className={pasoPortada ? "" : "invisible"} href="https://app.puntero.com.ar">Empezá gratis</Button>
                        <button ref={botonMenu} 
                            className="lg:hidden p-2 rounded-xl text-ink hover:bg-surface-2 transition-colors focus-visible:outline-2 focus-visible:outline-accent" aria-expanded={open} 
                            aria-label={open ? "Cerrar menú" : "Abrir menú"} 
                            aria-controls="mobile-menu"
                            onClick={() => setOpen(!open)}>
                                {open ? <X size={24} /> : <Menu size={24} />}
                        </button>
                        </div>
                    </div>
                </Container>

                {open && 
                <div className="lg:hidden border-t border-line" id="mobile-menu">
                    <Container>
                        <div className="flex flex-col gap-1 py-4 ">
                            {links.map(l => {
                                return <a className="text-base text-ink-muted hover:text-ink transition-colors py-2" href={l.href} key={l.href} onClick={() => setOpen(false)} >{l.label}</a>
                            })}
                        </div>
                        <div className="flex flex-col gap-3 pb-6">
                            <Button variant="ghost" href="https://app.puntero.com.ar">Entrar</Button>
                            <Button href="https://app.puntero.com.ar">Empezá gratis</Button>
                        </div>
                    </Container>
                </div>}
            </nav>
        </header>
    )
}