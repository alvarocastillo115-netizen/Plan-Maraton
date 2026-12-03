import { useState } from "react";
import { DYN_METRICS, dynamicsSeries, dynamicsSummary, cadenceTarget, zoneOf } from "../lib/dynamics.js";
import { fmtDate } from "../lib/dates.js";

const W = 150;
const H = 40;
const PAD = 6;

const fmt = (m, v) => (m.step === 0.01 ? v.toFixed(2) : m.step < 1 ? v.toFixed(1) : String(Math.round(v)));

// Mini línea de una sola métrica (cada métrica tiene su propio eje: nunca se mezclan unidades)
function Spark({ points, metric, band }) {
  const vals = points.map((p) => p.v).concat(band ? [band.min, band.max] : []);
  let lo = Math.min(...vals);
  let hi = Math.max(...vals);
  if (hi === lo) { lo -= metric.step * 5; hi += metric.step * 5; }
  const x = (i) => (points.length === 1 ? W / 2 : PAD + (i * (W - 2 * PAD)) / (points.length - 1));
  const y = (v) => H - PAD - ((v - lo) / (hi - lo)) * (H - 2 * PAD);
  const d = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  const last = points.length - 1;
  return (
    <svg className="spark" viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={`${metric.label}: ${points.map((p) => fmt(metric, p.v)).join(", ")} ${metric.unit}`}>
      {band && <rect x={0} y={y(band.max)} width={W} height={Math.max(2, y(band.min) - y(band.max))} className="spark-band" rx={2} />}
      {points.length > 1 && <path d={d} className="spark-line" />}
      <circle cx={x(last)} cy={y(points[last].v)} r={4} className="spark-dot" />
      {points.map((p, i) => (
        <circle key={i} cx={x(i)} cy={y(p.v)} r={9} className="spark-hit">
          <title>{`${fmtDate(p.date)} · ${fmt(metric, p.v)} ${metric.unit}`}</title>
        </circle>
      ))}
    </svg>
  );
}

function trendText(sum) {
  const m = sum.metric;
  if (sum.change === null) return "Necesita al menos 2 registros para ver la tendencia";
  const sign = sum.change > 0 ? "+" : "−";
  return `${sign}${fmt(m, Math.abs(sum.change))} ${m.unit} vs. tus primeras · ${sum.trend}`;
}

export default function Dynamics({ weeks, state, now }) {
  const [easyOnly, setEasyOnly] = useState(true);
  const series = dynamicsSeries(weeks, state, { easyOnly });
  const target = cadenceTarget(now);

  return (
    <div className="card">
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 8 }}>
        <div className="card-title" style={{ marginBottom: 0 }}>Dinámica de carrera</div>
        <div className="seg" role="group" aria-label="Carreras incluidas">
          <button className={easyOnly ? "on" : ""} aria-pressed={easyOnly} onClick={() => setEasyOnly(true)}>Fáciles</button>
          <button className={!easyOnly ? "on" : ""} aria-pressed={!easyOnly} onClick={() => setEasyOnly(false)}>Todas</button>
        </div>
      </div>

      {series.length === 0 ? (
        <p className="hint">
          {easyOnly
            ? "Aún no hay rodajes fáciles con métricas. Al terminar cada carrera, abre la sesión y llena la sección Dinámica de carrera con los promedios del Garmin."
            : "Aún no hay carreras con métricas. Al terminar cada carrera, abre la sesión y llena la sección Dinámica de carrera con los promedios del Garmin."}
        </p>
      ) : (
        <div className="dyn-list">
          {DYN_METRICS.map((m) => {
            const sum = dynamicsSummary(series, m.id);
            if (!sum.points.length) return null;
            const band = m.id === "cad" && easyOnly ? target : null;
            const zone = zoneOf(m.id, sum.last);
            return (
              <div className="dyn-row" key={m.id}>
                <div className="dyn-info">
                  <span className="kv-lab">{m.label}{zone ? ` · ${zone}` : ""}</span>
                  <span className="dyn-val">{fmt(m, sum.last)} <small>{m.unit}</small></span>
                  <span className="dyn-sub">{trendText(sum)}</span>
                </div>
                <Spark points={sum.points} metric={m} band={band} />
              </div>
            );
          })}
        </div>
      )}

      <p className="hint" style={{ marginTop: 8 }}>
        Compara el promedio de tus últimas 3 carreras con el de las 3 primeras. La cadencia depende del ritmo: compara fáciles con fáciles.
        {target && easyOnly ? ` La franja gris es tu meta de cadencia actual en fáciles (${target.min}-${target.max} spm).` : ""}
      </p>
    </div>
  );
}
