import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CircuitI0 } from "../components/CircuitI0";
import { Eq } from "../components/Eq";
import { theme } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";
import { Wire, Socket, Tag, Pt } from "./S3Reel";
import { MEAS, uRead, frn } from "./capData";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Bornes du banc (coordonnées écran). */
const P: Record<string, Pt> = {
  genPlus: [300, 630], genMinus: [300, 690],
  k1: [510, 478], k2: [620, 478],
  aUA: [750, 432], aCom: [850, 432],
  cPlus: [1045, 598], cMinus: [1175, 598],
  vV: [1320, 432], vCom: [1440, 432],
};

/** Multimètre de paillasse : boîtier jaune, afficheur LCD, sélecteur, deux douilles. */
const Meter: React.FC<{ x: number; value: string; unit: string; sockets: [Pt, string, string][]; title: string; dial: number }> = ({ x, value, unit, sockets, title, dial }) => (
  <g>
    <rect x={x} y={160} width={200} height={300} rx={22} fill="#F2C12E" />
    <rect x={x + 12} y={172} width={176} height={276} rx={14} fill="#2B2F36" />
    <rect x={x + 24} y={186} width={152} height={70} rx={6} fill="#B9C9A8" />
    <text x={x + 150} y={238} textAnchor="end" fontSize={38} fill="#1E2618" fontFamily="'Courier New', monospace" fontWeight={700}>{value}</text>
    <text x={x + 172} y={238} textAnchor="end" fontSize={16} fill="#1E2618" fontFamily={theme.font} fontWeight={700}>{unit}</text>
    <circle cx={x + 100} cy={330} r={40} fill="#3A3F48" stroke="#555C67" strokeWidth={3} />
    <line x1={x + 100} y1={330} x2={x + 100 + 34 * Math.cos(dial)} y2={330 + 34 * Math.sin(dial)} stroke="#F2C12E" strokeWidth={6} strokeLinecap="round" />
    {sockets.map(([at, color, label]) => <Socket key={label} at={at} color={color} label={label} dy={-22} fill="#fff" />)}
    <Tag x={x + 100} y={146}>{title}</Tag>
  </g>
);

