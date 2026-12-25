import Section from "../ui/Section"
import Bloque from "../ui/Bloque"

export default function Showcase ({ bloques }) {
    return (
        <Section id="app">
            <div className="flex flex-col gap-14 md:gap-28">
                {bloques.map((b, i) => <Bloque key={b.title} {...b} invertido={i % 2 === 1} />)}
            </div>
        </Section>
    )
}
