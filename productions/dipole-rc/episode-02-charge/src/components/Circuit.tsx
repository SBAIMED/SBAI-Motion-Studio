import React from "react";
import { theme } from "../theme";

/**
 * Schéma du dipôle RC (viewBox 800×500) :
 * générateur E (gauche), interrupteur K à deux positions, conducteur ohmique R (haut),
 * condensateur C (droite), retour par le fil du bas.
 * Conventions : i sort par la borne + du générateur ; u_R et u_C en convention récepteur
 * (flèche opposée à i), E en convention générateur (flèche dans le sens de i).
 */
export type CircuitProps = {
  draw?: number; // 0→1 tracé des fils
  labels?: number; // opacité des noms E, R, C, K
  switchPos?: number; // 0 = ouvert, 1 = position 1, -1 = position 2
  current?: number; // opacité flèche i
  showE?: number; showUR?: number; showUC?: number;
  charge?: number; // 0→1 charges sur les armatures
  flow?: number; // phase des marqueurs du sens conventionnel du courant
  flowOpacity?: number;
  probe?: number; // boîtier d'acquisition
  highlightC?: number;
  highlightR?: number;
  width?: number;
  style?: React.CSSProperties;
};

const W = 4; // épaisseur des traits
const PIVOT = { x: 300, y: 100 };
const BLADE = 70;

// Les points marquent le sens CONVENTIONNEL du courant (pas le mouvement des électrons, qui est inverse).
// Chemins arrêtés aux armatures : rien ne traverse l'isolant.
const PATH_TOP: [number, number][] = [[120, 225], [120, 100], [650, 100], [650, 238]];
const PATH_BOT: [number, number][] = [[650, 264], [650, 400], [120, 400], [120, 247]];

const lengthOf = (p: [number, number][]) =>
  p.slice(1).reduce((s, q, k) => s + Math.hypot(q[0] - p[k][0], q[1] - p[k][1]), 0);
const pointAt = (p: [number, number][], s: number): [number, number] => {
  for (let k = 1; k < p.length; k++) {
    const seg = Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]);
    if (s <= seg) {
      const r = s / seg;
      return [p[k - 1][0] + r * (p[k][0] - p[k - 1][0]), p[k - 1][1] + r * (p[k][1] - p[k - 1][1])];
    }
    s -= seg;
  }
  return p[p.length - 1];
};

