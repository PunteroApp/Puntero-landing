import Section from "../ui/Section"
import SectionTitle from "../ui/SectionTitle"

import { extras } from "../../data/comun"

export default function Extras () {
    return (
        <Section className="border-y border-line bg-surface/40">
            <SectionTitle title="Y además" />
            <ul className="mt-12 md:mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {extras.map(({ icon: Icon, title, description }) => (
                    <li key={title} className="flex gap-4">
                        <Icon size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                        <div>
                            <h3 className="font-semibold">{title}</h3>
                            <p className="mt-1 text-sm text-ink-muted">{description}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </Section>
    )
}
