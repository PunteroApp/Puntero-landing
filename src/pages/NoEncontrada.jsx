import Button from "../components/ui/Button"
import Marca from "../components/ui/Marca"

export default function NoEncontrada () {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
            <Marca />
            <h1 className="text-3xl font-extrabold tracking-tight">Esta página no existe</h1>
            <p className="text-ink-muted">Puede que el link esté mal escrito.</p>
            <Button href="/">Ir al inicio</Button>
        </main>
    )
}
