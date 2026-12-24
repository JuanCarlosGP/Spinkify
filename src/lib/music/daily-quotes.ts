export const DAILY_WHIMSICAL_QUOTES: string[] = [
  "Hoy el viento viene de tu lado: hasta las cosas pequeñas van a encajar sin hacer ruido.",
  "Guarda un poco de calma en el bolsillo; hoy te va a sobrar luz para lo que te propongas.",
  "Hoy es de esos días suaves en los que una buena canción arregla el ritmo de toda la tarde.",
  "Algo bonito está buscando la forma de cruzarse contigo hoy, aunque todavía no haga ruido.",
  "Las nubes de hoy van despacio a propósito para que tú tampoco tengas que correr.",
  "Hoy tus pasos llevan música de fondo; confía en tu ritmo aunque el día sea tranquilo.",
  "Las pequeñas casualidades de hoy tienen tu nombre escrito en letra redonda.",
  "Hoy hasta las pausas cuentan: cada respiro suave te deja más cerca de lo que quieres.",
  "Cada cosa que hagas con cariño hoy se vuelve un pequeño amuleto para tu semana.",
  "Hoy el cielo tiene ese brillo amable que anuncia buenas noticias sin avisar.",
  "Hoy va a ser un buen día para encontrar respuestas sin tener que buscarlas tanto.",
  "Si hoy algo se tuerce un poquito, una melodía amable lo vuelve a poner en su sitio.",
  "Hoy la luz entra por la rendija justa: vas a notar claridad donde ayer había dudas.",
  "Las horas de hoy traen hilo dorado; incluso los ratos normales se van a sentir especiales.",
  "Hoy merece celebrar los avances chiquitos como si fueran tardes de picnic.",
  "Algo en el aire hoy te recuerda que estás haciendo las cosas mejor de lo que crees.",
  "Hoy es un buen día para dejarte sorprender por un detalle tonto que te saque una sonrisa.",
  "Tu calma de hoy pesa más que cualquier prisa de fuera; ve a tu compás.",
  "Hoy el día viene envuelto en papel suave: ábrelo sin miedo y disfruta lo sencillo.",
  "Incluso los días grises esconden una canción que te abraza justo a tiempo; hoy toca esa.",
  "Hoy cada pequeño gesto amable vuelve multiplicado antes de que caiga la tarde.",
  "Tienes permiso para tomarte hoy con ternura; aun así saldrá todo redondo.",
  "Hoy hay buena estrella en las cosas cotidianas: un mensaje lindo, un té caliente, tu canción.",
  "Las ideas buenas hoy llegan bajito, como quien tararea mientras camina.",
  "Hoy el día se acomoda a tu paso; no hace falta forzar lo que ya viene hacia ti.",
  "Un ratito de música hoy va a bastar para cambiarle el color a la jornada entera.",
  "Hoy vas a mirar atrás al final del día y pensar: al final fue mucho más amable de lo que parecía.",
  "Las cosas que cuidas en silencio hoy empiezan a florecer despacito.",
  "Hoy la suerte viene disfrazada de momento tranquilo y buen humor.",
  "Pon tu canción favorita hoy: el resto del día se irá alineando detrás.",
  "Hoy hay magia de la buena en lo simple; mira con cariño lo que ya tienes cerca.",
];

export function dayOfYearIndex(date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const day = Math.floor(diff / 86_400_000);
  return Math.max(0, day);
}

export function getDailyQuote(offset = 0, date = new Date()): string {
  const idx = (dayOfYearIndex(date) + offset) % DAILY_WHIMSICAL_QUOTES.length;
  return DAILY_WHIMSICAL_QUOTES[idx];
}
