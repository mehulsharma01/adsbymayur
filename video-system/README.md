# Video system

Everything needed to make an @adsbymayur reel in code. Read `STYLE.md` first.

| Folder | What is in it |
| --- | --- |
| `img/el/` | Cut-out props (tag, box, van, hand, receipt, tape, button, parcel, paper ball) and full-screen textures |
| `img/r/` | Realistic scenes with a see-through screen: hand holding a phone, laptop on a desk |
| `ui-kit/ui-kit.js` | Coded screens: iPhone status bar, Safari bar, Google search with typing, suggestions and results, icons, pills |
| `ui-kit/shop-page.js` | A full mobile product page in code. Price, reviews and delivery rows open and close, so you can show them being added |
| `engine/shell.html` | Timeline, word-by-word text, transitions, springs, film grain |
| `sfx/` | Click, pop, marker, typing, whoosh, ding, thud and more |
| `research/` | Our study of 37 live product pages, 24 Dec 2026 |
| `reels/` | One folder per reel: script, scenes, sound cues |
| `tools/` | Page capture, build, stills check, sound mix, render |

## Make a reel

```bash
cd video-system
tools/setup.sh                                   # photos and logos that are not stored in this public repo
node tools/capture.js rothys https://...         # real page screenshots
python3 tools/build.py where-is-the-price        # writes where-is-the-price.html
node tools/shot.js where-is-the-price.html pv list 0,1.5,4.5   # check stills before rendering
python3 tools/mix.py reels/where-is-the-price/sfx_cues.py 18.6 voice.wav mixed.wav
tools/render.sh where-is-the-price 18.6 mixed.wav
```

Needs Node with Playwright, Python with numpy, soundfile and Pillow, and ffmpeg.

`where-is-the-price` also uses `img/wall/<store>.jpg`, the first phone screen of each store in `research/`, with strangers' faces blurred.

Its last scene uses `img/pair_c.png`, a cut-out of any product. The brand's blue shoe cut-out is made from the photos in the private repo.

`five-things` needs the shoe photoshoot from the private repo in `img/s/` (gallery shots `g1`, `g2`, `top`, `back`, `sole`, `toe`, `lace`, `heel`, and `p1` to `p5`), the cut-outs `img/sit_b2.png` and `img/sit_c2.png`, and the store screens in `img/wall/`.

`five-things-v2` needs the same shoe photos and store screens, plus `img/r/rothys.png`, a phone screenshot of the Rothy's product page (1170 px wide) made with `tools/capture.js`.

## Also saved

- `voice/`: the original voice recordings (Liam, ElevenLabs), before speed changes.
- `reels/good-vs-bad-page/build.js` and `reels/on-discounts/scene.html`: scenes from earlier reels, kept for reference. They were made with an older kit, so they need small changes to run.
- `tools/cutout.py` removes a background (needs the ISNet model at `model/isnet.onnx`). `tools/cutout_style.py` turns the cut-out black and white with blue shoes and a white outline. `tools/voice_pauses.py` adds pauses to a voice recording. Edit the file names inside before running.
