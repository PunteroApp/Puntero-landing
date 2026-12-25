import inicio from "../assets/capturas/inicio-oscuro.webp"
import partido from "../assets/capturas/partido-oscuro.webp"
import plata from "../assets/capturas/plata-oscuro.webp"
import estadisticas from "../assets/capturas/estadisticas-oscuro.webp"
import torneo from "../assets/capturas/torneo-oscuro.webp"

export const showcase = [
    {
        kicker: "La fecha",
        title: "Se terminó el contar quién viene",
        text: "Armás el partido, lo compartís y cada uno se anota. Se ve cuántos faltan sin revisar cien mensajes.",
        points: [
            "Lista de espera que sube sola cuando alguien se baja",
            "Partido fijo: se crea solo todas las semanas",
            "El que no tiene cuenta se anota con su nombre",
        ],
        image: inicio,
        alt: "Inicio de un grupo: próximo partido con cuenta regresiva, anotados y los números del jugador.",
    },
    {
        kicker: "Después del partido",
        title: "El resultado queda, con formaciones y figura",
        text: "Cargás los goles en vivo o cuando llegás a casa. El grupo vota quién la rompió.",
        points: [
            "Goles, asistencias y arco de cada uno",
            "Figura votada por el grupo",
            "Link y tarjeta para pegar en WhatsApp",
        ],
        image: partido,
        alt: "Partido terminado 1 a 3, con la figura y las formaciones dibujadas sobre la cancha.",
    },
    {
        kicker: "La plata",
        title: "La cancha, dividida y sin perseguir a nadie",
        text: "Uno paga y los demás le pasan su parte. Puntero hace la cuenta y lleva quién falta.",
        points: [
            "Cuánto pone cada uno, según los que jugaron",
            "El que cobra va tildando los pagos",
            "No mueve plata: cada uno transfiere como siempre",
        ],
        image: plata,
        alt: "Partido con el valor por persona, los pagos que faltan y la votación de la figura.",
    },
    {
        kicker: "Estadísticas",
        title: "La discusión de quién juega mejor, con datos",
        text: "Tabla, goleadores, rachas y récords del grupo, temporada por temporada.",
        points: [
            "Comparar dos jugadores entre sí",
            "Duplas y gráficos",
            "A fin de año, el resumen de cada uno",
        ],
        image: estadisticas,
        alt: "Estadísticas del grupo: tus puestos, la última fecha, el goleador y el asistidor.",
    },
    {
        kicker: "Torneos",
        title: "Para cuando el picadito no alcanza",
        text: "Liga o copa con equipos fijos, aparte de las estadísticas de todas las semanas.",
        points: [
            "Inscripción por link",
            "Tabla, llave y goleadores",
            "Partidos en vivo, varios a la vez",
        ],
        image: torneo,
        alt: "Tabla de posiciones de una liga de cuatro equipos.",
    },
]
