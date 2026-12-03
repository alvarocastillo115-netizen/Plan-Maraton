// ---------- DINÁMICA DE CARRERA (métricas del Garmin) ----------
// Se registran al final de cada carrera en state.logs[id].dyn = { cad, gct, vr, vo, stride }.
// Zonas: rangos de referencia que usa Garmin Connect (aproximados). "better" indica qué dirección es mejora.
import { DAY_KEYS, sessionDate, daysBetween } from "./dates.js";

const ZONE_LABELS = ["Baja", "Mejorable", "Normal", "Buena", "Excelente"];

export const DYN_METRICS = [
  // cortes de menor a mayor; para "up" el valor alto es mejor, para "down" el bajo
  { id: "cad", label: "Cadencia", unit: "spm", step: 1, better: "up", cuts: [153, 164, 174, 184], placeholder: "152" },
  { id: "gct", label: "Tiempo de contacto", unit: "ms", step: 1, better: "down", cuts: [208, 241, 273, 306], placeholder: "303" },
  { id: "vr", label: "Relación vertical", unit: "%", step: 0.1, better: "down", cuts: [6.1, 7.5, 8.7, 10.2], placeholder: "9.5" },
  { id: "vo", label: "Oscilación vertical", unit: "cm", step: 0.1, better: "down", cuts: [6.4, 8.2, 9.8, 11.6], placeholder: "9.2" },
  { id: "stride", label: "Longitud de zancada", unit: "m", step: 0.01, better: null, cuts: null, placeholder: "0.97" },
];

export const metricById = (id) => DYN_METRICS.find((m) => m.id === id);

export const parseNum = (v) => {
  const n = parseFloat(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : null;
};

// Zona tipo Garmin, como texto (nunca solo color)
export function zoneOf(metricId, value) {
  const m = metricById(metricId);
  const v = parseNum(value);
  if (!m?.cuts || v === null) return null;
  const below = m.cuts.filter((c) => v >= c).length; // 0..4 de menor a mayor valor
  return ZONE_LABELS[m.better === "up" ? below : 4 - below];
}

// Meta de cadencia para los rodajes fáciles según la fecha (progresión de 5-10 %)
export const CADENCE_TARGETS = [
  { from: [2026, 11, 7], to: [2026, 11, 20], min: 158, max: 160 },
  { from: [2026, 11, 21], to: [2027, 1, 14], min: 163, max: 165 },
];

export function cadenceTarget(date) {
  for (const t of CADENCE_TARGETS) {
    const from = new Date(...t.from);
    const to = new Date(...t.to);
    if (daysBetween(from, date) >= 0 && daysBetween(date, to) >= 0) return t;
  }
  return null;
}

// Serie cronológica de carreras con al menos una métrica registrada
export function dynamicsSeries(weeks, state, { easyOnly = false } = {}) {
  const out = [];
  for (const w of weeks) {
    for (const d of DAY_KEYS) {
      for (const s of w.days[d] || []) {
        if (!(s.km > 0)) continue;
        if (easyOnly && s.intensity !== "E") continue;
        const dyn = state.logs[s.id]?.dyn;
        if (!dyn) continue;
        const values = Object.fromEntries(DYN_METRICS.map((m) => [m.id, parseNum(dyn[m.id])]));
        if (Object.values(values).every((v) => v === null)) continue;
        out.push({ s, w, d, date: sessionDate(w.n, d), values });
      }
    }
  }
  return out;
}

const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;

// Resumen por métrica: último valor y cambio entre el promedio de las 3 primeras y las 3 últimas
export function dynamicsSummary(series, metricId) {
  const m = metricById(metricId);
  const pts = series.filter((x) => x.values[metricId] !== null).map((x) => ({ date: x.date, s: x.s, v: x.values[metricId] }));
  if (!pts.length) return { metric: m, points: [], last: null, change: null, trend: null };
  const last = pts[pts.length - 1].v;
  if (pts.length < 2) return { metric: m, points: pts, last, change: null, trend: null };
  const k = Math.min(3, Math.floor(pts.length / 2)) || 1;
  const change = mean(pts.slice(-k).map((p) => p.v)) - mean(pts.slice(0, k).map((p) => p.v));
  // cambios menores al 1 % se consideran estables
  const flat = Math.abs(change) < Math.abs(mean(pts.map((p) => p.v))) * 0.01;
  let trend;
  if (flat) trend = "estable";
  else if (!m.better) trend = "cambio"; // la zancada no tiene una dirección "buena" por sí sola
  else trend = (change > 0) === (m.better === "up") ? "mejora" : "empeora";
  return { metric: m, points: pts, last, change, trend };
}
