# adsbymayur video design system

The one file to follow for every faceless Reel, so each new video has the same colours, type, layout, mockups, motion and sound. The graphics change with each video's story. The system stays the same.

Reference videos:
- **Watch video:** "1 watch, 5 ways to sell it" (v8, approved).
- **UK page teardown:** The Ordinary Niacinamide (v3 frames).

---

## 1. The look in one line

Dark ink and warm stone scenes, one lime accent, a bold sans headline with one serif-italic word. Each frame has one large realistic hero (a photo-real ad or a realistic iPhone showing a real page) on a soft round backdrop, then one ring, one or two chips and one sourced stat.

## 2. Canvas and safe zones

| | |
|---|---|
| Canvas | 1080 × 1920, 30 fps, H.264 CRF 18, AAC 192k |
| Side margin | 72 px (content width 936) |
| Instagram covers | top 0–220 and bottom 1500–1920: keep text out |
| Chapter pill | top 192, height 64 (hook and last frame only) |
| Headline | top 300 for 2 lines, top 250 for 1 line |
| Hero / graphic stage | 420–1340 |
| Data strip | 1362–1494, height 132 |
| Number badge | 72 px lime circle at (40, 396), marks fix 1, 2, 3 … |

## 3. Colour

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#0E120D` | dark scenes, text on light |
| `--lime` | `#B6F07A` | the one accent: rings, chips, numbers, highlights |
| `--stone` | `#F4EEE6` | warm light scenes |
| ice | `#E4EEF8` | "data / distance" scenes, highlight `#1F6FB8` |
| mint | `#EAF3E1` | "money / offer" scenes, highlight `#2E8B1E` |
| `--red` | `#E5484D` | problems only: ✕ chips, red rings, problem markers |
| follow blue | `#1877F2` | the Follow button only |

Highlight colour (`--hi`) per scene: dark → lime `#B6F07A`, stone → green `#2E8B1E`, ice → blue `#1F6FB8`.

Rhythm: alternate dark and light scenes. The hook, any "proof" moment and the ending are dark.

## 4. Type

| Role | Font | Size |
|---|---|---|
| Headline | Plus Jakarta Sans 800, −0.045em | 100 / 1.04, auto-shrinks to fit 936 |
| Accent word | Instrument Serif italic | 1.14em of the headline |
| Chips / labels | Plus Jakarta Sans 700–800 | 28–33 |
| Data labels, sources | JetBrains Mono 700 | 15–24, uppercase, +0.08–0.1em |
| UI inside mockups | Inter | as on the real page |

Rule: one serif-italic word or phrase per headline. That's the word the voice stresses.

## 5. Components (class names in `kit.css`)

| Component | Class | Notes |
|---|---|---|
| Frame | `.fr` with `--bg --ink2 --hi --blob` | one idea per frame |
| Soft backdrop | `.blob` / `.glow` | the round shape behind the hero, drifts 70 px per scene |
| Chapter pill | `.chap` | ink pill, lime icon dot |
| Headline | `.hl` > `.ln`, `.ln.b` | line 2 in highlight colour |
| Number badge | `.num` | 1, 2, 3 for each fix or way |
| **Realistic iPhone** | `.iph` > `.bz` > `.scr` (`.sbar` status bar, `.pgw` page, `.saf` Safari bar, `.isl` island, `.gl` glass glare, `.bt` buttons) | titanium frame, side buttons, glass glare, floor shadow |
| Page crop card | `.pgc` / `.card2` | a real screenshot slice, radius 26–28 |
| Ring (good / bad) | `.ring`, `.ring.red` | 6 px lime (or red), 10 px halo, glow; pulses on the beat |
| Marker dot | `.mk.r`, `.mk.g` | 60 px red/lime numbered dots on a mockup |
| Chip / pill | `.chip`, `.lab`, `.pill2` | ✓ lime, ✕ red, dark for neutral |
| Sticker | `.stk2` | round, tilted −8°: price, "3 scrolls down" |
| Data strip | `.data` (`.data.dk` on dark) | ring chart `.dn data-p="57"` or big number, sentence, source in mono, "WHY IT WORKS" tag |
| Scroll map | `.map` | whole page as a slim strip, first screen bracketed, problem pinned |
| Slide grid | `.slide`, `.good`, `.bad2` | real gallery / ad images in a 3 × 2 grid |
| Fold line | `.fold2` | red dashed "END OF FIRST SCREEN" |
| Follow button | `.fol` | last frame |
| Disclaimer | `.disc` | mono, muted, inside the safe zone |

## 6. Realistic mockups (required)

