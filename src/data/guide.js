import { PROTEIN, ATHLETE } from "../config.js";

export const GUIDE = [
  {
    id: "estrategia",
    title: "Estrategia del ciclo",
    items: [
      { t: "Solo el maratón", d: "Desde el 2 de diciembre el ciclo tiene un único objetivo: el Maratón El Salvador del 14 de febrero. Ultravolcanes se canceló y todo el entrenamiento pasa a asfalto." },
      { t: "Dos entrenos abiertos en el recorrido", d: "Sábado 5 de diciembre (24 km) y domingo 17 de enero (33 km), con salida a las 5:30 am. Reemplazan el largo de esa semana. El de 33 km es el largo más largo del plan y tu ensayo general: desayuno, zapatillas, ropa y geles del día de la carrera." },
      { t: "Picos al final de enero", d: "El 33K del 17 de enero (4 semanas antes) y el largo de 28 km con 12 km a ritmo M del 24 de enero (3 semanas antes) son las dos sesiones más importantes. Después: un último bloque M y dos semanas de taper." },
      { t: "Semana de Guatemala (7-10 de enero)", d: "Lo importante va de lunes a miércoles: calidad el lunes, rodaje el martes y un largo de 24 km con 10 km a M el miércoles. De jueves a domingo, solo rodajes opcionales si puedes." },
      { t: "Maratón: 4:00 am y plano", d: "Salida a las 4:00 am con solo ~60 m de desnivel: un ritmo casi constante de principio a fin. Desayuno 2-2.5 h antes, alarma a la 1:30 am." },
      { t: "Ritmos que se ajustan solos", d: "La prueba 5K (semana 4) y la prueba 10K (semana 8) recalibran tus ritmos. Introduce el resultado en Ritmos y todos los entrenamientos se actualizan." },
    ],
  },
  {
    id: "semana",
    title: "La semana tipo",
    items: [
      { t: "4 días de carrera, todo en asfalto", d: "Martes calidad (umbral, intervalos o ritmo M), miércoles fácil, viernes fácil y domingo largo. Miércoles y viernes son solo para correr." },
      { t: "Jueves: piernas y core, sin correr", d: "48 h después de la calidad del martes y 72 h antes del largo. Es el día que protege tus tibias, rodillas y cadera." },
      { t: "Lunes y sábado: tren superior opcional", d: "Lunes: Tren superior A (fuerza) o descanso total si vienes cargado del largo. Sábado: Tren superior B (volumen + abdomen), también opcional. Ninguno de los dos toca las piernas." },
      { t: "Semanas 1-6", d: "Quedan como historial con el plan anterior (5 días de carrera y trail los jueves), para que no se pierdan tus registros." },
    ],
  },
  {
    id: "tibias",
    title: "Tibias: prevención y semáforo",
    items: [
      { t: "Qué es lo más probable", d: "Dolor a lo largo del borde interno de la tibia que aparece al correr o después, y que se va con el reposo, suele ser síndrome de estrés tibial medial (periostitis). Se maneja controlando la carga, no necesariamente parando." },
      { t: "Señales de alarma: ve al médico", d: "Dolor en UN PUNTO que puedes señalar con un dedo, dolor al saltar en una pierna, dolor en reposo o de noche, o que empeora durante la carrera. Pueden indicar una fractura por estrés: necesita valoración (la resonancia es el estudio que la detecta temprano) antes de seguir subiendo kilómetros." },
      { t: "Semáforo para cada salida", d: "Verde: 0-2/10, se calienta y desaparece, y al día siguiente estás igual o mejor → sigue el plan. Amarillo: 3-4/10 o más molestia a la mañana siguiente → cambia la próxima calidad por un rodaje fácil y acorta el largo un 20 %. Rojo: más de 4/10, cojeas, empeora corriendo o duele en un punto → para y consulta." },
      { t: "Lo que más protege la tibia", d: "Fuerza de pantorrilla (sobre todo el sóleo, con rodilla flexionada), tibial anterior y glúteo medio: por eso están cada jueves. Sin saltos (pogo, cuerda) mientras te duela al saltar en una pierna." },
      { t: "Cómo corres también cuenta", d: "Subir la cadencia un 5-10 % (pasos más cortos y rápidos) reduce la carga de impacto en cada zancada. Evita aterrizar con el pie muy por delante del cuerpo." },
      { t: "Zapatillas y superficie", d: "Revisa los km de tus zapatillas (más de ~600-800 km amortiguan menos) y alterna dos pares. El asfalto golpea más que la montaña: por eso el plan baja un poco el volumen respecto al anterior." },
      { t: "Hielo", d: "Está bien para aliviar después de correr (10-15 min, con un trapo), pero no resuelve la causa: lo que la resuelve es la carga bien dosificada y la fuerza." },
    ],
  },
  {
    id: "intensidad",
    title: "Intensidad: 80 / 20",
    items: [
      { t: "La mayoría fácil", d: "Alrededor del 80 % del tiempo es fácil (Z2). Es el patrón que se observa en atletas de resistencia de élite y la base de casi todos los métodos serios." },
      { t: "Dos sesiones con intensidad", d: "Martes (umbral, intervalos o ritmo M) y los bloques M del domingo. Nunca dos sesiones duras en días seguidos." },
      { t: "Sin saltos bruscos", d: "La regla del 10 % tiene poca evidencia; lo que más aumenta el riesgo de lesión es una sola sesión mucho más larga de lo habitual. Por eso el largo sube de forma gradual." },
    ],
  },
  {
    id: "fuerza",
    title: "Brazos, abdomen y piernas",
    items: [
      { t: "Mantener masa con poco volumen", d: "Según la revisión de Spiering (2021), la fuerza y la masa se mantienen con poco volumen si la carga se mantiene. En descarga y taper bajan las series, nunca el peso del cinturón." },
      { t: "La interferencia es menor arriba", d: "Correr interfiere sobre todo con la fuerza de piernas. El tren superior apenas se ve afectado, por eso puedes seguir progresando en dominadas y fondos lastrados." },
      { t: "Piernas pesadas 1 vez por semana", d: "El meta-análisis de Eihara (2022) encontró que la fuerza pesada mejora la economía de carrera. Va los jueves, y la última semana no hay piernas." },
      { t: `Proteína: ${PROTEIN.min}-${PROTEIN.max} g al día`, d: `1.6-2.0 g por kg (${ATHLETE.weightKg} kg). Con 3 comidas grandes: ~35-45 g de proteína en cada una y un snack proteico después de entrenar (yogur griego, batido, huevos).` },
    ],
  },
  {
    id: "nutricion",
    title: "Nutrición en carrera",
    items: [
      { t: "Entrena el estómago", d: "La tolerancia a los carbohidratos se entrena durante semanas. El plan sube de ~40 g/h (semanas 1-4) a 60-75 g/h desde la semana 12, que es el protocolo del maratón." },
      { t: "GU Energy Gel", d: "Cada gel aporta ≈22 g de carbohidratos con una mezcla de maltodextrina y fructosa, lo que permite absorber más de 60 g/h. Para el maratón: 1 gel cada 20 min desde el minuto 20, con agua." },
      { t: "Sodio y calor", d: "Con el calor de El Salvador: 400-800 ml de líquido por hora y 300-600 mg de sodio por hora en sesiones de más de 2 h. Los geles aportan poco sodio: suma una bebida isotónica o tabletas de electrolitos." },
      { t: "Carga de carbohidratos", d: "Viernes y sábado antes del maratón: 8-10 g por kg al día (≈620-770 g). La cena del sábado será temprano (5:30-6:00 pm), así que la mayor parte de la carga va en desayuno y almuerzo." },
      { t: "Desayuno 2-2.5 h antes", d: "Maratón (4:00 am): desayuno a la 1:30-2:00 am. Entrenos abiertos (5:30 am): a las 3:00-3:30 am. Siempre 1-1.5 g de carbohidratos por kg (80-115 g), fácil de digerir. El 33K del 17 de enero es el ensayo definitivo." },
    ],
  },
  {
    id: "equipo",
    title: "Zapatillas y equipo",
    items: [
      { t: "Hoka Clifton 10", d: "Rodajes fáciles y parte de los largos." },
      { t: "Par de ritmo/carrera", d: "Úsalo en las sesiones a ritmo M y en los dos largos clave (33K del 17 de enero y 28 km del 24 de enero). Nunca debutes zapatillas el día del maratón." },
      { t: "Alterna pares", d: "Con todo en asfalto y molestias en las tibias, alternar dos pares reparte la carga. Las Speedgoat quedan fuera del plan." },
    ],
  },
  {
    id: "reglas",
    title: "Reglas del plan",
    items: [
      { t: "Sesión perdida = sesión perdida", d: "No la recuperes acumulando. Si pierdes la calidad del martes, puedes moverla al miércoles; si pierdes el largo, no lo pases al lunes." },
      { t: "Dolor que cambia tu zancada", d: "Si un dolor pasa de 3/10 o te hace cambiar la forma de correr, para. Dos días de descanso a tiempo evitan dos semanas parado. Para las tibias, usa el semáforo de arriba." },
      { t: "Enfermedad", d: "Síntomas por encima del cuello (congestión): rodaje suave permitido. Por debajo del cuello (fiebre, pecho): descanso total." },
      { t: "Sueño", d: "Duermes ~7 h. Subir a 7.5-8 h en las semanas de más carga (9-15) es la mejora de rendimiento más barata del plan." },
      { t: "Madrugada y calor", d: "El maratón arranca a oscuras y fresco, pero los últimos 10-12 km coinciden con el amanecer y el calor. Entrena temprano y deja que el pulso mande en los días calurosos: 10-20 s/km más lento y el mismo estímulo." },
      { t: "Sueño en la semana de carrera", d: "Adelanta la hora de dormir 30 min cada noche de la semana 17. La noche clave es la del jueves (8-9 h). El sábado acuéstate a las 7:30-8:00 pm." },
    ],
  },
];

