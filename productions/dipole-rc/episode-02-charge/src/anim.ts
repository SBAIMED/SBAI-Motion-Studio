import { interpolate, Easing } from "remotion";

/** Progression 0→1 démarrant à `start` et durant `dur` frames. */
export const prog = (frame: number, start: number, dur = 18) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
  });

/** Apparition standard : opacité + léger glissement. */
export const appear = (p: number, dy = 16): React.CSSProperties => ({
  opacity: p, transform: `translateY(${(1 - p) * dy}px)`,
});
