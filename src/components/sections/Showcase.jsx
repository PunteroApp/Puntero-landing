import { Check } from "lucide-react"
import Section from "../ui/Section"
import Telefono from "../ui/Telefono"
import { showcase } from "../../data/showcase"

const alternados = showcase.filter(s => !s.soloCelular)

export default function Showcase () {
    return (
        <Section id="app">
            <div className="flex flex-col gap-14 md:gap-28">
                {showcase.map(s => (
                    <div key={s.title} className={`${s.soloCelular ? "sm:hidden" : ""} grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-12`}>
                        <div className={alternados.indexOf(s) % 2 ? "md:order-2" : ""}>
                            <p className="text-sm font-semibold text-primary">{s.kicker}</p>
                            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">{s.title}</h2>
                            <p className="mt-4 text-base md:text-lg text-ink-muted">{s.text}</p>
                            <ul className="mt-6 space-y-3">
                                {s.points.map(p => (
                                    <li key={p} className="flex items-start gap-3 text-sm md:text-base text-ink-muted">
                                        <Check size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <Telefono src={s.image} alt={s.alt} className="mx-auto w-full max-w-72" />
                    </div>
                ))}
            </div>
        </Section>
    )
}