Every video mixes **realistic mockups** with **flat graphics**, like the watch video:
- **Photo-real hero.** Each frame leads with something that looks real: the product photo cut out with a drop shadow, a real ad, or a real web page inside the realistic iPhone (`.iph`). Never a grey wireframe.
- **iPhone rules.** 9:41 status bar, Dynamic Island, Safari bar showing the real domain. Tilt −3° to +5° and keep a soft floor shadow. Use two phones side by side for before/after.
- **Real assets.** Use real screenshots (captured at 390 × 844, ×3 scale) and real product images. Hide cookie pop-ups in our own view; never click Accept for the user.
- **Faces.** Blur faces of real people (models, customers) that aren't ours.
- **Concepts.** Anything we redesign or generate is labelled `SPEC`, `CONCEPT` or `AFTER · SUGGESTED`.
- **AI images.** AI-generated scenes (Higgsfield) only with the user's permission and a cost shown first.

## 7. Motion

The engine is `engine/anim-engine.js`, with `engine/pkg.js` on top (beat grid, beat snap, captions). It gives keyframes `A(el, prop, [[t, v, ease]])` plus the helpers `pop`, `rise`, `slideIn`, `head`, `chap`, `countUp`, `typeV`, `pulse`, `sfx`, and `cue('phrase')` for word timing.

| Move | Spec |
|---|---|
| Scene change | push up: new frame y 1920→0 in 0.62 s expo; old frame y 0→−380; whoosh at −0.06 s |
| Camera drift | each frame scales 1→1.03 across its length; blob drifts x +70, rotate +8° |
| Headline | words rise from a mask, y 150→0, 0.8 s expo, 65 ms apart; line 2 starts on its spoken word |
| Pop | opacity 0→1 in 0.14 s, scale 0.6→1 back-ease 0.5 s, rotate −5°→0 |
| Rise | y 70→0, 0.7 s expo |
| Ring / chip | lands **on the spoken word** (`cue()`), then pulses on every music beat |
| Count-up | 0.9 s ease-out, on the word |
| Rule | one thing moves at a time, 0.3–0.5 s apart; nothing moves without a reason in the voice |

## 8. Voice, music, sound

> **Superseded.** Voice and sound now follow `SKILL.md` and `.env`: Liam (`TX3LPaxmHKxFdv7VOQHJ`) at 1.10×, **no background music**, sound effects only, word-by-word captions. The notes below are kept as history.

- **Voice.** ElevenLabs `eleven_v4`, voice **Moses** (`uPdPVJPZIryn3WAH8mKG`), young American, calm and friendly, never salesy. One take (generations_count 1). Sped up to 1.05× (`atempo=1.05`), normalised to −15 LUFS. Word timestamps come from the generation, so there's no transcription step.
- **Hook.** The first spoken words must land in under 1 second and say the payoff.
- **Music.** ElevenLabs music, trap-pop, no vocals. Start on the drop and loop whole bars so it ends on the video's end. −21 LUFS, ducked under the voice (sidechain threshold 0.02, ratio 4).
- **Sound effects.** Whoosh on scene changes, pop on chips, tick on rings, +6 dB over each file's level.
- **Master.** Mix to −14 LUFS, true peak −1.5, limiter 0.89 (`engine/mix.py`).
- **Credits.** Say the cost before generating: voice about 800–900, music about 900.

## 9. Making a video (pipeline)

1. **Topic and research.** Every number needs a source you have checked.
2. **Snapshots first.** Build the frames as HTML with `?f=N`, run `node engine/snapshots.js <dir> <out> N`, and get approval.
3. **Script.** Write it to the frames, about 45 s, and get approval before spending credits.
4. **Voice.** Generate, write `words.js`, and cue the animation to the words.
5. **Render.** Run `node engine/render.js <dir> out.mp4 30`.
6. **Mix and mux.** Run `python3 engine/mix.py`, then mux with ffmpeg (`-c:v copy -c:a aac -b:a 192k`).

## 10. Honesty rules

- Every number on screen is real and sourced in mono under it.
- Never promise sales, growth or "viral".
- Teardowns of real brands are framed as commentary: what it gets right, then the fixes. End with "Independent teardown. Not affiliated with …" plus the capture date.
- Redesigns only reuse the brand's own words, claims and photos unless they're labelled concept.
- Spec ads for real brands carry `SPEC · AI` and a disclaimer.
- No logo of ours on screen. The account name is the brand.

## 11. Checklist before rendering

- [ ] Headline readable in 1 second, one italic word
- [ ] One realistic hero per frame
- [ ] Ring or chip on the exact spoken word
- [ ] Stat strip has a real source
- [ ] Nothing inside top 220 or bottom 1500+
- [ ] Faces of strangers blurred; concepts labelled
- [ ] Cost shown before any paid generation
