---
name: video-style
description: The locked adsbymayur faceless Reel style. Every new video uses it, with no other style and no random choices. Use it whenever the user asks to make, plan, script, storyboard, voice, edit or render an Instagram Reel or video for adsbymayur. That covers ad-research videos ("we pulled 48 ads…"), "X ways to sell it" videos and product or page teardowns ("this £5 serum breaks 3 rules"). Also use it when the user says "our style", "same style as the watch/jewellery video" or "make the next video".
---

# adsbymayur video style (locked)

Every adsbymayur video looks, sounds and moves the same way. The topic and the graphics change with each video. The style never does. Don't invent a new format, a "trend" edit, a silent music reel or a storyboard-only reel unless the user asks for a different style in their own words.

Settings live in `.env` in this folder. Colours, type, layout and components are in `DESIGN-SYSTEM.md` and `kit.css`. Where `DESIGN-SYSTEM.md` §8 (voice and music) disagrees with this file, **this file wins**.

The videos made so far are logged in `VIDEOS.md`. Add every new one there.

---

## 1. The format

- **What it is:** a faceless, voiced, research-backed Instagram Reel. 1080 × 1920, 30 fps, 40–48 s.
- **How it reads:** one idea per frame. Each frame has a bold headline with **one serif-italic word**, one realistic hero (a real ad, a product photo or an iPhone mockup of a real page), a ring or chip on the spoken word, and a sourced stat strip.
- **Story shape:**
  1. **Hook:** payoff or curiosity in the first second.
  2. **Why it matters:** one line.
  3. **The research:** a real number with its source.
  4. **Numbered points:** 1, 2, 3 (or 1–5).
  5. **Payoff:** what we did, or the rebuild.
  6. **Comment CTA:** "Comment REBUILD / a keyword and I'll send you …", or Follow.
- **Scenes:** alternate dark and light. The hook, any proof moment and the ending are dark.

## 2. Voice (always the same)

| | |
|---|---|
| Model | ElevenLabs `eleven_v4`, **one take** (`generations_count` 1). Never re-run a generation to retry. |
| Voice | **Liam, Energetic Social Media Creator**, `TX3LPaxmHKxFdv7VOQHJ`. Young (about 25), confident, storytelling. |
| Tags | Start the script with `[confidently] [upbeat]`. |
| Speed | **1.10×**, with rubberband and formant preserved, so the voice stays natural and doesn't sound chipmunky. |
| Clarity | Highpass 75 Hz, −2 dB at 220 Hz, +2.5 dB at 3.2 kHz, −1 dB at 7.5 kHz. |
| Rejected voices | Moses, Joe, Matt and the "Liam viral" voice. They sound too old, too slow or too low. |
| Cost | Say the credit cost before generating. A full 45 s script is about 750–760 credits. |

Get the word timings from the generation result (`media[].words`). Drop the `[tag]` words and divide every time by 1.1. No transcription step is needed.

## 3. Sound (always the same)

- **No background music. Ever.** The user rejected music beds. The mix is voice + sound effects only.
- **Sound effects:** whoosh on scene changes (dropped within 0.2 s of a cut), pop on chips, tick on rings, typing on typed text. All capped at −19 dB, and none of them may mask the end of a sentence.
- **Cuts:** a soft low thud on every cut (`score.py … fx`). No risers and no reverse cymbals.
- **Master:** voice −16 LUFS, delayed 0.12 s, mixed to −14 LUFS, limiter 0.9.

## 4. Beat and motion

- `engine/pkg.js` builds a tempo map (100–124 bpm) so that **every scene cut lands on a beat**.
- Every graphic entrance is snapped to the eighth-note grid (tolerance 0.17 s), and its sound effect moves with it. Nothing lands at a random moment.
- On every beat, the blob pulses +5% and the frame punches +1.2% on downbeats.
- Rings and chips land on the **spoken word** using `cue('phrase')`.
- Only one thing moves at a time.

## 5. Captions (always on)

- Word by word in a dark pill (`rgba(14,18,13,.94)`), Plus Jakarta Sans 800 at 60 px, top 1545 px. The word being spoken turns lime `#B6F07A`.
- Chunks of at most 3 words or 14 characters. Break on punctuation or on gaps over 0.35 s.
- Numbers are shown as digits (`capMap` in `PKGCFG`), and the CTA keyword in quotes and capitals.
- **Captions must match the voice exactly.** Take them from the TTS word timings of the same audio file that goes into the mix.

## 6. Pipeline

Before running any step, read `example/index.html`, `example/anim.js` and `example/words.js` (the jewellery video) to see the structure.

```bash
# 0. frames as HTML: <dir>/index.html loads words.js, the video's anim.js, PKGCFG, then ../engine/pkg.js
# 1. snapshots for approval
node engine/snapshots.js <dir> <outdir> <frames>
# 2. voice: generate on eleven_v4 with Liam (1 take), then speed up and clean
ffmpeg -i voice.mp3 -af "$VOICE_SPEED_FILTER,$VOICE_CLARITY_EQ" -ar 48000 voice_fast.wav
# 3. words.js from the TTS word timings ÷ 1.1  ->  window.WORDS=[[word,start,end],...]
# 4. packaging: tempo map, beat snap, captions  ->  pkg.json + sfx.json
node engine/pkx.js /abs/path/<dir>
# 5. cut impacts
python3 engine/score.py <dir>/pkg.json <dir>/fx.wav fx
# 6. mix (voice + sfx, no music)
python3 engine/mix.py voice_fast.wav none <dir>/fx.wav <dir>/sfx.json <dur> <dir>/final.wav
# 7. render and mux
node engine/render.js /abs/path/<dir> <dir>/v.mp4 30
ffmpeg -i <dir>/v.mp4 -i <dir>/final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart out.mp4
```

The `example/` folder holds code only. Its images are not in the repo.

## 7. Before you deliver

- [ ] Grab frames at 6–7 points and check that the caption on screen matches the word being spoken.
- [ ] The hook's first spoken words land in under 1 s.
- [ ] No background music. Sound effects never cover the end of a sentence.
- [ ] Every number on screen is real and sourced.
- [ ] Nothing sits inside the top 220 px or below 1500 px, apart from the captions.
- [ ] The cost was stated before any paid generation.
- [ ] The video is added to `VIDEOS.md` with its hook, script, voice and caption.

## 8. Honesty rules

- Never promise sales, growth or "viral".
- No fake reviews and no fake results. Concepts, AI images and spec ads are labelled `CONCEPT` / `SPEC · AI`.
- Blur the faces of real people who aren't ours.
- Use AI image or video tools (Higgsfield) only when the user names them, and show the cost first.
- Never click "Accept" on cookie pop-ups on third-party sites.
