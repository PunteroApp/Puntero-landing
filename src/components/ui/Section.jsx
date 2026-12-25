import Container from "./Container"

export default function Section ({ id, className = "", children}) {

    return (
        <section className={`py-14 md:py-20 lg:py-24 ${className}`} id={id}>
            <Container>
                {children}
            </Container>
        </section>
    )
}