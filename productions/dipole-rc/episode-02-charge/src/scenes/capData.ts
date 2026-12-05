/**
 * Expérience de charge à courant constant (valeurs d'illustration, cohérentes avec C = 100 µF) :
 * I0 = 50 µA ⇒ u_C = I0·t / C = 0,5 V/s. Relevés « mesurés » avec un léger écart (±0,02 V),
 * régression linéaire par l'origine : C ≈ 99,96 µF ≈ 100 µF.
 */
export const I0 = 50e-6; // A
export const MEAS = [
  { t: 0, u: 0 },
  { t: 2, u: 1.01 },
  { t: 4, u: 1.99 },
  { t: 6, u: 3.02 },
  { t: 8, u: 3.98 },
  { t: 10, u: 5.01 },
];
/** q en µC */
export const qOf = (t: number) => I0 * t * 1e6;
/** Lecture du voltmètre : interpolation des relevés, puis pente 0,5 V/s au-delà. */
export const uRead = (t: number) => {
  if (t <= 0) return 0;
  for (let k = 1; k < MEAS.length; k++) {
    if (t <= MEAS[k].t) {
      const a = MEAS[k - 1], b = MEAS[k];
      return a.u + ((t - a.t) / (b.t - a.t)) * (b.u - a.u);
    }
  }
  const last = MEAS[MEAS.length - 1];
  return last.u + 0.5 * (t - last.t);
};
export const frn = (x: number, d: number) => x.toFixed(d).replace(".", ",");
