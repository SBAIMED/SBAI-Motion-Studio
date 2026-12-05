"""Génère la narration (Piper TTS) et la timeline des scènes.
Usage : python scripts/generate_audio.py <dossier_voix_piper> [length_scale]
"""
import json, re, shutil, subprocess, sys, wave, pathlib, glob

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS = 30
SR = 48000
LEAD = {"S1": 2.0, "default": 0.6}
GAP = 0.5
TAIL = {"S1": 3.5, "S3": 1.5, "S4": 2.0, "S5": 1.5, "S13": 4.5, "default": 1.2}

if not shutil.which("ffmpeg"):
    sys.exit("FFmpeg est requis (sudo apt install ffmpeg / brew install ffmpeg).")
voice_dir = pathlib.Path(sys.argv[1])
length_scale = sys.argv[2] if len(sys.argv) > 2 else "1.08"
model = glob.glob(str(voice_dir / "*.onnx"))[0]
data = json.loads((ROOT / "src/data/narration.json").read_text())
tmp = ROOT / "build/tts"; tmp.mkdir(parents=True, exist_ok=True)
out_audio = ROOT / "public/audio"; out_audio.mkdir(parents=True, exist_ok=True)

def dur(p):
    with wave.open(str(p)) as w:
        return w.getnframes() / w.getframerate()

timeline = {"fps": FPS, "scenes": []}
for sc in data["scenes"]:
    sid = sc["id"]
    if not re.fullmatch(r"S\d+", sid):
        sys.exit(f"Identifiant de scène invalide : {sid!r} (attendu S1, S2, …)")
    lead = LEAD.get(sid, LEAD["default"]); tail = TAIL.get(sid, TAIL["default"])
    parts, beats, captions = [], [], []
    t = lead
    for i, s in enumerate(sc["sentences"]):
        raw = tmp / f"{sid}_{i}_raw.wav"; wav = tmp / f"{sid}_{i}.wav"
        subprocess.run([sys.executable, "-m", "piper", "-m", model, "--length-scale", length_scale, "-f", str(raw)],
                       input=s["say"].encode(), check=True, capture_output=True)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-ar", str(SR), "-ac", "1", str(wav)], check=True)
        d = dur(wav)
        beats.append(round(t * FPS))
        captions.append({"from": round(t * FPS), "to": round((t + d) * FPS), "text": s["caption"]})
        parts.append((t, wav)); t += d + GAP + float(s.get("pauseAfter", 0))
    total = t - GAP - float(sc["sentences"][-1].get("pauseAfter", 0)) + tail
    frames = round(total * FPS)
    # assemble scene audio with exact offsets
    inputs, filters = [], []
    for k, (start, wav) in enumerate(parts):
        inputs += ["-i", str(wav)]
        filters.append(f"[{k}:a]adelay={int(start*1000)}:all=1[a{k}]")
    mix = "".join(f"[a{k}]" for k in range(len(parts)))
    filters.append(f"{mix}amix=inputs={len(parts)}:normalize=0,apad,atrim=0:{total:.3f},loudnorm=I=-16:TP=-1.5:LRA=11[out]")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", ";".join(filters),
                    "-map", "[out]", "-ar", str(SR), "-b:a", "160k", str(out_audio / f"{sid}.mp3")], check=True)
    timeline["scenes"].append({"id": sid, "title": sc["title"], "durationInFrames": frames,
                               "beats": beats, "captions": captions})
    print(sid, f"{total:.1f}s", beats)

timeline["totalFrames"] = sum(s["durationInFrames"] for s in timeline["scenes"])
(ROOT / "src/data/timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=1))
print("total", timeline["totalFrames"] / FPS, "s")
