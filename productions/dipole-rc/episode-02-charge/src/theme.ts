import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "katex/dist/katex.min.css";

export const theme = {
  bg: "#F5F6FA",
  panel: "#FFFFFF",
  navy: "#0B1F3A",
  ink: "#1B2A41",
  blue: "#1F5FD6",
  teal: "#0E9F8F",
  amber: "#E0951A",
  red: "#C8423B",
  gray: "#8A94A6",
  grid: "#E3E7EF",
  font: "Inter, sans-serif",
};

/** Valeurs d'illustration (choisies, non mesurées). */
export const PHYS = { E: 6, R: 1000, C: 100e-6 };
export const TAU = PHYS.R * PHYS.C; // 0,1 s
export const uC = (t: number) => (t <= 0 ? 0 : PHYS.E * (1 - Math.exp(-t / TAU)));
export const iC = (t: number) => (t < 0 ? 0 : (PHYS.E / PHYS.R) * Math.exp(-t / TAU)); // A

/** Format décimal français. */
export const fr = (x: number, digits = 1) => x.toFixed(digits).replace(".", ",");
