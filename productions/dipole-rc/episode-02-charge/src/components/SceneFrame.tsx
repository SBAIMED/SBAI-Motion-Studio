import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { theme } from "../theme";
import { Captions } from "./Captions";

/** Cadre commun : fond, en-tête, sous-titres, fondu d'entrée/sortie. */
export const SceneFrame: React.FC<{
  title: string; index: number; duration: number;
  captions: { from: number; to: number; text: string }[];
  children: React.ReactNode; hideHeader?: boolean;
}> = ({ title, index, duration, captions, children, hideHeader }) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 10, duration - 10, duration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily: theme.font, color: theme.ink }}>
      <AbsoluteFill style={{ opacity: fade }}>
        {!hideHeader && (
          <div style={{ position: "absolute", top: 40, left: 64, display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ fontSize: 22, fontWeight: 600, color: theme.gray, letterSpacing: 1.5, textTransform: "uppercase" }}>
              Le dipôle RC · Épisode 2
            </div>
            <div style={{ width: 6, height: 6, borderRadius: 3, background: theme.gray }} />
            <div style={{ fontSize: 24, fontWeight: 700, color: theme.navy }}>{index}. {title}</div>
          </div>
        )}
        {children}
      </AbsoluteFill>
      <Captions captions={captions} />
    </AbsoluteFill>
  );
};