export const SOURCES = [
  { t: "Bosquet et al. 2007 · taper (resumen RunnersConnect)", u: "https://runnersconnect.net/running-training-articles/how-to-taper-for-a-marathon/" },
  { t: "Spiering et al. 2021 · dosis mínima para mantener fuerza", u: "https://pubmed.ncbi.nlm.nih.gov/33629972/" },
  { t: "Eihara et al. 2022 · fuerza pesada y economía de carrera", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9653533/" },
  { t: "Entrenamiento concurrente: interferencia tren superior e inferior (JSSM)", u: "https://jssm.org/16-3-391.p_d_f" },
  { t: "Síndrome de estrés tibial medial: factores de riesgo (búsqueda PubMed)", u: "https://pubmed.ncbi.nlm.nih.gov/?term=medial+tibial+stress+syndrome+risk+factors" },
  { t: "Cadencia y carga al correr, Heiderscheit 2011 (búsqueda PubMed)", u: "https://pubmed.ncbi.nlm.nih.gov/?term=Heiderscheit+step+rate+running+2011" },
  { t: "Carbohidratos por hora (Precision Hydration)", u: "https://www.precisionhydration.com/performance-advice/nutrition/how-much-carbohydrate-carbs-athletes-per-hour/" },
  { t: "Entrenamiento intestinal para maratón (RunnersConnect)", u: "https://runnersconnect.net/?p=66667" },
  { t: "El mito de la regla del 10 % (Outside)", u: "https://run.outsideonline.com/training/getting-started/myth-of-the-10-percent-rule/?scope=anon" },
  { t: "Debate sobre el entrenamiento polarizado (Outside)", u: "https://www.outsideonline.com/health/training-performance/polarized-training-debate?scope=anon" },
  { t: "Proteína en atletas (Universidad de Stirling)", u: "https://www.stir.ac.uk/news/2019/04/experts-provide-new-guidelines-to-athletes-on-protein-intake/" },
];
