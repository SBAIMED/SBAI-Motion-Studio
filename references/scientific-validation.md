# Scientific validation checklist

## Before scripting
- Every law stated with its conditions (e.g. C constant, ideal generator, step voltage at t = 0).
- Sign conventions drawn explicitly (receiver convention for R and C, generator convention for E).
- Example values chosen, not presented as measurements; graphs labelled « courbe théorique ».

## Derivations
- Each transformation shown and justified (law name next to the equation).
- Substitution checked symbolically; dimensional check shown when a new constant appears ([RC] = s).
- Initial conditions justified physically (continuity of u_C; i may jump).

## Graphs
- Curves computed from the model function, never hand-drawn or AI-generated.
- Axes with quantity, unit, French decimal comma; asymptotes and limits correct.
- Characteristic values match the numbers in the narration (τ, 63 %, 5τ ≈ 99,3 %, i(0⁺) = E/R).

## Visual metaphors
- No charge crossing the dielectric; current dots stop when i → 0.
- Non-scale illustrations labelled « Illustration schématique ».

## Audio
- Run speech-to-text on generated narration to catch mispronounced symbols.
