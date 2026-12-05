import katex from "katex";
import React, { useMemo } from "react";
import { theme } from "../theme";

/** Équation KaTeX (rendu exact, jamais généré par IA). */
export const Eq: React.FC<{
  tex: string; size?: number; color?: string; boxed?: boolean; boxColor?: string;
  style?: React.CSSProperties;
}> = ({ tex, size = 48, color = theme.navy, boxed, boxColor = theme.blue, style }) => {
  const html = useMemo(() => katex.renderToString(tex, { throwOnError: true, displayMode: false, trust: true, strict: false }), [tex]);
  return (
    <div
      style={{
        fontSize: size, color, display: "inline-block", lineHeight: 1.3,
        padding: boxed ? "14px 30px" : 0,
        border: boxed ? `3px solid ${boxColor}` : undefined,
        borderRadius: boxed ? 14 : undefined,
        background: boxed ? "#FFFFFF" : undefined,
        boxShadow: boxed ? "0 8px 24px rgba(11,31,58,0.08)" : undefined,
        ...style,
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/** Surligneur fluo : couleurs fixes par grandeur. */
export const FLUO = {
  yellow: "255,226,40", green: "70,215,130", blue: "110,165,255", orange: "255,165,70", pink: "255,130,185",
} as const;

/** Entoure un morceau de TeX d'un surlignage fluo d'intensité a (0→1). */
export const hl = (tex: string, color: keyof typeof FLUO, a: number) =>
  a <= 0.01 ? `{${tex}}` : `\\htmlStyle{background-color: rgba(${FLUO[color]},${(0.75 * a).toFixed(3)}); border-radius: 8px; padding: 0 5px; box-shadow: 0 0 ${Math.round(10 * a)}px rgba(${FLUO[color]},${(0.6 * a).toFixed(3)});}{${tex}}`;