const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; color: string; opacity: number; label: string; lx: number; ly: number; sub?: string }> = ({ x1, y1, x2, y2, color, opacity, label, lx, ly, sub }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 16;
  const p1 = [x2 - h * Math.cos(a - 0.4), y2 - h * Math.sin(a - 0.4)];
  const p2 = [x2 - h * Math.cos(a + 0.4), y2 - h * Math.sin(a + 0.4)];
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3.5} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`} fill={color} />
      <text x={lx} y={ly} fill={color} fontSize={30} fontStyle="italic" fontFamily="Georgia, serif" textAnchor="middle">
        {label}{sub && <tspan fontSize={20} dy={7}>{sub}</tspan>}
      </text>
    </g>
  );
};

export const Circuit: React.FC<CircuitProps> = ({
  draw = 1, labels = 1, switchPos = 0, current = 0, showE = 0, showUR = 0, showUC = 0,
  charge = 0, flow = 0, flowOpacity = 0, probe = 0, highlightC = 0, highlightR = 0, width = 800, style,
}) => {
  // angle de la lame : ouvert 157°, position 1 : 180°, position 2 : 135°
  const ang = (switchPos >= 0 ? 157 + 23 * switchPos : 157 + 22 * switchPos) * (Math.PI / 180);
  const bx = PIVOT.x + BLADE * Math.cos(ang);
  const by = PIVOT.y + BLADE * Math.sin(ang);
  const wire = { stroke: theme.navy, strokeWidth: W, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - draw };
  const nCharges = Math.round(charge * 5);
  const plateXs = [620, 635, 650, 665, 680];

  const dots: React.ReactNode[] = [];
  if (flowOpacity > 0) {
    for (const [pi, path] of [PATH_TOP, PATH_BOT].entries()) {
      const L = lengthOf(path);
      const step = 70;
      for (let s = ((flow % step) + step) % step; s < L; s += step) {
        const [x, y] = pointAt(path, s);
        dots.push(<circle key={`${pi}-${s.toFixed(1)}`} cx={x} cy={y} r={5} fill={theme.teal} opacity={flowOpacity} />);
      }
    }
  }

  return (
    <svg viewBox="0 0 800 500" width={width} style={{ overflow: "visible", ...style }}>
      {/* fils */}
      <path d="M120 225 L120 100 L230 100" {...wire} />
      <path d="M120 247 L120 400 L650 400 L650 264" {...wire} />
      <path d="M300 100 L380 100" {...wire} />
      <path d="M500 100 L650 100 L650 238" {...wire} />
      <path d="M250 150 L250 400" {...wire} strokeWidth={3} />
      {/* générateur : grande plaque = borne + */}
      <g opacity={draw}>
        <line x1={88} y1={225} x2={152} y2={225} stroke={theme.navy} strokeWidth={5} />
        <line x1={104} y1={247} x2={136} y2={247} stroke={theme.navy} strokeWidth={10} />
        <text x={165} y={222} fontSize={22} fill={theme.gray}>+</text>
        {/* interrupteur K */}
        <circle cx={230} cy={100} r={6} fill={theme.navy} />
        <circle cx={250} cy={150} r={6} fill={theme.navy} />
        <circle cx={PIVOT.x} cy={PIVOT.y} r={7} fill={theme.navy} />
        <line x1={PIVOT.x} y1={PIVOT.y} x2={bx} y2={by} stroke={theme.navy} strokeWidth={5} strokeLinecap="round" />
        {/* résistor */}
        <rect x={380} y={85} width={120} height={30} rx={3} fill={highlightR > 0 ? `rgba(224,149,26,${0.25 * highlightR})` : theme.panel} stroke={theme.navy} strokeWidth={W} />
        {/* condensateur : armature A (haut), armature B (bas) */}
        <rect x={596} y={222} width={108} height={58} rx={8} fill={`rgba(31,95,214,${0.10 * highlightC})`} />
        <line x1={610} y1={238} x2={690} y2={238} stroke={theme.navy} strokeWidth={6} />
        <line x1={610} y1={264} x2={690} y2={264} stroke={theme.navy} strokeWidth={6} />
      </g>
      {/* charges : +q sur A, −q sur B (égales et opposées) */}
      {plateXs.slice(0, nCharges).map((x, k) => (
        <g key={k}>
          <text x={x} y={229} fontSize={17} fontWeight={700} fill={theme.red} textAnchor="middle">+</text>
          <text x={x} y={284} fontSize={22} fontWeight={700} fill={theme.blue} textAnchor="middle">−</text>
        </g>
      ))}
      {dots}
      {/* noms */}
      <g opacity={labels} fontFamily="Georgia, serif" fontStyle="italic" fontSize={32} fill={theme.navy}>
        <text x={440} y={70} textAnchor="middle">R</text>
        <text x={575} y={262} textAnchor="middle">C</text>
        <text x={300} y={62} textAnchor="middle">K</text>
        <text x={222} y={84} fontSize={22} fontStyle="normal" fontFamily={theme.font}>1</text>
        <text x={226} y={176} fontSize={22} fontStyle="normal" fontFamily={theme.font}>2</text>
        <text x={708} y={232} fontSize={22}>A</text>
        <text x={708} y={286} fontSize={22}>B</text>
      </g>
      <Arrow x1={565} y1={100} x2={612} y2={100} color={theme.teal} opacity={current} label="i" lx={588} ly={84} />
      <Arrow x1={60} y1={300} x2={60} y2={175} color={theme.amber} opacity={showE} label="E" lx={32} ly={248} />
      <Arrow x1={492} y1={150} x2={388} y2={150} color={theme.blue} opacity={showUR} label="u" sub="R" lx={436} ly={186} />
      <Arrow x1={760} y1={296} x2={760} y2={206} color={theme.blue} opacity={showUC} label="u" sub="C" lx={782} ly={258} />
      {/* boîtier d'acquisition branché aux bornes de C */}
      <g opacity={probe}>
        <path d="M650 170 L760 170 L760 312" stroke={theme.gray} strokeWidth={2.5} fill="none" />
        <path d="M650 340 L710 340" stroke={theme.gray} strokeWidth={2.5} fill="none" />
        <circle cx={650} cy={170} r={5} fill={theme.gray} />
        <circle cx={650} cy={340} r={5} fill={theme.gray} />
        <rect x={710} y={312} width={100} height={56} rx={8} fill={theme.navy} />
        <text x={760} y={348} fill="#fff" fontSize={20} fontWeight={600} textAnchor="middle" fontFamily={theme.font}>ExAO</text>
      </g>
    </svg>
  );
};
