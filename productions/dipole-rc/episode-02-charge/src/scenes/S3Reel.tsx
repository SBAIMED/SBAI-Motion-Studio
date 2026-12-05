import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Circuit } from "../components/Circuit";
import { theme, uC, PHYS } from "../theme";
import { prog } from "../anim";
import { SceneProps } from "./types";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Bornes (coordonnées écran) : chaque fil relie exactement deux bornes du montage. */
const P = {
  genPlus: [372, 545], genMinus: [372, 610],
  k1: [505, 262], k2: [625, 262], kC: [565, 352],
  rL: [790, 282], rR: [990, 282],
  cPlus: [1180, 545], cMinus: [1300, 545],
  ea0: [700, 600], gnd: [790, 600], usb: [916, 635], pcUsb: [1480, 649],
} as const;
export type Pt = readonly [number, number];

export const Wire: React.FC<{ a: Pt; b: Pt; c1: Pt; c2: Pt; color: string; p: number; w?: number; d?: string }> = ({ a, b, c1, c2, color, p, w = 7, d }) => {
  const path = d ?? `M${a[0]} ${a[1]} C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${b[0]} ${b[1]}`;
  return (
  <g opacity={p > 0 ? 1 : 0}>
    <path d={path} fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth={w + 3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} transform="translate(3,5)" />
    <path d={path} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    <circle cx={a[0]} cy={a[1]} r={9} fill={color} stroke="#333" strokeWidth={1.5} />
    {p > 0.98 && <circle cx={b[0]} cy={b[1]} r={9} fill={color} stroke="#333" strokeWidth={1.5} />}
  </g>
  );
};

export const Socket: React.FC<{ at: Pt; color: string; label?: string; dy?: number; dx?: number; fill?: string }> = ({ at, color, label, dy = 30, dx = 0, fill = theme.ink }) => (
  <g>
    <circle cx={at[0]} cy={at[1]} r={13} fill={color} stroke="#222" strokeWidth={2} />
    <circle cx={at[0]} cy={at[1]} r={5} fill="#111" />
    {label && <text x={at[0] + dx} y={at[1] + dy + (dx ? 7 : 0)} textAnchor="middle" fontSize={20} fontWeight={700} fill={fill} fontFamily={theme.font}>{label}</text>}
  </g>
);

export const Tag: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={22} fontWeight={600} fill={theme.navy} fontFamily={theme.font}>{children}</text>
);

