import React from "react";
import { theme } from "../theme";

/**
 * Schéma de la charge à courant constant (viewBox 800×500) :
 * générateur de courant I0 (gauche, flèche vers le haut = sens du courant débité),
 * interrupteur K, ampèremètre A en série, condensateur C (armature A en haut),
 * voltmètre V en dérivation aux bornes de C. u_C fléchée en convention récepteur.
 */
export const CircuitI0: React.FC<{ closed?: number; labels?: number; width?: number; charge?: number }> = ({ closed = 0, labels = 1, width = 800, charge = 0 }) => {
  const W = 4;
  const wire = { stroke: theme.navy, strokeWidth: W, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const ang = (-28 * (1 - closed)) * (Math.PI / 180);
  const n = Math.round(Math.max(0, Math.min(1, charge)) * 5);
  return (
    <svg viewBox="0 0 800 500" width={width} style={{ overflow: "visible" }}>
      {/* boucle série */}
      <path d="M120 210 L120 100 L220 100" {...wire} />
      <path d="M300 100 L388 100" {...wire} />
      <path d="M452 100 L650 100 L650 238" {...wire} />
      <path d="M650 264 L650 400 L120 400 L120 290" {...wire} />
      {/* générateur de courant : cercle + flèche */}
      <circle cx={120} cy={250} r={40} fill={theme.panel} stroke={theme.navy} strokeWidth={W} />
      <line x1={120} y1={272} x2={120} y2={232} stroke={theme.navy} strokeWidth={4} />
      <polygon points="120,222 110,238 130,238" fill={theme.navy} />
      {/* interrupteur K */}
      <circle cx={220} cy={100} r={6} fill={theme.navy} />
      <circle cx={300} cy={100} r={6} fill={theme.navy} />
      <line x1={220} y1={100} x2={220 + 80 * Math.cos(ang)} y2={100 + 80 * Math.sin(ang)} stroke={theme.navy} strokeWidth={5} strokeLinecap="round" />
      {/* ampèremètre */}
      <circle cx={420} cy={100} r={32} fill={theme.panel} stroke={theme.navy} strokeWidth={W} />
      <text x={420} y={111} textAnchor="middle" fontSize={30} fontWeight={700} fill={theme.navy} fontFamily={theme.font}>A</text>
      {/* condensateur */}
      <line x1={610} y1={238} x2={690} y2={238} stroke={theme.navy} strokeWidth={6} />
      <line x1={610} y1={264} x2={690} y2={264} stroke={theme.navy} strokeWidth={6} />
      {[620, 635, 650, 665, 680].slice(0, n).map((x) => (
        <g key={x}>
          <text x={x} y={229} fontSize={17} fontWeight={700} fill={theme.red} textAnchor="middle">+</text>
          <text x={x} y={284} fontSize={22} fontWeight={700} fill={theme.blue} textAnchor="middle">−</text>
        </g>
      ))}
      {/* voltmètre en dérivation */}
      <path d="M650 170 L760 170 L760 218" {...wire} />
      <path d="M760 282 L760 330 L650 330" {...wire} />
      <circle cx={650} cy={170} r={6} fill={theme.navy} />
      <circle cx={650} cy={330} r={6} fill={theme.navy} />
      <circle cx={760} cy={250} r={32} fill={theme.panel} stroke={theme.navy} strokeWidth={W} />
      <text x={760} y={261} textAnchor="middle" fontSize={30} fontWeight={700} fill={theme.navy} fontFamily={theme.font}>V</text>
      {/* u_C : convention récepteur (flèche vers l'armature A, où entre le courant) */}
      <line x1={545} y1={300} x2={545} y2={208} stroke={theme.blue} strokeWidth={3.5} />
      <polygon points="545,198 536,214 554,214" fill={theme.blue} />
      <g opacity={labels} fontFamily="Georgia, serif" fontStyle="italic" fill={theme.navy}>
        <text x={512} y={262} fontSize={30} fill={theme.blue} textAnchor="middle">u<tspan fontSize={20} dy={7}>C</tspan></text>
        <text x={50} y={262} fontSize={30}>I<tspan fontSize={20} dy={7}>0</tspan></text>
        <text x={260} y={60} fontSize={32} textAnchor="middle">K</text>
        <text x={608} y={214} fontSize={30} textAnchor="end">C</text>
        <text x={700} y={232} fontSize={22}>A</text>
        <text x={700} y={286} fontSize={22}>B</text>
      </g>
    </svg>
  );
};
