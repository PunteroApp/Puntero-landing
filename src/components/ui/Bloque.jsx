import { Check } from "lucide-react"
import Telefono from "./Telefono"

export default function Bloque ({ kicker, title, text, points = [], image, alt, invertido = false }) {
    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-12">
            <div className={invertido ? "md:order-2" : ""}>
                <p className="text-sm font-semibold text-primary">{kicker}</p>
                <h2 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h2>
                <p className="mt-4 text-base md:text-lg text-ink-muted">{text}</p>
                {points.length > 0 && <ul className="mt-6 space-y-3">
                    {points.map(p => (
                        <li key={p} className="flex items-start gap-3 text-sm md:text-base text-ink-muted">
                            <Check size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                            {p}
                        </li>
                    ))}
                </ul>}
            </div>
            <Telefono src={image} alt={alt} className="mx-auto w-full max-w-72" />
        </div>
    )
}
