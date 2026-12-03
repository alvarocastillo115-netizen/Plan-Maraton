import { describe, it, expect } from "vitest";
import { WEEKS, PHASES } from "./plan.js";
import { routineFor } from "./strength.js";
import { RACES } from "../config.js";
import { computeTraining } from "../lib/paces.js";
import { DEFAULT_SETTINGS } from "../config.js";
import { DAY_KEYS, sessionDate, startDate, fromParts, daysBetween } from "../lib/dates.js";
import { allSessions, plannedKm } from "../lib/stats.js";

const tokens = computeTraining(DEFAULT_SETTINGS).tokens;
const flat = WEEKS.flatMap((w) => DAY_KEYS.flatMap((d) => (w.days[d] || []).map((s) => ({ s, w, d, date: sessionDate(w.n, d) }))));
const hard = (s) =>
  !s.optional && (s.kind === "race" || s.kind === "test" || ["T", "I", "M"].includes(s.intensity) || s.intensity === "mix" || s.km >= 20);


// Desde la semana 7: solo maratón y todo en asfalto
const NEW = WEEKS.filter((w) => w.n >= 7);
const onDate = (y, m, d) => flat.filter((x) => daysBetween(x.date, new Date(y, m, d)) === 0);

describe("calendario", () => {
  it("17 semanas que empiezan el lunes 19 oct 2026", () => {
    expect(WEEKS).toHaveLength(17);
    expect(startDate().getDay()).toBe(1);
    expect(startDate().toDateString()).toBe(new Date(2026, 9, 19).toDateString());
    WEEKS.forEach((w, i) => expect(w.n).toBe(i + 1));
  });

  it("una sola carrera: el maratón, domingo 14 feb (semana 17)", () => {
    expect(RACES).toHaveLength(1);
    const races = flat.filter((x) => x.s.kind === "race");
    expect(races).toHaveLength(1);
    const [mar] = races;
    expect(daysBetween(mar.date, fromParts(RACES[0].date))).toBe(0);
    expect([mar.w.n, mar.d]).toEqual([17, "sun"]);
    expect(mar.date.getDay()).toBe(0);
  });

  it("todas las semanas tienen una fase válida y los 7 días definidos", () => {
    for (const w of WEEKS) {
      expect(PHASES[w.phase]).toBeTruthy();
      for (const d of DAY_KEYS) expect(Array.isArray(w.days[d])).toBe(true);
    }
  });

  it("entrenos abiertos: sáb 5 dic 24 km y dom 17 ene 33 km", () => {
    const [dec] = onDate(2026, 11, 5);
    const [jan] = onDate(2027, 0, 17);
    expect(dec.s.km).toBe(24);
    expect(jan.s.km).toBe(33);
    for (const x of [dec, jan]) expect(x.s.title).toMatch(/ENTRENO ABIERTO/);
  });

  it("Guatemala (jue 7 - dom 10 ene): sin sesiones obligatorias; el largo va el miércoles", () => {
    for (let d = 7; d <= 10; d++) {
      for (const x of onDate(2027, 0, d)) expect(x.s.kind === "rest" || x.s.optional, x.s.id).toBe(true);
    }
    const [wed] = onDate(2027, 0, 6);
    expect(wed.s.km).toBeGreaterThanOrEqual(20);
  });
});