export const SCapExp: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const [b0, b1, b2, b3, b4, b5, b6] = beats;
  const intro = prog(f, b0 + 10, 20) * (1 - prog(f, b2 - 10, 20));
  const introQ = interpolate(f, [b1 + 30, b1 + 200], [0, 1], clamp);
  const bench = prog(f, b2, 20);
  const draw = (start: number, dur = 36) => interpolate(f, [start, start + dur], [0, 1], clamp);
  const f0 = b5 + 85; // fermeture de K et départ du chronomètre (t = 0)
  const closed = interpolate(f, [f0 - 6, f0], [0, 1], clamp);
  const t = Math.max(0, (f - f0) / 30); // temps réel : 1 s de vidéo = 1 s d'expérience
  const u = uRead(t);
  const show = (k: number) => prog(f, b2 + 15 + 18 * k, 16);
  const lever = (-150 - 30 * closed) * (Math.PI / 180);

  return (
    <AbsoluteFill>
      {/* Partie 1 : la charge q des armatures */}
      {intro > 0 && (
        <AbsoluteFill style={{ opacity: intro }}>
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            <line x1={960} y1={170} x2={960} y2={420} stroke={theme.navy} strokeWidth={6} />
            <line x1={960} y1={520} x2={960} y2={770} stroke={theme.navy} strokeWidth={6} />
            <rect x={760} y={410} width={400} height={14} rx={3} fill={theme.navy} />
            <rect x={760} y={516} width={400} height={14} rx={3} fill={theme.navy} />
            <rect x={760} y={430} width={400} height={80} fill="#EAF1FD" />
            <text x={960} y={478} textAnchor="middle" fontSize={22} fill={theme.gray} fontFamily={theme.font}>isolant</text>
            {Array.from({ length: 8 }, (_, k) => 790 + k * 48).map((x, k) => (
              <g key={x} opacity={introQ * 8 > k ? 1 : 0}>
                <text x={x} y={398} textAnchor="middle" fontSize={34} fontWeight={700} fill={theme.red}>+</text>
                <text x={x} y={570} textAnchor="middle" fontSize={40} fontWeight={700} fill={theme.blue}>−</text>
              </g>
            ))}
            <text x={1190} y={428} fontSize={30} fontWeight={700} fill={theme.navy} fontFamily={theme.font}>Armature A</text>
            <text x={1190} y={530} fontSize={30} fontWeight={700} fill={theme.navy} fontFamily={theme.font}>Armature B</text>
          </svg>
          <div style={{ position: "absolute", left: 1190, top: 330, ...appear(prog(f, b1 + 60, 20)) }}><Eq tex="q_A = q > 0" size={38} color={theme.red} /></div>
          <div style={{ position: "absolute", left: 1190, top: 560, ...appear(prog(f, b1 + 110, 20)) }}><Eq tex="q_B = -q" size={38} color={theme.blue} /></div>
          <div style={{ position: "absolute", left: 200, top: 420, width: 460, fontSize: 30, lineHeight: 1.4, color: theme.ink, ...appear(prog(f, b1 + 180, 20)) }}>
            <b>q</b> : quantité d'électricité stockée par le condensateur (en coulombs, C)
          </div>
        </AbsoluteFill>
      )}

      {/* Partie 2 : le banc de mesure */}
      <AbsoluteFill style={{ opacity: bench }}>
        <div style={{ position: "absolute", left: 40, right: 40, top: 120, bottom: 150, borderRadius: 24, background: "linear-gradient(180deg,#E9ECF1,#DCE1E8)" }} />
        <div style={{ position: "absolute", left: 60, top: 130, background: "rgba(255,255,255,0.9)", borderRadius: 12, padding: "4px 8px", opacity: show(0) }}>
          <CircuitI0 width={460} closed={closed} charge={Math.min(1, u / 5)} />
        </div>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <linearGradient id="gbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A5260" /><stop offset="1" stopColor="#2C323C" /></linearGradient>
            <linearGradient id="gcap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#163C80" /><stop offset="0.45" stopColor="#2A63C2" /><stop offset="1" stopColor="#163C80" /></linearGradient>
          </defs>
          {/* générateur de courant */}
          <g opacity={show(1)}>
            <rect x={80} y={455} width={320} height={285} rx={14} fill="url(#gbody)" />
            <rect x={105} y={478} width={270} height={80} rx={8} fill="#0D1A12" />
            <text x={240} y={535} textAnchor="middle" fontSize={46} fill="#5CF28B" fontFamily="'Courier New', monospace" fontWeight={700}>50.0 µA</text>
            <text x={130} y={600} fontSize={16} fill="#C9D1DC" fontFamily={theme.font}>I réglage</text>
            <circle cx={165} cy={655} r={26} fill="#B9C0CA" stroke="#222" strokeWidth={2} />
            <line x1={165} y1={655} x2={165} y2={633} stroke="#222" strokeWidth={4} />
            <Socket at={P.genPlus} color="#D93A3A" label="+" dy={0} dx={-30} fill="#fff" />
            <Socket at={P.genMinus} color="#1A1A1A" label="−" dy={0} dx={-30} fill="#fff" />
            <Tag x={240} y={440}>Générateur de courant</Tag>
          </g>
          {/* interrupteur K (simple) */}
          <g opacity={show(2)}>
            <rect x={475} y={430} width={180} height={95} rx={12} fill="#F7F8FA" stroke="#B8C0CC" strokeWidth={2} />
            <Socket at={P.k1} color="#C9CED6" />
            <Socket at={P.k2} color="#C9CED6" />
            <line x1={P.k2[0]} y1={P.k2[1]} x2={P.k2[0] + 100 * Math.cos(lever)} y2={P.k2[1] + 100 * Math.sin(lever)} stroke="#20242B" strokeWidth={9} strokeLinecap="round" />
            <circle cx={P.k2[0] + 100 * Math.cos(lever)} cy={P.k2[1] + 100 * Math.sin(lever)} r={9} fill="#D93A3A" />
            <Tag x={565} y={558}>Interrupteur K {closed > 0.5 ? "(fermé)" : "(ouvert)"}</Tag>
          </g>
          {/* ampèremètre */}
          <g opacity={show(3)}>
            <Meter x={700} value={closed > 0.5 ? "50.0" : "00.0"} unit="µA" title="Ampèremètre" dial={-2.3}
              sockets={[[P.aUA, "#D93A3A", "µA"], [P.aCom, "#1A1A1A", "COM"]]} />
          </g>
          {/* condensateur sur support, bornes en haut ; bande « − » côté borne − */}
          <g opacity={show(4)}>
            <rect x={995} y={565} width={230} height={200} rx={12} fill="#F7F8FA" stroke="#B8C0CC" strokeWidth={2} />
            <path d={`M1095 640 L1095 625 L${P.cPlus[0]} 625 L${P.cPlus[0]} ${P.cPlus[1]}`} stroke="#AEB4BD" strokeWidth={4} fill="none" />
            <path d={`M1125 640 L1125 625 L${P.cMinus[0]} 625 L${P.cMinus[0]} ${P.cMinus[1]}`} stroke="#AEB4BD" strokeWidth={4} fill="none" />
            <rect x={1075} y={640} width={70} height={100} rx={10} fill="url(#gcap)" />
            <rect x={1125} y={640} width={20} height={100} fill="#D9DEE7" />
            {[660, 685, 710].map((y) => <rect key={y} x={1129} y={y} width={12} height={4} fill="#1B2A41" />)}
            <text x={1100} y={698} textAnchor="middle" fontSize={14} fill="#fff" fontWeight={700} fontFamily={theme.font} transform="rotate(-90 1100 690)">100 µF</text>
            <Socket at={P.cPlus} color="#D93A3A" label="+" dx={-32} dy={0} />
            <Socket at={P.cMinus} color="#1A1A1A" label="−" dx={32} dy={0} />
            <Tag x={925} y={690}>Condensateur</Tag>
            <Tag x={925} y={718}>100 µF</Tag>
          </g>
          {/* voltmètre */}
          <g opacity={show(5)}>
            <Meter x={1280} value={frn(u, 2).replace(",", ".")} unit="V" title="Voltmètre" dial={-0.8}
              sockets={[[P.vV, "#D93A3A", "V"], [P.vCom, "#1A1A1A", "COM"]]} />
          </g>
          {/* chronomètre */}
          <g opacity={show(6)}>
            <rect x={1560} y={160} width={300} height={150} rx={20} fill="#E7EAEF" stroke="#9AA3AF" strokeWidth={3} />
            <rect x={1580} y={180} width={260} height={84} rx={8} fill="#1C2026" />
            <text x={1710} y={240} textAnchor="middle" fontSize={50} fill="#FF6B5B" fontFamily="'Courier New', monospace" fontWeight={700}>{frn(Math.floor(t * 10) / 10, 1).padStart(4, "0")} s</text>
            <circle cx={1710} cy={150} r={12} fill="#9AA3AF" />
            <Tag x={1710} y={300}>Chronomètre</Tag>
          </g>

          {/* fils, dans l'ordre du câblage */}
          <Wire a={P.genPlus} b={P.k1} c1={[420, 640]} c2={[440, 480]} color="#D93A3A" p={draw(b3 + 10)} />
          <Wire a={P.k2} b={P.aUA} c1={[690, 540]} c2={[740, 520]} color="#D93A3A" p={draw(b3 + 50)} />
          <Wire a={P.aCom} b={P.cPlus} c1={[870, 540]} c2={[990, 520]} color="#D93A3A" p={draw(b3 + 90)} />
          <Wire a={P.cMinus} b={P.genMinus} c1={[0, 0]} c2={[0, 0]} d={`M${P.cMinus[0]} ${P.cMinus[1]} C1290 600 1300 760 1250 830 C1150 940 360 930 ${P.genMinus[0]} ${P.genMinus[1]}`} color="#1A1A1A" p={draw(b3 + 140, 50)} />
          <Wire a={P.vV} b={P.cPlus} c1={[1300, 540]} c2={[1080, 520]} color="#D93A3A" p={draw(b4 + 20)} w={5} />
          <Wire a={P.vCom} b={P.cMinus} c1={[1440, 540]} c2={[1210, 520]} color="#1A1A1A" p={draw(b4 + 60)} w={5} />
        </svg>

        {/* tableau des relevés, rempli en direct */}
        <div style={{ position: "absolute", left: 1560, top: 340, width: 300, opacity: prog(f, b6 - 20, 20), fontSize: 28, background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 6px 18px rgba(11,31,58,0.08)" }}>
          <div style={{ display: "flex", background: theme.navy, color: "#fff", fontWeight: 700 }}>
            <div style={{ flex: 1, padding: "10px 0", textAlign: "center" }}>t (s)</div>
            <div style={{ flex: 1, padding: "10px 0", textAlign: "center" }}><i>u</i><sub>C</sub> (V)</div>
          </div>
          {MEAS.map((m, k) => {
            const on = f >= f0 + m.t * 30;
            const flash = on ? 1 - prog(f, f0 + m.t * 30, 25) : 0;
            return (
              <div key={k} style={{ display: "flex", borderTop: `1px solid ${theme.grid}`, opacity: on ? 1 : 0.25, background: `rgba(255,226,40,${0.6 * flash})` }}>
                <div style={{ flex: 1, padding: "8px 0", textAlign: "center" }}>{m.t}</div>
                <div style={{ flex: 1, padding: "8px 0", textAlign: "center", fontWeight: 600 }}>{on ? frn(m.u, 2) : "…"}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
