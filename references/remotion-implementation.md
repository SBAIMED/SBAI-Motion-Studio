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