export const S3Reel: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const [b0, b1, b2, b3, b4, b5, b6] = beats;
  const show = (k: number) => prog(f, b0 + 10 + 14 * k, 14);
  const draw = (start: number, dur = 40) => interpolate(f, [start, start + dur], [0, 1], clamp);
  const rec = prog(f, b5 + 20, 10);
  const tSwitch = b5 + 95;
  const lever = interpolate(f, [tSwitch, tSwitch + 8], [0, 1], clamp);
  const curveP = interpolate(f, [tSwitch + 8, Math.max(tSwitch + 130, b6 + 60)], [0, 1], clamp);
  // levier : neutre (vertical) → position 1
  const ang = (-90 - 42 * lever) * (Math.PI / 180);
  const lx = P.kC[0] + 78 * Math.cos(ang), ly = P.kC[1] - 10 + 78 * Math.sin(ang);

  // courbe sur l'écran de l'ordinateur
  const sx0 = 1560, sx1 = 1820, sy0 = 590, sy1 = 450;
  const pts: string[] = [];
  const N = 120;
  for (let k = 0; k <= N * curveP; k++) {
    const t = (0.6 * k) / N;
    pts.push(`${k ? "L" : "M"}${(sx0 + (t / 0.6) * (sx1 - sx0)).toFixed(1)},${(sy0 - (uC(t) / 7) * (sy0 - sy1) * 1.0).toFixed(1)}`);
  }

  return (
    <AbsoluteFill>
      {/* paillasse */}
      <div style={{ position: "absolute", left: 40, right: 40, top: 120, bottom: 150, borderRadius: 24, background: "linear-gradient(180deg,#E9ECF1,#DCE1E8)", boxShadow: "inset 0 2px 10px rgba(0,0,0,0.06)" }} />
      {/* rappel du schéma */}
      <div style={{ position: "absolute", left: 60, top: 128, opacity: show(0), background: "rgba(255,255,255,0.85)", borderRadius: 12, padding: "6px 10px" }}>
        <Circuit width={330} switchPos={lever} current={lever} showUC={1} probe={1} charge={uC(curveP * 0.6) / PHYS.E} />
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A5260" /><stop offset="1" stopColor="#2C323C" /></linearGradient>
          <linearGradient id="capb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#163C80" /><stop offset="0.45" stopColor="#2A63C2" /><stop offset="1" stopColor="#163C80" /></linearGradient>
          <linearGradient id="resb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F1DDB5" /><stop offset="1" stopColor="#CFB58A" /></linearGradient>
        </defs>

        {/* générateur */}
        <g opacity={show(1)}>
          <rect x={90} y={380} width={310} height={270} rx={14} fill="url(#body)" />
          <rect x={115} y={405} width={260} height={80} rx={8} fill="#0D1A12" />
          <text x={245} y={463} textAnchor="middle" fontSize={50} fill="#5CF28B" fontFamily="'Courier New', monospace" fontWeight={700}>6.00 V</text>
          <circle cx={245} cy={530} r={22} fill="#B9C0CA" stroke="#222" strokeWidth={2} />
          <Socket at={P.genPlus} color="#D93A3A" label="+" dy={0} dx={-30} />
          <Socket at={P.genMinus} color="#1A1A1A" label="−" dy={0} dx={-30} />
          <Tag x={245} y={685}>Générateur 6 V</Tag>
        </g>
        {/* inverseur K */}
        <g opacity={show(2)}>
          <rect x={470} y={225} width={190} height={160} rx={12} fill="#F7F8FA" stroke="#B8C0CC" strokeWidth={2} />
          <Socket at={P.k1} color="#C9CED6" label="1" dy={-20} />
          <Socket at={P.k2} color="#C9CED6" label="2" dy={-20} />
          <Socket at={P.kC} color="#C9CED6" />
          <line x1={P.kC[0]} y1={P.kC[1] - 10} x2={lx} y2={ly} stroke="#20242B" strokeWidth={10} strokeLinecap="round" />
          <circle cx={lx} cy={ly} r={10} fill="#D93A3A" />
          <Tag x={565} y={415}>Inverseur K</Tag>
        </g>
        {/* conducteur ohmique sur support : marron-noir-rouge-or = 1 kΩ ± 5 % */}
        <g opacity={show(3)}>
          <rect x={760} y={240} width={260} height={84} rx={10} fill="#F7F8FA" stroke="#B8C0CC" strokeWidth={2} />
          <line x1={P.rL[0]} y1={P.rL[1]} x2={835} y2={282} stroke="#AEB4BD" strokeWidth={4} />
          <line x1={945} y1={282} x2={P.rR[0]} y2={P.rR[1]} stroke="#AEB4BD" strokeWidth={4} />
          <rect x={835} y={266} width={110} height={32} rx={14} fill="url(#resb)" />
          {[["#7B4A1E", 852], ["#111111", 872], ["#D02A2A", 892], ["#C9A43A", 925]].map(([c, x]) => <rect key={String(x)} x={Number(x)} y={266} width={9} height={32} fill={String(c)} />)}
          <Socket at={P.rL} color="#C9CED6" />
          <Socket at={P.rR} color="#C9CED6" />
          <Tag x={890} y={355}>R = 1 kΩ</Tag>
          <text x={890} y={380} textAnchor="middle" fontSize={17} fill={theme.gray} fontFamily={theme.font}>marron · noir · rouge · or</text>
        </g>
        {/* condensateur électrolytique sur support : bande « − » côté borne − */}
        <g opacity={show(4)}>
          <rect x={1130} y={380} width={220} height={200} rx={12} fill="#F7F8FA" stroke="#B8C0CC" strokeWidth={2} />
          <line x1={1225} y1={500} x2={1225} y2={515} stroke="#AEB4BD" strokeWidth={4} />
          <path d={`M1225 515 L1225 525 L${P.cPlus[0]} 525 L${P.cPlus[0]} ${P.cPlus[1]}`} stroke="#AEB4BD" strokeWidth={4} fill="none" />
          <path d={`M1255 500 L1255 525 L${P.cMinus[0]} 525 L${P.cMinus[0]} ${P.cMinus[1]}`} stroke="#AEB4BD" strokeWidth={4} fill="none" />
          <rect x={1205} y={400} width={70} height={100} rx={10} fill="url(#capb)" />
          <rect x={1255} y={400} width={20} height={100} fill="#D9DEE7" />
          {[420, 445, 470].map((y) => <rect key={y} x={1259} y={y} width={12} height={4} fill="#1B2A41" />)}
          <text x={1230} y={458} textAnchor="middle" fontSize={14} fill="#fff" fontWeight={700} fontFamily={theme.font} transform="rotate(-90 1230 450)">100 µF</text>
          <Socket at={P.cPlus} color="#D93A3A" label="+" dy={-60} />
          <Socket at={P.cMinus} color="#1A1A1A" label="−" dy={-60} />
          <Tag x={1240} y={368}>C = 100 µF</Tag>
        </g>
        {/* interface ExAO */}
        <g opacity={show(5)}>
          <rect x={645} y={555} width={270} height={150} rx={14} fill="#123A73" />
          <text x={780} y={687} textAnchor="middle" fontSize={22} fill="#fff" fontWeight={700} fontFamily={theme.font}>Interface ExAO</text>
          <Socket at={P.ea0} color="#E8C32A" label="EA0" dy={40} fill="#fff" />
          <Socket at={P.gnd} color="#1A1A1A" label="masse" dy={40} fill="#fff" />
          <rect x={908} y={623} width={16} height={24} rx={3} fill="#9AA3AF" />
          {rec > 0 && <circle cx={890} cy={578} r={8} fill="#E53935" opacity={rec * (0.6 + 0.4 * Math.sin(f / 4))} />}
        </g>
        {/* ordinateur */}
        <g opacity={show(6)}>
          <rect x={1505} y={385} width={355} height={245} rx={12} fill="#1E232B" />
          <rect x={1520} y={400} width={325} height={215} rx={4} fill="#FFFFFF" />
          <rect x={1520} y={400} width={325} height={24} fill="#E3E7EF" />
          <text x={1530} y={418} fontSize={14} fill={theme.ink} fontFamily={theme.font}>Acquisition · EA0 : u<tspan fontSize={10} dy={3}>C</tspan></text>
          {rec > 0 && <text x={1835} y={418} textAnchor="end" fontSize={14} fill="#E53935" fontWeight={700} fontFamily={theme.font} opacity={rec}>● REC</text>}
          <line x1={sx0} y1={sy0} x2={sx1 + 8} y2={sy0} stroke={theme.navy} strokeWidth={1.5} />
          <line x1={sx0} y1={sy0} x2={sx0} y2={sy1 - 15} stroke={theme.navy} strokeWidth={1.5} />
          <line x1={sx0} y1={sy0 - (6 / 7) * (sy0 - sy1)} x2={sx1} y2={sy0 - (6 / 7) * (sy0 - sy1)} stroke={theme.amber} strokeWidth={1} strokeDasharray="4 3" opacity={curveP > 0.5 ? 1 : 0} />
          <path d={pts.join(" ")} fill="none" stroke={theme.blue} strokeWidth={3} />
          <text x={sx1} y={sy0 + 18} textAnchor="end" fontSize={11} fill={theme.gray} fontFamily={theme.font}>t (s) — courbe théorique</text>
          <path d="M1480 630 L1885 630 L1905 668 L1460 668 Z" fill="#AEB5C0" />
        </g>

        {/* fils (ordre de câblage). K2 rejoint la borne − du générateur : même nœud que la borne − de C (branche de décharge). */}
        <Wire a={P.genPlus} b={P.k1} c1={[450, 530]} c2={[430, 250]} color="#D93A3A" p={draw(b1 + 30)} />
        <Wire a={P.kC} b={P.rL} c1={[620, 420]} c2={[720, 300]} color="#D93A3A" p={draw(b2 + 20)} />
        <Wire a={P.rR} b={P.cPlus} c1={[1080, 300]} c2={[1120, 620]} color="#D93A3A" p={draw(b2 + 120)} />
        <Wire a={P.cMinus} b={P.genMinus} c1={[1330, 960]} c2={[420, 960]} color="#1A1A1A" p={draw(b3 + 20, 55)} />
        <Wire a={P.k2} b={P.genMinus} c1={[700, 450]} c2={[470, 700]} color="#1A1A1A" p={draw(b3 + 110, 50)} w={5} />
        <Wire a={P.ea0} b={P.cPlus} c1={[690, 500]} c2={[1110, 650]} color="#E8C32A" p={draw(b4 + 60)} w={5} />
        <Wire a={P.gnd} b={P.cMinus} c1={[800, 510]} c2={[1290, 700]} color="#1A1A1A" p={draw(b4 + 150)} w={5} />
        <Wire a={P.usb} b={P.pcUsb} c1={[1100, 800]} c2={[1400, 760]} color="#7D8693" p={draw(b4 + 200, 25)} w={5} />
      </svg>
    </AbsoluteFill>
  );
};
