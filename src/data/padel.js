import inicio from "../assets/capturas/padel-inicio-oscuro.webp"
import enVivo from "../assets/capturas/padel-en-vivo-oscuro.webp"
import anotarse from "../assets/capturas/padel-anotarse-oscuro.webp"
import cruces from "../assets/capturas/padel-cruces-oscuro.webp"
import carga from "../assets/capturas/padel-carga-oscuro.webp"
import estadisticas from "../assets/capturas/padel-estadisticas-oscuro.webp"

export const padel = {
    ruta: "/padel/",
    nombre: "Pádel",
    titulo: "Organizá tus partidos de pádel con amigos.",
    bajada: "Compartí un link para que se anoten, armá las parejas y los cruces, y que quede cada resultado.",
    portada: [
        { image: inicio, alt: "Inicio de un grupo de pádel: próximo partido y actividad del grupo." },
        { image: enVivo, alt: "Partido de pádel en vivo, con los games y puntos de las dos parejas." },
    ],
    bloques: [
        {
            kicker: "Antes",
            title: "Organizá la fecha",
            text: "Compartís el link y cada uno se anota, con cuenta o sin cuenta.",
            points: ["Fecha fija: se crea sola todas las semanas"],
            image: anotarse,
            alt: "Link para anotarse a una fecha de pádel, con la lista de anotados.",
        },
        {
            kicker: "En la cancha",
            title: "Armá parejas y cruces",
            text: "A mano o, si son más de cuatro, con las rondas que propone la app.",
            points: ["Rota quién descansa", "Varias canchas a la vez"],
            image: cruces,
            alt: "Rondas propuestas para ocho jugadores, con las parejas de cada cancha.",
        },
        {
            kicker: "Durante",
            title: "Cargalo en vivo",
            text: "Punto a punto, con ventaja y tie-break.",
            image: carga,
            alt: "Carga de un partido de pádel: un botón grande por pareja para sumar cada punto.",
        },
        {
            kicker: "Todo el año",
            title: "Las estadísticas del grupo",
            text: "Ganados, sets, games y con qué compañero te va mejor.",
            image: estadisticas,
            alt: "Estadísticas de un grupo de pádel.",
        },
    ],
}
