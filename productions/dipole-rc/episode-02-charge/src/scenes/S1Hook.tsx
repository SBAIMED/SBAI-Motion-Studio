import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { theme } from "../theme";
import { prog, appear } from "../anim";
import { Capacitor3D } from "../components/Capacitor3D";
import { SceneProps } from "./types";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const BLUE = "#8EC5FF"; // traits « plan d'ingénieur »

/**
 * Accroche : appareil photo → vue en transparence (plan d'ingénieur) → démontage →
 * condensateur au centre, 3 tours en 3D → symbole normalisé.
 * Illustration schématique, non à l'échelle.
 */
export const S1Hook: React.FC<SceneProps> = ({ beats, duration }) => {
  const f = useCurrentFrame();
  const [b0, b1, b2, b3, b4] = beats;

  // 1. recharge du flash
  const cam = prog(f, 0, 30);
  const x = interpolate(f, [b0 - 20, b0 + 140], [0, 5], clamp);
  const level = 1 - Math.exp(-x);
  const ready = f > b0 + 140;
  const flash = interpolate(f, [b0 + 160, b0 + 165, b0 + 185], [0, 1, 0], clamp);

  // 2. transparence
  const xray = prog(f, b1, 30);
  const pPile = prog(f, b1 + 50, 15), pPcb = prog(f, b1 + 85, 15), pTube = prog(f, b1 + 135, 15), pCap = prog(f, b1 + 185, 15);

  // 3. surbrillance + démontage + condensateur au centre
  const glow = prog(f, b2, 20) * (1 - prog(f, b3, 15));
  const explode = interpolate(f, [b2 + 40, b2 + 90], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const move = interpolate(f, [b2 + 70, b2 + 125], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const to3d = interpolate(f, [b2 + 125, b2 + 140], [0, 1], clamp);
  const spinP = interpolate(f, [b2 + 135, b3 - 10], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const out3d = interpolate(f, [b3, b3 + 20], [1, 0], clamp);

  // 4. symbole puis question
  const bgLight = prog(f, b3, 25);
  const sym = interpolate(f, [b3 + 15, b3 + 55], [0, 1], clamp);
  const symLabels = prog(f, b3 + 90, 20);
  const q = prog(f, b4, 20);
  const symUp = prog(f, b4 - 10, 25);
  const title = prog(f, duration - 110, 24);

  // position du condensateur dans le repère de l'appareil (viewBox 900×620)
  const capX = lerp(660, 450, move), capY = 300;
  const capRot = 90 * move, capScale = lerp(1, 2.4, move);

  return (
    <AbsoluteFill>
      {/* fond plan d'ingénieur */}
      <AbsoluteFill style={{
        background: "#0E2A52", opacity: xray * (1 - bgLight),
        backgroundImage: "linear-gradient(rgba(142,197,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(142,197,255,0.10) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 110, opacity: cam * (1 - to3d) }}>
        <svg width={1200} height={827} viewBox="0 0 900 620" style={{ overflow: "visible" }}>
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation={6 * glow + 0.01} result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {/* boîtier : plein, puis en transparence */}
          <g opacity={1 - explode}>
            <rect x={150} y={150} width={600} height={340} rx={40} fill={theme.navy} fillOpacity={1 - xray} stroke={BLUE} strokeOpacity={xray} strokeWidth={3} />
            <rect x={220} y={110} width={180} height={60} rx={14} fill={theme.navy} fillOpacity={1 - xray} stroke={BLUE} strokeOpacity={xray} strokeWidth={3} />
            <rect x={560} y={175} width={140} height={60} rx={10} fill={ready ? "#FFF6D6" : "#2A3F63"} fillOpacity={1 - xray} stroke={BLUE} strokeOpacity={0.4 + 0.6 * xray} strokeWidth={3} />
            <circle cx={450} cy={330} r={120} fill="#22385C" fillOpacity={1 - xray} stroke={xray > 0 ? BLUE : "#5C7299"} strokeWidth={xray > 0 ? 2.5 : 8} strokeDasharray={xray > 0.5 ? "10 8" : undefined} />
            <circle cx={450} cy={330} r={70} fill="#0F2240" fillOpacity={1 - xray} stroke={BLUE} strokeOpacity={xray} strokeWidth={2} />
          </g>
          {/* jauge de recharge (avant la transparence) */}
          <g opacity={1 - xray}>
            <rect x={250} y={570} width={400} height={22} rx={11} fill="#DDE3EE" />
            <rect x={250} y={570} width={400 * level} height={22} rx={11} fill={ready ? theme.teal : theme.amber} />
            <text x={450} y={550} textAnchor="middle" fontSize={22} fill={theme.gray} fontFamily={theme.font}>{ready ? "Flash prêt" : "Recharge du flash…"}</text>
          </g>

          {/* pièces internes */}
          <g opacity={pPile * (1 - explode)} transform={`translate(${-320 * explode},0)`}>
            <rect x={185} y={215} width={50} height={235} rx={10} fill="#3C8D5A" stroke={BLUE} strokeWidth={2} />
            <rect x={198} y={205} width={24} height={12} rx={3} fill="#C9CED6" />
            <text x={210} y={340} fill="#fff" fontSize={18} textAnchor="middle" transform="rotate(-90 210 340)" fontFamily={theme.font}>AA 1,5 V</text>
            <Label x={185} y={250} tx={90} ty={225} text="pile" />
          </g>
          <g opacity={pPcb * (1 - explode)} transform={`translate(0,${260 * explode})`}>
            <rect x={300} y={400} width={420} height={70} rx={6} fill="#1F7A4D" stroke={BLUE} strokeWidth={2} />
            {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={310} y1={410 + 12 * k} x2={710} y2={410 + 12 * k} stroke="#E8C36A" strokeOpacity={0.35} strokeWidth={1.5} />)}
            {[330, 380, 470, 620].map((cx, k) => <rect key={k} x={cx} y={418} width={k === 2 ? 70 : 34} height={30} rx={3} fill="#15171C" />)}
            <Label x={510} y={470} tx={510} ty={550} text="carte électronique" />
          </g>
          <g opacity={pTube * (1 - explode)} transform={`translate(0,${-240 * explode})`}>
            <path d="M565 238 Q630 175 695 238" fill="none" stroke="#C9CED6" strokeWidth={3} />
            <rect x={575} y={198} width={110} height={18} rx={9} fill="rgba(255,255,255,0.25)" stroke="#E6F1FF" strokeWidth={2} />
            <line x1={575} y1={207} x2={560} y2={207} stroke="#C9CED6" strokeWidth={3} />
            <line x1={685} y1={207} x2={700} y2={207} stroke="#C9CED6" strokeWidth={3} />
            <Label x={630} y={196} tx={630} ty={95} text="tube du flash" />
          </g>
          {/* condensateur (2D, vue de côté) */}
          <g opacity={pCap} transform={`translate(${capX},${capY}) rotate(${capRot}) scale(${capScale})`}>
            <g filter="url(#glow)">
              <rect x={-70} y={-30} width={140} height={60} rx={14} fill="#1F4FA0" stroke={glow > 0 ? "#FFE27A" : BLUE} strokeWidth={2 + 2 * glow} />
              <rect x={-64} y={-30} width={128} height={12} fill="#D9DEE7" />
              <line x1={70} y1={-14} x2={88} y2={-14} stroke="#D5D9E0" strokeWidth={3} />
              <line x1={70} y1={14} x2={98} y2={14} stroke="#D5D9E0" strokeWidth={3} />
              <text x={0} y={14} fontSize={16} fill="#fff" textAnchor="middle" fontFamily={theme.font} fontWeight={700}>100 µF</text>
            </g>
          </g>
          <g opacity={pCap * (1 - explode)}>
            <Label x={735} y={300} tx={830} ty={290} text={f < b2 ? "?" : "condensateur"} highlight={glow} />
          </g>
        </svg>
      </AbsoluteFill>

      <AbsoluteFill style={{ background: "#FFFBEA", opacity: flash }} />

      {/* condensateur 3D : 3 tours */}
      {to3d > 0 && out3d > 0 && (
        <AbsoluteFill style={{ opacity: to3d * out3d }}>
          <Capacitor3D width={1920} height={1080} spin={spinP * 6 * Math.PI} glow={glow} scale={0.62} />
          <div style={{ position: "absolute", bottom: 150, width: "100%", textAlign: "center", color: "#DCE6F7", fontSize: 30, fontWeight: 600, letterSpacing: 1 }}>
            Condensateur électrolytique · 100 µF
          </div>
        </AbsoluteFill>
      )}

      {/* fond clair pour le symbole */}
      <AbsoluteFill style={{ background: theme.bg, opacity: bgLight * (1 - title) }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: bgLight * (1 - title) }}>
        <div style={{ transform: `translateY(${-140 * symUp}px) scale(${1 - 0.25 * symUp})` }}>
          <svg width={700} height={360} viewBox="0 0 700 360">
            <line x1={0} y1={180} x2={300} y2={180} stroke={theme.navy} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sym} />
            <line x1={400} y1={180} x2={700} y2={180} stroke={theme.navy} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sym} />
            <rect x={307} y={60} width={86} height={240} fill="rgba(31,95,214,0.10)" opacity={symLabels} />
            <line x1={300} y1={60} x2={300} y2={300} stroke={theme.navy} strokeWidth={14} opacity={sym} />
            <line x1={400} y1={60} x2={400} y2={300} stroke={theme.navy} strokeWidth={14} opacity={sym} />
            <g opacity={symLabels} fontFamily={theme.font} fontSize={30} fontWeight={600} fill={theme.ink}>
              <text x={300} y={40} textAnchor="middle">armature A</text>
              <text x={400} y={335} textAnchor="middle">armature B</text>
              <text x={350} y={180} textAnchor="middle" fontSize={24} fill={theme.blue} transform="rotate(-90 350 180)" dy={7}>isolant</text>
            </g>
          </svg>
        </div>
        <div style={{ position: "absolute", top: 640, fontSize: 64, fontWeight: 700, color: theme.navy, ...appear(q) }}>
          Comment évolue <i style={{ fontFamily: "Georgia, serif" }}>u<sub style={{ fontSize: "0.6em" }}>C</sub>(t)</i> ?
        </div>
      </AbsoluteFill>

      <div style={{ position: "absolute", top: 40, right: 64, fontSize: 18, color: xray > 0.5 && bgLight < 0.5 ? "#9FB6DD" : theme.gray, opacity: 1 - title }}>
        Illustration schématique, non à l'échelle
      </div>

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: title, background: theme.navy }}>
        <div style={{ color: "#9FB6DD", fontSize: 30, fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", ...appear(title) }}>SBAI Physique & Chimie · 2ème Bac PC</div>
        <div style={{ color: "#fff", fontSize: 96, fontWeight: 700, marginTop: 24, ...appear(title, 24) }}>Le dipôle RC</div>
        <div style={{ color: "#DCE6F7", fontSize: 48, fontWeight: 500, marginTop: 12, ...appear(title, 30) }}>Épisode 2 — La charge du condensateur</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Label: React.FC<{ x: number; y: number; tx: number; ty: number; text: string; highlight?: number }> = ({ x, y, tx, ty, text, highlight = 0 }) => (
  <g fontFamily={theme.font}>
    <line x1={x} y1={y} x2={tx} y2={ty} stroke="#fff" strokeOpacity={0.7} strokeWidth={1.5} />
    <circle cx={x} cy={y} r={3.5} fill="#fff" />
    <text x={tx} y={ty - 10} fill={highlight > 0 ? "#FFE27A" : "#fff"} fontSize={24} fontWeight={600} textAnchor="middle">{text}</text>
  </g>
);
