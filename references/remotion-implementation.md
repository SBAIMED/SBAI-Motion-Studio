# Remotion implementation notes

- Pin all `remotion` / `@remotion/*` packages to the same version (episode 2 uses 4.0.548).
- `Root.tsx` registers one composition per episode; duration comes from `timeline.json`.
- `Series` of `Series.Sequence`, one per scene, each with its own `<Audio>`; frames reset per scene.
- Scene components receive `beats` (frame of each narration sentence) and animate with
  `interpolate` (clamped) relative to those beats, so re-recording the voice re-syncs visuals.
- Equations: KaTeX (`katex.renderToString`) inside a component; fonts via `@fontsource/*`
  so renders never depend on network fonts.
- Reusable components live in each production for now: `Circuit`, `Graph`, `Eq`, `Captions`,
  `SceneFrame`. Promote them to a shared package once a second episode needs them.
- In headless cloud environments, pass `--browser-executable` to an installed Chrome.
- Inspect stills (`npx remotion still … --frame=N`) for every scene before a full render.
- 3D: `@remotion/three` + `@react-three/fiber` (episode 2's rotating capacitor). In the cloud
  (no GPU) render with `--gl=swangle`.
- Derivations: highlight the term about to be substituted with `hl(tex, color, a)` (KaTeX
  `\htmlStyle`, `trust: true`), keep one colour per quantity, then swap the working equation.
- Real setups (`S3Reel`): define every terminal once (`P`) and draw each wire between two named
  terminals, so the wiring can be checked against the schematic node by node.
