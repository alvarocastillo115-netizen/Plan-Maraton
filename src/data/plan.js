// ---------- PLAN: 17 SEMANAS · 19 OCT 2026 → 14 FEB 2027 ----------
// Objetivo único: Maratón El Salvador (14 feb). Ultravolcanes se canceló el 2 dic 2026 (semana 7).
// Semanas 1-6 (historial): 5 días de carrera con trail los jueves.
// Desde la semana 7, todo en asfalto: LUN tren superior A opcional · MAR calidad · MIÉ fácil
// JUE piernas + core A (sin correr) · VIE fácil · SÁB tren superior B opcional · DOM largo
// Entrenos abiertos en el recorrido (5:30 am): sáb 5 dic 24 km y dom 17 ene 33 km. Guatemala: 7-10 ene.
import {
  easy, recovery, fartlek, threshold, intervals, marathonPace, trail,
  longRun, openTraining, timeTrial, marathonRace, shakeout, rest, strength,
} from "./workouts.js";
import { routineFor } from "./strength.js";

export const PHASES = {
  base: { label: "BASE", color: "#5C7A5C" },
  build: { label: "CONSTRUCCIÓN", color: "#3D6B4F" },
  asim: { label: "ASIMILACIÓN", color: "#8A9B8A" },
  spec: { label: "ESPECÍFICO MARATÓN", color: "#2E6F8E" },
  peak: { label: "PICO", color: "#E4572E" },
  taper: { label: "TAPER", color: "#C9A227" },
};

const SAT = () => [rest("Descanso total", "Día libre: sin correr ni gimnasio. Llegas fresco a la tirada larga del domingo; acuéstate temprano.")];
const MON = () => [rest("Descanso total", "Día libre después de la tirada larga: sin correr ni gimnasio. Caminar o movilidad suave si te apetece.")];
const upper = (v = "normal") => ({ a: strength("upperA", v), b: strength("upperB", v) });
// Desde la semana 7
const MON_UP = (v = "normal") => [strength("upperA", v, { optional: true })];
const SAT_UP = (v = "normal") => [strength("upperB", v, { optional: true })];
// La rutina de piernas ya define el nivel (pesada, mantenimiento o ligera); la variante solo ajusta el core
const THU = (legs, coreV = "normal") => [strength(legs), strength("coreA", coreV)];
const GUATE = (text) => rest("Guatemala · descanso", text);

