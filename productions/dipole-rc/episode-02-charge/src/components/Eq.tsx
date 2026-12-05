import katex from "katex";
import React, { useMemo } from "react";
import { theme } from "../theme";

/** Équation KaTeX (rendu exact, jamais généré par IA). */
export const Eq: React.FC<{
  tex: string; size?: number; color?: string; boxed?: boolean; boxColor?: string;
  style?: React.CSSProperties;
}> = ({ tex, size = 48, color = theme.navy, boxed, boxColor = theme.blue, style }) => {
  const html = useMemo(() => katex.renderToString(tex, { throwOnError: true, displayMode: false }), [tex]);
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
