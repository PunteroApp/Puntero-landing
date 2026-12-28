import inicio from "../assets/capturas/inicio-oscuro.webp"
import enVivo from "../assets/capturas/en-vivo-oscuro.webp"
import anotarse from "../assets/capturas/anotarse-oscuro.webp"
import carga from "../assets/capturas/carga-oscuro.webp"
import partido from "../assets/capturas/partido-oscuro.webp"
import estadisticas from "../assets/capturas/estadisticas-oscuro.webp"

export const futbol = {
    ruta: "/",
    nombre: "Fútbol",
    titulo: "Organizá tus partidos de fútbol con amigos.",
    bajada: "El picadito, organizado: compartí un link para que se anoten, armá los equipos, cargá los goles en vivo y mirá cómo viene cada uno.",
    portada: [
        { image: inicio, alt: "Inicio de un grupo de fútbol: próximo partido, anotados y los números del jugador." },
        { image: enVivo, alt: "Partido en vivo: marcador 2 a 1, minuto a minuto de los goles y los jugadores en la cancha." },
    ],
    bloques: [
        {
            kicker: "Antes",
            title: "Organizá el partido y armá los equipos",
            text: "Sea fútbol 5 o de 11, compartís el link y cada uno se anota, con cuenta o sin cuenta.",
            points: ["Lista de espera que sube sola cuando alguien se baja", "Partido fijo: se crea solo todas las semanas", "Armá los equipos por nivel, fijando a quien quieras"],
            image: anotarse,
            alt: "Link para anotarse a un partido: fecha, cancha, lugares libres y lista de anotados.",
        },
        {
            kicker: "Durante",
            title: "Cargalo en vivo",
            text: "Goles y asistencias desde la cancha. El que no fue lo sigue por el link.",
            points: ["Funciona aunque se corte la señal"],
            image: carga,
            alt: "Carga del partido en vivo: marcador y los jugadores de cada equipo para anotar los goles.",
        },
        {
            kicker: "Después",
            title: "El partido, completo",
            text: "Marcador, goleadores y formaciones quedan guardados.",
            image: partido,
            alt: "Partido terminado 1 a 3, con las formaciones dibujadas sobre la cancha.",
        },
        {
            kicker: "Todo el año",
            title: "Las estadísticas del grupo",
            text: "Tabla, goleadores, rachas y comparar jugadores.",
            image: estadisticas,
            alt: "Estadísticas del grupo: tus puestos, la última fecha, el goleador y el asistidor.",
        },
    ],
}