const RAW = [
  {
    n: 1, phase: "base", focus: "Regreso y rutina",
    note: "Semana de reentrada: todo controlado. El objetivo es instalar la rutina de 5 días de carrera, 3 de fuerza y 2 de descanso total, no ganar forma. Si en las últimas 3 semanas corriste menos de 25 km por semana, quita 1-2 km a cada rodaje.",
    days: {
      mon: MON(),
      tue: [fartlek(8, 7), strength("legsAdapt", "normal", { when: "Tarde" }), strength("coreA", "normal", { when: "Tarde" })],
      wed: [easy(6), upper().a, strength("coreB")],
      thu: [trail(7, 200, "cortas", 5)],
      fri: [easy(5, { strides: true }), upper().b],
      sat: SAT(),
      sun: [longRun(1, 12)],
    },
  },
  {
    n: 2, phase: "base", focus: "Base aeróbica",
    days: {
      mon: MON(),
      tue: [threshold(4, "6 min", "2 min de trote", 8), strength("legsAdapt", "normal", { when: "Tarde" }), strength("coreA", "normal", { when: "Tarde" })],
      wed: [easy(7), upper().a, strength("coreB")],
      thu: [trail(8, 250, "medias", 6)],
      fri: [easy(5, { strides: true }), upper().b],
      sat: SAT(),
      sun: [longRun(2, 15)],
    },
  },
  {
    n: 3, phase: "base", focus: "Base aeróbica",
    days: {
      mon: MON(),
      tue: [threshold(3, "10 min", "2 min de trote", 10), strength("legsAdapt", "normal", { when: "Tarde" }), strength("coreA", "normal", { when: "Tarde" })],
      wed: [easy(8), upper().a, strength("coreB")],
      thu: [trail(9, 300, "bajada", 4)],
      fri: [easy(6, { strides: true }), upper().b],
      sat: SAT(),
      sun: [longRun(3, 17)],
    },
  },
  {
    n: 4, phase: "asim", focus: "Descarga + prueba 5K",
    note: "Bajamos ~20 % el volumen. El martes es la PRUEBA 5K: al terminar, introduce el tiempo en la pestaña Ritmos y todo el plan se recalcula.",
    days: {
      mon: MON(),
      tue: [timeTrial("5K", 9.5), strength("coreA", "deload")],
      wed: [recovery(6), upper("deload").a, strength("coreB", "deload")],
      thu: [trail(7, 200, "suave"), strength("legsLight", "normal", { when: "Tarde" })],
      fri: [easy(5, { strides: true }), upper("deload").b],
      sat: SAT(),
      sun: [longRun(4, 14)],
    },
  },
  {
    n: 5, phase: "build", focus: "VO2máx + primer contacto con ritmo M",
    days: {
      mon: MON(),
      tue: [intervals(5, "1 km", "2:30 de trote", 11), strength("legsHeavy", "normal", { when: "Tarde" }), strength("coreA", "normal", { when: "Tarde" })],
      wed: [easy(10), upper().a, strength("coreB")],
      thu: [trail(10, 450, "medias", 6)],
      fri: [easy(6, { strides: true }), upper().b],
      sat: SAT(),
      sun: [longRun(5, 19, { short: "últimos 3 km a M", segments: ["Km 1-16 fácil.", "Km 17-19 a ritmo M ({M}): primer contacto con el ritmo de carrera, con piernas cansadas."] })],
    },
  },
  {
    n: 6, phase: "build", focus: "Umbral + bajadas",
    note: "Compra esta semana tus zapatillas para ritmo y carrera (las Clifton 10 quedan para rodajes). Estrénalas en rodajes fáciles y luego úsalas en las sesiones a ritmo M.",
    days: {
      mon: MON(),
      tue: [threshold(3, "2 km", "2 min de trote", 12), strength("legsHeavy", "normal", { when: "Tarde" }), strength("coreA", "normal", { when: "Tarde" })],
      wed: [easy(10), upper().a, strength("coreB")],
      thu: [trail(11, 500, "bajada", 5)],
      fri: [easy(6, { strides: true }), upper().b],
      sat: SAT(),
      sun: [longRun(6, 21, { short: "últimos 5 km a M", segments: ["Km 1-16 fácil.", "Km 17-21 a ritmo M."] })],
    },
  },
  // ---------- DESDE LA SEMANA 7: SOLO MARATÓN, TODO EN ASFALTO ----------
  // Ultravolcanes cancelado (2 dic 2026). Semana tipo: LUN tren superior A opcional · MAR calidad
  // MIÉ fácil · JUE piernas + core A (sin correr) · VIE fácil · SÁB tren superior B opcional · DOM largo
  {
    n: 7, phase: "build", focus: "Entreno abierto de 24 km",
    note: "Cambio de plan: desde esta semana todo es asfalto y solo para el maratón. El sábado 5 corres el entreno abierto de 24 km en el recorrido (salida 5:30 am), que reemplaza el largo del domingo. Como el martes ya tocaban piernas, el jueves va en versión ligera; si el martes hiciste la pesada completa, el jueves haz solo el core.",
    days: {
      mon: MON(),
      tue: [threshold(4, "1.6 km", "1 min de trote", 12), strength("legsHeavy", "normal", { when: "Tarde" }), strength("coreA", "normal", { when: "Tarde" })],
      wed: [easy(11)],
      thu: THU("legsLight"),
      fri: [easy(5, { title: "5 km muy fáciles", purpose: "Soltar las piernas antes del entreno abierto de mañana: corto y suave, sin strides." })],
      sat: [openTraining(7, 24, { segments: ["Todo a ritmo fácil, aunque el grupo vaya más rápido.", "Prioridad de hoy: tolerar 2 GU por hora sin molestias de estómago."] })],
      sun: [strength("upperA", "normal", { optional: true })],
    },
  },
  {
    n: 8, phase: "asim", focus: "Descarga + prueba 10K",
    note: "Descarga. El domingo es la PRUEBA 10K: define los ritmos del bloque específico de maratón. Actualiza la pestaña Ritmos ese mismo día.",
    days: {
      mon: MON_UP("deload"),
      tue: [threshold(5, "3 min", "2 min de trote", 8)],
      wed: [easy(9)],
      thu: THU("legsLight", "deload"),
      fri: [easy(5, { strides: true })],
      sat: SAT_UP("deload"),
      sun: [timeTrial("10K", 15)],
    },
  },
  {
    n: 9, phase: "spec", focus: "Entra el ritmo de maratón",
    days: {
      mon: MON_UP(),
      tue: [marathonPace("2 × 4 km a ritmo maratón", 14, ["2 × 4 km a {M} con 1 km suave entre bloques."])],
      wed: [easy(13)],
      thu: THU("legsHeavy"),
      fri: [easy(6, { strides: true })],
      sat: SAT_UP(),
      sun: [longRun(9, 26, { short: "últimos 8 km a M", segments: ["Km 1-18 fácil.", "Km 19-26 a ritmo M. Toma un gel justo antes del bloque."] })],
    },
  },
  {
    n: 10, phase: "spec", focus: "Bloques M en el largo · Navidad",
    note: "Semana de Navidad: si el jueves 24 tienes compromisos, haz piernas y core el miércoles en la tarde. El rodaje del viernes 25 puede pasar al sábado. El largo del domingo no se mueve.",
    days: {
      mon: MON_UP(),
      tue: [threshold(3, "2.5 km", "2 min de trote", 13)],
      wed: [easy(13)],
      thu: THU("legsHeavy"),
      fri: [easy(6, { strides: true })],
      sat: SAT_UP(),
      sun: [longRun(10, 29, { short: "3 × 4 km a M", segments: ["Km 1-12 fácil.", "3 × 4 km a ritmo M con 1 km fácil entre bloques (km 13-26).", "Km 27-29 fácil."] })],
    },
  },
  {
    n: 11, phase: "asim", focus: "Descarga · Año Nuevo",
    note: "Descarga de fin de año. El viernes 1 de enero es opcional. El domingo es un largo fácil de 16 km para llegar fresco al lunes 4, que es día de calidad: la semana que viene lo importante va de lunes a miércoles por el viaje a Guatemala.",
    days: {
      mon: MON_UP("deload"),
      tue: [threshold(5, "1 km", "1 min de trote", 10)],
      wed: [easy(10)],
      thu: THU("legsLight", "deload"),
      fri: [easy(5, { optional: true, title: "5 km fáciles · opcional (Año Nuevo)" })],
      sat: SAT_UP("deload"),
      sun: [longRun(11, 16)],
    },
  },
  {
    n: 12, phase: "peak", focus: "Semana corta · Guatemala de jueves a domingo",
    note: "De jueves a domingo estás en Guatemala, así que lo importante va de lunes a miércoles: calidad y piernas el lunes, rodaje y tren superior el martes, y el miércoles un largo de 24 km con 10 km a ritmo maratón, que reemplaza el largo de 32 km. Si allá puedes correr, los rodajes del viernes y el domingo son opcionales; si no, no pasa nada: llegas descansado al entreno abierto de 33 km del 17.",
    days: {
      mon: [threshold(4, "2 km", "2 min de trote", 13), strength("legsMaint", "normal", { when: "Tarde" }), strength("coreA", "normal", { when: "Tarde" })],
      tue: [easy(10), strength("upperA")],
      wed: [longRun(12, 24, {
        title: "Largo 24 km · 10 km a ritmo maratón",
        segments: ["Km 1-12 fácil.", "Km 13-22 a ritmo M. Toma un gel justo antes del bloque.", "Km 23-24 fácil."],
        claves: ["Es el largo de la semana: va el miércoles porque el domingo estás en Guatemala."],
      })],
      thu: [GUATE("Día de viaje. Camina, hidrátate y duerme bien: el miércoles fue el largo.")],
      fri: [easy(6, { optional: true, title: "6 km fáciles · opcional (Guatemala)" })],
      sat: [GUATE("Sin entrenamiento.")],
      sun: [easy(8, { optional: true, title: "8 km fáciles · opcional (Guatemala)" })],
    },
  },
  {
    n: 13, phase: "peak", focus: "Entreno abierto de 33 km · ensayo general",
    note: "Semana pico. El domingo 17 es el entreno abierto de 33 km en el recorrido del maratón (salida 5:30 am): tu largo más largo y tu ensayo general con el desayuno, zapatillas, ropa y geles del 14 de febrero. Las piernas del jueves van en versión mantenimiento para llegar fresco.",
    days: {
      mon: MON_UP(),
      tue: [threshold(6, "1 km", "1 min de trote", 12)],
      wed: [easy(13)],
      thu: THU("legsMaint"),
      fri: [easy(6, { strides: true })],
      sat: SAT_UP(),
      sun: [openTraining(13, 33, {
        purpose: "El largo más largo del plan y tu ensayo general, sobre el recorrido real del maratón. Resistencia, nutrición y conocimiento del terreno en una sola sesión.",
        segments: [
          "Todo a ritmo fácil. Los últimos 6 km pueden ir a M + 15 s solo si te sientes bien.",
          "Si el ritmo fácil te lleva a más de 3 h 20 min, está bien: termina tranquilo, no aceleres para cumplir un tiempo.",
        ],
        claves: ["ENSAYO GENERAL: las mismas zapatillas, ropa, geles y desayuno que usarás el 14 de febrero. Nada nuevo."],
      })],
    },
  },
  {
    n: 14, phase: "peak", focus: "La sesión más específica: 12 km a M",
    note: "Sin Ultravolcanes, el domingo 24 es el último largo grande: 28 km con 12 km continuos a ritmo maratón. Sal temprano (4:00-5:00 am) y repite el desayuno del 33K.",
    days: {
      mon: MON_UP(),
      tue: [threshold(5, "1 km", "1 min de trote", 10)],
      wed: [easy(12)],
      thu: THU("legsMaint"),
      fri: [easy(6, { strides: true })],
      sat: SAT_UP(),
      sun: [longRun(14, 28, {
        title: "Largo 28 km · 12 km a ritmo maratón",
        segments: ["Km 1-12 fácil.", "Km 13-24: 12 km continuos a ritmo M. Es la sesión más específica del plan.", "Km 25-28 fácil."],
        claves: ["Si el bloque M sale cómodo y con pulso estable, tu objetivo {MGOAL} es realista. Si no, ajústalo en la pestaña Ritmos."],
      })],
    },
  },
  {
    n: 15, phase: "spec", focus: "Último bloque M con carga",
    note: "Última semana con carga: desde la próxima empieza el taper.",
    days: {
      mon: MON_UP(),
      tue: [marathonPace("2 × 4 km a ritmo maratón", 13, ["2 × 4 km a {M} con 1 km suave."])],
      wed: [easy(12)],
      thu: THU("legsMaint"),
      fri: [easy(6, { strides: true })],
      sat: SAT_UP(),
      sun: [longRun(15, 22, { short: "8 km a M", segments: ["Km 1-12 fácil.", "Km 13-20 a ritmo M.", "Km 21-22 fácil."] })],
    },
  },
  {
    n: 16, phase: "taper", focus: "Taper: menos volumen, misma intensidad",
    note: "Taper (Bosquet 2007): el volumen baja ~30 % pero la intensidad y la frecuencia se mantienen. Vas a sentir piernas raras: es normal.",
    days: {
      mon: MON_UP("taper"),
      tue: [threshold(5, "1 km", "2 min de trote", 11)],
      wed: [easy(9)],
      thu: THU("legsLight", "taper"),
      fri: [easy(6, { strides: true })],
      sat: SAT_UP("taper"),
      sun: [longRun(16, 16, { short: "últimos 5 km a M", segments: ["Km 1-11 fácil.", "Km 12-16 a ritmo M."] })],
    },
  },
  {
    n: 17, phase: "taper", focus: "Semana de carrera",
    note: "Viernes y sábado: carga de carbohidratos (8-10 g/kg al día, ≈620-770 g). Baja fibra y grasa. Sin piernas esta semana: el jueves solo core suave. Toda la semana acuéstate 30 min antes cada noche: el sábado a las 7:30-8:00 pm, alarma a la 1:30 am.",
    days: {
      mon: MON_UP("taper"),
      tue: [marathonPace("2 × 2 km a ritmo maratón + 4 strides", 9, ["2 × 2 km a {M} con 2 min de trote.", "4 strides de 20 s al final."])],
      wed: [easy(6, { strides: true })],
      thu: [strength("coreA", "taper")],
      fri: [rest("Descanso · carga de carbohidratos (día 1)", "Día 1 de carga: 8-10 g de carbohidratos por kg (arroz, pasta, pan, papa, jugos). Poca fibra y grasa. Hidrátate.")],
      sat: [shakeout(4)],
      sun: [marathonRace()],
    },
  },
];

const slug = (s) => (s.kind === "strength" ? s.routine : s.kind);

// Asigna ids estables y títulos de fuerza
export const WEEKS = RAW.map((w) => ({
  ...w,
  days: Object.fromEntries(
    Object.entries(w.days).map(([day, list]) => [
      day,
      list.map((s) => ({
        ...s,
        id: `w${w.n}-${day}-${slug(s)}`,
        title: s.kind === "strength" ? routineFor(s.routine, s.variant).title : s.title,
      })),
    ])
  ),
}));

export const TOTAL_WEEKS = WEEKS.length;