describe("integridad de sesiones", () => {
  it("ids únicos", () => {
    const ids = flat.map((x) => x.s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cada sesión de carrera tiene detalle completo y todas las rutinas existen", () => {
    for (const { s } of flat) {
      if (s.kind === "strength") {
        const r = routineFor(s.routine, s.variant);
        expect(r.exercises.length).toBeGreaterThan(0);
        r.exercises.forEach((e) => expect(e.sets).toBeGreaterThanOrEqual(1));
      } else {
        expect(s.det.objetivo).toBeTruthy();
        expect(s.det.ejecucion.length).toBeGreaterThan(0);
        expect(s.det.claves.length).toBeGreaterThan(0);
      }
    }
  });

  it("todos los tokens de texto se pueden resolver", () => {
    const texts = [];
    for (const { s } of flat) {
      texts.push(s.title);
      if (s.det) texts.push(s.det.objetivo, s.det.calentamiento, ...s.det.ejecucion, ...s.det.claves);
    }
    WEEKS.forEach((w) => w.note && texts.push(w.note));
    for (const t of texts) {
      for (const [, k] of t.matchAll(/\{([A-Z_]+)\}/g)) expect(tokens[k], `token {${k}} en "${t}"`).toBeDefined();
    }
  });

  it("desde la semana 7 no hay trail ni Ultravolcanes: todo en asfalto", () => {
    for (const { s, w } of flat) {
      if (w.n < 7 || s.kind === "strength" || s.kind === "rest") continue;
      expect(s.surface, s.id).toBe("asfalto");
      expect(s.dplus, s.id).toBe(0);
    }
  });

  it("semana tipo: lunes y sábado solo tren superior opcional; miércoles y viernes solo correr; jueves piernas + core sin correr", () => {
    for (const w of NEW.filter((x) => ![7, 12, 17].includes(x.n))) {
      for (const d of ["mon", "sat"]) {
        expect(w.days[d].map((s) => s.routine), `semana ${w.n} ${d}`).toEqual([d === "mon" ? "upperA" : "upperB"]);
        expect(w.days[d][0].optional).toBe(true);
      }
      for (const d of ["wed", "fri"]) expect(w.days[d].every((s) => s.kind === "run"), `semana ${w.n} ${d}`).toBe(true);
      const thu = w.days.thu.map((s) => s.routine);
      expect(thu[0], `semana ${w.n}`).toMatch(/^legs/);
      expect(thu[1]).toBe("coreA");
      expect(w.days.thu.some((s) => s.km > 0)).toBe(false);
      expect(w.days.tue.every((s) => s.kind !== "strength"), `semana ${w.n} martes`).toBe(true);
    }
  });

  it("desde la semana 7: 4 días de carrera obligatorios (3 en Año Nuevo y en la semana de Guatemala)", () => {
    for (const w of NEW) {
      const runDays = DAY_KEYS.filter((d) => w.days[d].some((s) => s.km > 0 && !s.optional));
      expect(runDays.length, `semana ${w.n}`).toBe([11, 12].includes(w.n) ? 3 : 4);
    }
  });

  it("nunca hay dos días seguidos con sesión dura", () => {
    const byDate = new Map();
    for (const x of flat) if (hard(x.s)) byDate.set(daysBetween(startDate(), x.date), x);
    for (const [i, x] of byDate) expect(byDate.has(i + 1), `${x.s.id} seguido de otra sesión dura`).toBe(false);
  });

  it("la fuerza de piernas nunca va el sábado, ni el día antes de un largo, ni en la semana del maratón", () => {
    for (const { s, d, w, date } of flat) {
      if (!s.routine?.startsWith("legs")) continue;
      expect(d).not.toBe("sat");
      expect(w.n).not.toBe(17);
      const next = flat.filter((x) => daysBetween(date, x.date) === 1);
      expect(next.some((x) => x.s.km >= 20), `${s.id} antes de un largo`).toBe(false);
    }
  });

  it("tibias: sin saltos en las rutinas de piernas que se usan desde la semana 7, y siempre sóleo y tibial", () => {
    const used = new Set(flat.filter((x) => x.w.n >= 7 && x.s.routine?.startsWith("legs")).map((x) => x.s.routine));
    for (const r of used) {
      const ids = routineFor(r).exercises.map((e) => e.id);
      expect(ids, r).not.toContain("pogo");
      expect(ids, r).toEqual(expect.arrayContaining(["soleus", "tib"]));
    }
  });
});

describe("carga", () => {
  const longest = (w) => Math.max(...allSessions(w).filter((s) => s.kind === "run" && !s.optional).map((s) => s.km));

  it("la tirada larga nunca supera en más de 15 % la más larga de las 4 semanas anteriores", () => {
    for (let i = 4; i < 16; i++) {
      const prevMax = Math.max(...WEEKS.slice(i - 4, i).map(longest));
      expect(longest(WEEKS[i]), `semana ${i + 1}`).toBeLessThanOrEqual(prevMax * 1.15);
    }
  });

  it("el largo más largo es el entreno abierto de 33 km (semana 13) y el pico semanal desde la semana 7 es ≤ 66 km", () => {
    const max = Math.max(...WEEKS.slice(0, 16).map(longest));
    expect(max).toBe(33);
    expect(longest(WEEKS[12])).toBe(33);
    expect(Math.max(...NEW.map(plannedKm))).toBeLessThanOrEqual(66);
  });

  it("las semanas de asimilación bajan al menos 15 % respecto a la anterior", () => {
    for (const w of WEEKS.filter((x) => x.phase === "asim")) {
      expect(plannedKm(w)).toBeLessThanOrEqual(plannedKm(WEEKS[w.n - 2]) * 0.85);
    }
  });

  it("taper: semana 16 ≤ 80 % del pico y semana 17 (sin el maratón) ≤ 50 %", () => {
    const peak = Math.max(...NEW.map(plannedKm));
    expect(plannedKm(WEEKS[15])).toBeLessThanOrEqual(peak * 0.8);
    const w17 = plannedKm(WEEKS[16]) - 42.2;
    expect(w17).toBeLessThanOrEqual(peak * 0.5);
  });
});
