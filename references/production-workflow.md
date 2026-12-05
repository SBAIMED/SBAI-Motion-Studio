# Production workflow

Defaults used by SBAI Motion Studio unless the brief says otherwise.

## Defaults
- Language French; Moroccan lycée curriculum, level and stream from the brief.
- 1920×1080, 30 fps, hybrid mode (scientific motion design first).
- Calm, academic male French narration; French captions.
- Structure: hook → question → observation → model/derivation → graph/application → recap.

## Pipeline per episode
1. Brief + scientific content map (claim, visual, misconception, check).
2. Script with **exact narration**, written twice per sentence:
   - `caption`: written form with notation (u_C, τ = RC);
   - `say`: spoken form for TTS (« u cé », « erre cé », commas around symbols).
3. Storyboard: one scene = one idea; each visual beat is tied to a sentence.
4. Generate narration first, then derive scene durations and beat frames from the audio
   (`scripts/generate_audio.py` pattern in `productions/dipole-rc/episode-02-charge`).
5. Build scenes in Remotion; render stills at key frames for visual QA before the full render.
6. Full render, then QA (see `scientific-validation.md`) and delivery.

## Folder convention
`productions/<module>/<episode-slug>/` holds a self-contained Remotion project:
`src/`, `scripts/`, `public/audio/`, `README.md`. Rendered MP4s are not committed.
