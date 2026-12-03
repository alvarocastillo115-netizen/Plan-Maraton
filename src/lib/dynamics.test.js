import { describe, it, expect } from "vitest";
import { WEEKS } from "../data/plan.js";
import { emptyState } from "./storage.js";
import { zoneOf, cadenceTarget, dynamicsSeries, dynamicsSummary } from "./dynamics.js";

describe("zonas tipo Garmin", () => {
  it("clasifica tus valores actuales", () => {
    expect(zoneOf("cad", 152)).toBe("Baja");
    expect(zoneOf("cad", "160")).toBe("Mejorable");
    expect(zoneOf("cad", 170)).toBe("Normal");
    expect(zoneOf("gct", 303)).toBe("Mejorable");
    expect(zoneOf("gct", 310)).toBe("Baja");
    expect(zoneOf("vr", "9,5")).toBe("Mejorable");
    expect(zoneOf("vo", 9.2)).toBe("Normal");
    expect(zoneOf("stride", 0.97)).toBeNull();
    expect(zoneOf("cad", "")).toBeNull();
  });
});

describe("meta de cadencia", () => {
  it("sube por etapas desde el 7 de diciembre", () => {
    expect(cadenceTarget(new Date(2026, 11, 2))).toBeNull();
    expect(cadenceTarget(new Date(2026, 11, 10))).toMatchObject({ min: 158, max: 160 });
    expect(cadenceTarget(new Date(2027, 0, 17))).toMatchObject({ min: 163, max: 165 });
  });
});

describe("serie y tendencia", () => {
  const w7 = WEEKS[6];
  const w8 = WEEKS[7];
  const w9 = WEEKS[8];
  const ids = [w7.days.wed[0].id, w8.days.wed[0].id, w9.days.wed[0].id, w8.days.tue[0].id];
  const st = {
    ...emptyState(),
    logs: {
      [ids[0]]: { dyn: { cad: "152", gct: "303", stride: "0.97" } },
      [ids[1]]: { dyn: { cad: "156", gct: "298" } },
      [ids[2]]: { dyn: { cad: "160", gct: "290" } },
      [ids[3]]: { dyn: { cad: "170" } }, // calidad: no cuenta en "solo fáciles"
    },
  };

  it("ordena por fecha y filtra rodajes fáciles", () => {
    expect(dynamicsSeries(WEEKS, st).map((x) => x.s.id)).toEqual([ids[0], ids[3], ids[1], ids[2]]);
    expect(dynamicsSeries(WEEKS, st, { easyOnly: true }).map((x) => x.s.id)).toEqual([ids[0], ids[1], ids[2]]);
  });

  it("detecta mejora según la dirección de cada métrica", () => {
    const series = dynamicsSeries(WEEKS, st, { easyOnly: true });
    const cad = dynamicsSummary(series, "cad");
    expect(cad.last).toBe(160);
    expect(cad.change).toBe(8);
    expect(cad.trend).toBe("mejora");
    expect(dynamicsSummary(series, "gct").trend).toBe("mejora");
    const stride = dynamicsSummary(series, "stride");
    expect(stride.points).toHaveLength(1);
    expect(stride.trend).toBeNull();
    expect(dynamicsSummary(series, "vo").last).toBeNull();
  });
});
