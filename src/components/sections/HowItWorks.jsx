import Section from "../ui/Section"
import SectionTitle from "../ui/SectionTitle"

import { pasos } from "../../data/comun"

export default function HowItWorks () {
    return (
        <Section id="empezar" className="border-y border-line bg-surface/40">
            <SectionTitle title="Empezás armando tu grupo" />
            <ol className="mt-10 md:mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
                {pasos.map((p, i) => (
                    <li key={p.title} className="flex gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 font-bold text-primary" aria-hidden="true">{i + 1}</span>
                        <div>
                            <h3 className="text-lg font-semibold">{p.title}</h3>
                            <p className="mt-1 text-sm text-ink-muted">{p.description}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </Section>
    )
}
