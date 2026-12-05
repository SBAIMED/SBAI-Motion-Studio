# Le dipôle RC — Épisode 2 : la charge du condensateur

Motion Lesson pour 2ème Bac Sciences Physiques (PC). Durée ≈ 8 min 36 s, 1920×1080, 30 fps, 13 scènes (dont 3 sur la capacité : charge à courant constant, q = C·u_C, i = C·du_C/dt).

- Script et storyboard validés : [Épisode 2 — Charge du condensateur : script et storyboard](https://claude.ai/artifact/Y9j5eo6QcXFbUiCddx7G1n) (document privé du projet).
- Valeurs d'illustration (choisies, non mesurées) : E = 6 V, R = 1 kΩ, C = 100 µF, τ = 0,1 s. Toutes les courbes sont calculées à partir du modèle (`src/theme.ts`).

## Structure

| Fichier | Rôle |
|---|---|
| `src/data/narration.json` | Texte prononcé (`say`, forme orale des symboles) et sous-titres (`caption`) par phrase |
| `src/data/timeline.json` | Généré : durée de chaque scène et frame de départ de chaque phrase |
| `src/components/` | Circuit RC, graphe exact, équations KaTeX avec surligneur fluo (`hl`), condensateur 3D (Three.js), sous-titres, cadre de scène |
| `src/scenes/` | Une scène = un composant ; les animations sont calées sur les phrases (`beats`). `S3Reel` : montage réel (bornes et câblage fidèles au schéma) ; `SCapExp`, `SCapRelation`, `SCapCourant` : recherche de la capacité (valeurs dans `capData.ts`, I₀ = 50 µA) |
| `scripts/generate_audio.py` | Narration Piper TTS → `public/audio/S*.mp3` + `timeline.json` |

## Régénérer la voix

Voix : Piper `fr_FR-tom-medium` (voix masculine, hors ligne). Le modèle est disponible dans les archives `vits-piper-fr_FR-tom-medium` de sherpa-onnx.

Prérequis : Python 3, FFmpeg (`sudo apt install ffmpeg` ou `brew install ffmpeg`).

```bash
pip install piper-tts
python scripts/generate_audio.py /chemin/vers/vits-piper-fr_FR-tom-medium 1.08
```

Écrire les symboles sous forme orale dans `say` (« u cé », « erre », « dé té ») et entourer les symboles de virgules : la prononciation est nettement plus claire.

## Prévisualiser et rendre

```bash
npm install
npm run studio
npm run render   # → out/episode-02-charge.mp4
```

Sur une machine sans Chrome Headless Shell téléchargeable, ajouter `--browser-executable=/usr/bin/google-chrome`. Sans GPU (cloud), ajouter `--gl=swangle` pour la scène 3D.
