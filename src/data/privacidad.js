// Lo que dice acá tiene que ser cierto en la app (repo `futbol`): si cambia qué
// se guarda, quién lo ve o con qué servicio, se actualiza este texto y la fecha.
export const actualizada = "25 de diciembre de 2026"

export const apartados = [
    {
        titulo: "Qué guardamos",
        lista: [
            "De tu cuenta: nombre, email y, si querés, apodo y foto. La contraseña se guarda cifrada de forma que no se puede leer. Si entrás con Google, recibimos de Google tu nombre, email y foto.",
            "De cada grupo: las fichas de los jugadores (nombre y, si alguien los carga, apodo, foto, género y alias o CBU para cobrar), los partidos, goles, resultados, pagos anotados, votos, puntos y estadísticas.",
            "Si lo dejás al inscribirte a un torneo, tu WhatsApp o teléfono (es opcional). Lo ve quien organiza el torneo.",
            "Si activás los avisos, el identificador que da tu navegador para poder mandártelos.",
            "Cuándo usaste la app por última vez, y los errores técnicos que ocurran.",
        ],
    },
    {
        titulo: "Qué es obligatorio",
        parrafos: [
            "Para crear una cuenta: nombre, email y contraseña (o entrar con Google). Para anotarte sin cuenta: solo tu nombre. Sin esos datos no podemos crear la cuenta ni anotarte. Todo lo demás es opcional. Si un dato está mal, puede que no puedas recuperar tu contraseña o que se te atribuyan partidos que no son tuyos.",
        ],
    },
    {
        titulo: "Si no tenés cuenta",
        parrafos: [
            "Quien administra un grupo puede cargarte como jugador, y vos podés anotarte desde un link escribiendo tu nombre. En los dos casos queda una ficha con tu nombre en ese grupo. Podés pedirle a quien lo administra, o a nosotros, que la corrija o la borre.",
        ],
    },
    {
        titulo: "Para qué los usamos",
        parrafos: [
            "Para que la app funcione: organizar partidos, mostrar estadísticas, avisarte y recuperar tu contraseña. No vendemos datos, no mostramos publicidad y no los usamos para nada más.",
        ],
    },
    {
        titulo: "Quién los ve",
        lista: [
            "Los miembros de tu grupo. Los grupos son privados.",
            "Quien tenga un link compartido ve solo esa cosa (un partido, un torneo, un perfil, las estadísticas), con los nombres y fotos que aparecen ahí. No ve la plata ni entra al grupo, y el link se puede cortar.",
            "Si votás la figura, la persona que votaste puede ver en su resumen del año que fuiste vos.",
            "Quien da soporte puede entrar a ver tu cuenta para resolver un problema.",
        ],
    },
    {
        titulo: "Con qué servicios",
        parrafos: [
            "Puntero funciona sobre servicios de otras empresas, que procesan los datos por nosotros, en servidores que pueden estar fuera de la Argentina: Vercel y Render (la app), Supabase (la base de datos), Cloudflare (esta página, las imágenes y las copias de respaldo), Resend (el mail para recuperar la contraseña), Sentry (el registro de errores) y Google (si entrás con tu cuenta de Google). Los avisos llegan por el servicio de tu navegador o teléfono.",
        ],
    },
    {
        titulo: "En tu navegador",
        parrafos: [
            "La app guarda en tu navegador la sesión iniciada y tus preferencias, como el modo oscuro. No usa cookies de publicidad ni de seguimiento. Esta página de presentación no guarda nada. Los videos de YouTube que alguien sume a un partido se cargan desde YouTube.",
        ],
    },
    {
        titulo: "Cómo borrar tus datos",
        parrafos: [
            "Desde tu perfil, con \"Eliminar mi cuenta\". Se borran tu email, tu contraseña y los datos de la cuenta. Las fichas de jugador y su historial quedan en cada grupo, sin estar unidas a ninguna cuenta, porque son parte de los partidos de los demás; la foto queda si alguna de esas fichas la usa. Si sos la única persona que administra un grupo, antes hay que pasar la administración o borrar el grupo.",
            "Las copias de respaldo se guardan unos 30 días, así que un dato borrado puede seguir en ellas ese tiempo.",
        ],
    },
    {
        titulo: "Tus derechos",
        parrafos: [
            "La ley 25.326 te da derecho a saber qué datos tuyos tenemos, corregirlos y pedir que se borren, escribiéndonos al contacto de abajo. Si pedís ver tus datos, respondemos dentro de los 10 días corridos; podés hacerlo gratis una vez cada seis meses, o antes si tenés un interés legítimo. Si pedís corregirlos o borrarlos, lo hacemos dentro de los 5 días hábiles.",
            "La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
        ],
    },
]
