import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Eq, hl } from "../components/Eq";
import { theme } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";
import { MEAS, qOf, frn } from "./capData";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Graphe q = f(u_C) : u_C de 0 à 6 V, q de 0 à 600 µC. */
const G = { x0: 1090, x1: 1790, y0: 640, y1: 190 };
const X = (u: number) => G.x0 + (u / 6) * (G.x1 - G.x0);
const Y = (q: number) => G.y0 - (q / 600) * (G.y0 - G.y1);

export const SCapRelation: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const [b0, b1, b2, b3, b4, b5, b6] = beats;
  const ex = prog(f, b1 + 20, 15) * (1 - prog(f, b2 + 10, 15)); // ligne t = 4 s surlignée
  const qCol = (k: number) => prog(f, b1 + 60 + 22 * k, 12);
  const axes = prog(f, b2, 20);
  const pt = (k: number) => prog(f, b2 + 40 + 22 * k, 12);
  const line = interpolate(f, [b3 + 30, b3 + 90], [0, 1], clamp);
  const read = interpolate(f, [b5 + 40, b5 + 110], [0, 1], clamp);
  const pink = prog(f, b4 + 20, 15);

  return (
    <AbsoluteFill>
      {/* q = I0 t */}
      <div style={{ position: "absolute", left: 90, top: 135, display: "flex", alignItems: "baseline", gap: 26, ...appear(prog(f, b0 + 15, 20)) }}>
        <Eq tex={`q = ${hl("I_0", "orange", prog(f, b0 + 60, 15))}\\,t`} size={54} />
        <span style={{ fontSize: 24, color: theme.gray }}>(I<sub>0</sub> constante, q(0) = 0)</span>
      </div>
      {/* tableau */}
      <div style={{ position: "absolute", left: 90, top: 240, width: 760, fontSize: 30, background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 6px 18px rgba(11,31,58,0.08)", ...appear(prog(f, b0 + 40, 20)) }}>
        <div style={{ display: "flex", background: theme.navy, color: "#fff", fontWeight: 700 }}>
          <div style={{ flex: 1, padding: "10px 0", textAlign: "center" }}>t (s)</div>
          <div style={{ flex: 1, padding: "10px 0", textAlign: "center" }}><i>u</i><sub>C</sub> (V)</div>
          <div style={{ flex: 1.3, padding: "10px 0", textAlign: "center", background: "#7A4B00" }}><i>q</i> = <i>I</i><sub>0</sub>·<i>t</i> (µC)</div>
        </div>
        {MEAS.map((m, k) => (
          <div key={k} style={{ display: "flex", borderTop: `1px solid ${theme.grid}`, background: m.t === 4 ? `rgba(255,226,40,${0.6 * ex})` : undefined }}>
            <div style={{ flex: 1, padding: "7px 0", textAlign: "center" }}>{m.t}</div>
            <div style={{ flex: 1, padding: "7px 0", textAlign: "center" }}>{frn(m.u, 2)}</div>
            <div style={{ flex: 1.3, padding: "7px 0", textAlign: "center", fontWeight: 700, color: "#7A4B00", opacity: qCol(k) }}>{qOf(m.t).toFixed(0)}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 90, top: 760, ...appear(prog(f, b1 + 40, 20)), opacity: prog(f, b1 + 40, 20) * (1 - prog(f, b6, 15)) }}>
        <Eq tex="t = 4\ \mathrm{s} :\ q = 50\times10^{-6}\times 4 = 2{,}00\times10^{-4}\ \mathrm{C} = 200\ \mu\mathrm{C}" size={30} />
      </div>
      <div style={{ position: "absolute", left: 90, top: 760, ...appear(prog(f, b6 + 10, 20)) }}>
        <div style={{ background: "#EAF1FD", borderRadius: 12, padding: "10px 22px", display: "flex", gap: 30, alignItems: "center" }}>
          <span style={{ fontSize: 26, color: theme.blue, fontWeight: 600 }}>Unité : le farad (F)</span>
          <Eq tex="1\ \mathrm{F} = 1\ \mathrm{C\cdot V^{-1}}" size={32} color={theme.blue} />
          <Eq tex="1\ \mu\mathrm{F} = 10^{-6}\ \mathrm{F}" size={28} color={theme.blue} />
        </div>
      </div>

      {/* graphe q = f(u_C) */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: axes }}>
        <rect x={G.x0} y={G.y1} width={G.x1 - G.x0} height={G.y0 - G.y1} fill="#fff" />
        {[0, 1, 2, 3, 4, 5, 6].map((u) => (
          <g key={`u${u}`}>
            <line x1={X(u)} y1={G.y1} x2={X(u)} y2={G.y0} stroke={theme.grid} strokeWidth={1.5} />
            <text x={X(u)} y={G.y0 + 32} textAnchor="middle" fontSize={22} fill={theme.gray} fontFamily={theme.font}>{u}</text>
          </g>
        ))}
        {[0, 100, 200, 300, 400, 500, 600].map((q) => (
          <g key={`q${q}`}>
            <line x1={G.x0} y1={Y(q)} x2={G.x1} y2={Y(q)} stroke={theme.grid} strokeWidth={1.5} />
            <text x={G.x0 - 14} y={Y(q) + 8} textAnchor="end" fontSize={22} fill={theme.gray} fontFamily={theme.font}>{q}</text>
          </g>
        ))}
        <line x1={G.x0} y1={G.y0} x2={G.x1 + 24} y2={G.y0} stroke={theme.navy} strokeWidth={3} />
        <line x1={G.x0} y1={G.y0} x2={G.x0} y2={G.y1 - 24} stroke={theme.navy} strokeWidth={3} />
        <text x={G.x1 + 20} y={G.y0 + 60} textAnchor="end" fontSize={26} fill={theme.navy} fontFamily="Georgia, serif" fontStyle="italic">u<tspan fontSize={18} dy={6}>C</tspan><tspan dy={-6} fontStyle="normal" fontFamily={theme.font}> (V)</tspan></text>
        <text x={G.x0 - 10} y={G.y1 - 36} textAnchor="middle" fontSize={26} fill={"#7A4B00"} fontFamily="Georgia, serif" fontStyle="italic">q<tspan fontStyle="normal" fontFamily={theme.font}> (µC)</tspan></text>
        {/* droite modélisée q = 100 µF × u_C */}
        <line x1={X(0)} y1={Y(0)} x2={X(6 * line)} y2={Y(600 * line)} stroke={theme.red} strokeWidth={4} opacity={line > 0 ? 1 : 0} />
        {/* lecture graphique à u_C = 4 V */}
        <g opacity={read > 0 ? 1 : 0}>
          <line x1={X(4)} y1={Y(0)} x2={X(4)} y2={Y(400 * Math.min(1, read * 2))} stroke={theme.blue} strokeWidth={3} strokeDasharray="10 7" />
          <line x1={X(4)} y1={Y(400)} x2={X(4 - 4 * Math.max(0, read * 2 - 1))} y2={Y(400)} stroke={theme.blue} strokeWidth={3} strokeDasharray="10 7" />
          <text x={X(4) + 10} y={Y(0) - 12} fontSize={22} fill={theme.blue} fontWeight={700} fontFamily={theme.font}>4 V</text>
          <text x={X(0) + 10} y={Y(400) - 12} fontSize={22} fill={theme.blue} fontWeight={700} fontFamily={theme.font} opacity={read >= 1 ? 1 : 0}>400 µC</text>
        </g>
        {MEAS.map((m, k) => (
          <g key={k} opacity={pt(k)}>
            <line x1={X(m.u) - 9} y1={Y(qOf(m.t)) - 9} x2={X(m.u) + 9} y2={Y(qOf(m.t)) + 9} stroke={theme.navy} strokeWidth={4} />
            <line x1={X(m.u) - 9} y1={Y(qOf(m.t)) + 9} x2={X(m.u) + 9} y2={Y(qOf(m.t)) - 9} stroke={theme.navy} strokeWidth={4} />
          </g>
        ))}
      </svg>
      <div style={{ position: "absolute", left: 1240, top: 205, ...appear(prog(f, b3 + 100, 20)), fontSize: 24, color: theme.red, fontWeight: 600, background: "rgba(255,255,255,0.9)", padding: "4px 12px", borderRadius: 8 }}>
        droite passant par l'origine
      </div>
      <div style={{ position: "absolute", left: 1010, top: 690, ...appear(prog(f, b4 + 10, 24)) }}>
        <Eq tex={`q = ${hl("C", "pink", pink)}\\,u_C`} size={56} boxed boxColor={theme.red} />
      </div>
      <div style={{ position: "absolute", left: 1010, top: 818, ...appear(prog(f, b5 + 120, 20)) }}>
        <Eq tex={`${hl("C", "pink", pink)} = \\dfrac{\\Delta q}{\\Delta u_C} = \\dfrac{400\\times10^{-6}}{4} = 1{,}0\\times10^{-4}\\ \\mathrm{F} = 100\\ \\mu\\mathrm{F}`} size={30} />
      </div>
    </AbsoluteFill>
  );
};
