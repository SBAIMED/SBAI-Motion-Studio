import React from "react";
import { useCurrentFrame } from "remotion";
import { theme } from "../theme";

type Cap = { from: number; to: number; text: string };

/** u_C → u<sub>C</sub> pour les indices simples. */
const fmtSub = (s: string, key: string) =>
  s.split(/([A-Za-z]+_[A-Za-z])/g).map((part, k) => {
    const m = part.match(/^([A-Za-z]+)_([A-Za-z])$/);
    return m ? (<span key={`${key}-${k}`}>{m[1]}<sub style={{ fontSize: "0.7em" }}>{m[2]}</sub></span>) : <span key={`${key}-${k}`}>{part}</span>;
  });
/** e^(−t/τ) → e<sup>−t/τ</sup> ; u_C → u<sub>C</sub> */
const fmt = (s: string) =>
  s.split(/(\^\([^)]*\))/g).map((part, k) => {
    const m = part.match(/^\^\(([^)]*)\)$/);
    return m ? <sup key={k} style={{ fontSize: "0.68em" }}>{m[1]}</sup> : <span key={k}>{fmtSub(part, String(k))}</span>;
  });

export const Captions: React.FC<{ captions: Cap[] }> = ({ captions }) => {
  const f = useCurrentFrame();
  const cap = captions.find((c) => f >= c.from && f <= c.to + 8);
  if (!cap) return null;
  const o = Math.min(1, (f - cap.from) / 6, (cap.to + 8 - f) / 6);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{
        maxWidth: 1500, padding: "14px 30px", borderRadius: 14, background: "rgba(11,31,58,0.86)",
        color: "#fff", fontFamily: theme.font, fontSize: 34, fontWeight: 500, textAlign: "center", lineHeight: 1.35,
      }}>{fmt(cap.text)}</div>
    </div>
  );
};
