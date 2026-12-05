import React from "react";
import { theme, fr } from "../theme";

export type Curve = { fn: (t: number) => number; color: string; progress: number; width?: number; dashed?: boolean; jumpAtZero?: boolean };
export type HLine = { y: number; label?: string; color?: string; opacity?: number };
export type Region = { t0: number; t1: number; color: string; label: string; opacity: number };
export type Marker = { t: number; y: number; color: string; opacity: number; r?: number; label?: React.ReactNode; dx?: number; dy?: number };

/**
 * Graphe mathématiquement exact : les courbes sont échantillonnées à partir de la fonction.
 * Axes : t en secondes (virgule décimale), grandeur y avec son unité.
 */
export const Graph: React.FC<{
  w: number; h: number; tMax: number; yMax: number;
  xTicks: number[]; yTicks: number[]; xLabel: string; yLabel: React.ReactNode; yUnit: string;
  yFmt?: (v: number) => string;
  curves: Curve[]; hlines?: HLine[]; regions?: Region[]; markers?: Marker[];
  axes?: number; caption?: string; style?: React.CSSProperties;
}> = ({ w, h, tMax, yMax, xTicks, yTicks, xLabel, yLabel, yUnit, yFmt = (v) => fr(v, 0), curves, hlines = [], regions = [], markers = [], axes = 1, caption, style }) => {
  const m = { l: 90, r: 40, t: 50, b: 70 };
  const pw = w - m.l - m.r, ph = h - m.t - m.b;
  const X = (t: number) => m.l + (t / tMax) * pw;
  const Y = (v: number) => m.t + ph - (v / yMax) * ph;
  const N = 300;

  const curvePath = (c: Curve) => {
    const tEnd = tMax * Math.max(0, Math.min(1, c.progress));
    if (tEnd <= 0) return "";
    const pts: string[] = [];
    if (c.jumpAtZero) pts.push(`M${X(0)},${Y(0)} L${X(0)},${Y(c.fn(0))}`);
    for (let k = 0; k <= N; k++) {
      const t = (tEnd * k) / N;
      pts.push(`${k === 0 && !c.jumpAtZero ? "M" : "L"}${X(t).toFixed(1)},${Y(c.fn(t)).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  return (
    <svg width={w} height={h} style={{ overflow: "visible", ...style }}>
      <rect x={m.l} y={m.t} width={pw} height={ph} fill={theme.panel} opacity={axes} />
      {regions.map((r, k) => (
        <g key={k} opacity={r.opacity}>
          <rect x={X(r.t0)} y={m.t} width={X(r.t1) - X(r.t0)} height={ph} fill={r.color} opacity={0.14} />
          <text x={(X(r.t0) + X(r.t1)) / 2} y={m.t + 34} textAnchor="middle" fontSize={24} fontWeight={600} fill={r.color}>{r.label}</text>
        </g>
      ))}
      <g opacity={axes}>
        {xTicks.map((t) => (
          <g key={`x${t}`}>
            <line x1={X(t)} y1={m.t} x2={X(t)} y2={m.t + ph} stroke={theme.grid} strokeWidth={1.5} />
            <text x={X(t)} y={m.t + ph + 32} textAnchor="middle" fontSize={22} fill={theme.gray}>{fr(t, t === 0 ? 0 : 1)}</text>
          </g>
        ))}
        {yTicks.map((v) => (
          <g key={`y${v}`}>
            <line x1={m.l} y1={Y(v)} x2={m.l + pw} y2={Y(v)} stroke={theme.grid} strokeWidth={1.5} />
            <text x={m.l - 14} y={Y(v) + 8} textAnchor="end" fontSize={22} fill={theme.gray}>{yFmt(v)}</text>
          </g>
        ))}
        <line x1={m.l} y1={m.t + ph} x2={m.l + pw + 20} y2={m.t + ph} stroke={theme.navy} strokeWidth={3} />
        <line x1={m.l} y1={m.t + ph} x2={m.l} y2={m.t - 20} stroke={theme.navy} strokeWidth={3} />
        <polygon points={`${m.l + pw + 30},${m.t + ph} ${m.l + pw + 16},${m.t + ph - 7} ${m.l + pw + 16},${m.t + ph + 7}`} fill={theme.navy} />
        <polygon points={`${m.l},${m.t - 30} ${m.l - 7},${m.t - 16} ${m.l + 7},${m.t - 16}`} fill={theme.navy} />
        <text x={m.l + pw + 30} y={m.t + ph + 60} textAnchor="end" fontSize={24} fill={theme.navy}>{xLabel}</text>
        <text x={m.l + 14} y={m.t - 18} fontSize={26} fill={theme.navy}>{yLabel} <tspan fontSize={22} fill={theme.gray}>({yUnit})</tspan></text>
      </g>
      {hlines.map((l, k) => (
        <g key={k} opacity={l.opacity ?? 1}>
          <line x1={m.l} y1={Y(l.y)} x2={m.l + pw} y2={Y(l.y)} stroke={l.color ?? theme.gray} strokeWidth={2.5} strokeDasharray="10 8" />
          {l.label && <text x={m.l + pw - 8} y={Y(l.y) - 12} textAnchor="end" fontSize={24} fill={l.color ?? theme.gray} fontWeight={600}>{l.label}</text>}
        </g>
      ))}
      {curves.map((c, k) => (
        <path key={k} d={curvePath(c)} fill="none" stroke={c.color} strokeWidth={c.width ?? 5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={c.dashed ? "12 10" : undefined} />
      ))}
      {markers.map((mk, k) => (
        <g key={k} opacity={mk.opacity}>
          <circle cx={X(mk.t)} cy={Y(mk.y)} r={mk.r ?? 10} fill={mk.color} />
          {mk.label && <text x={X(mk.t) + (mk.dx ?? 18)} y={Y(mk.y) + (mk.dy ?? -16)} fontSize={24} fontWeight={600} fill={mk.color}>{mk.label}</text>}
        </g>
      ))}
      {caption && <text x={m.l + pw} y={m.t + ph - 14} textAnchor="end" fontSize={19} fill={theme.gray} opacity={axes}>{caption}</text>}
    </svg>
  );
};
