# 500 clicks. 0 sales. (one ad, one product, one mistake)

Topic 1, 18.8 s, keyword CHECK. One shopper taps one real ad and lands on the homepage instead of the product. Voice: Gaston, 1.12x.

- `index.html`: the whole reel, drawn for any time by `render(t)`. Cuts follow the word times in the voice.
- `node render.js "$PWD/silent.mp4"` renders it. `node render.js x 0,5.1` makes stills in `pk/`.
- `python3 sound.py` writes `mix.wav`. Join the two with ffmpeg.
- `checklist.md`: what to send to people who comment. `caption.txt`: the post caption.
- Not committed (public repo): `gad.jpg` (the ad), `home.jpg` and `kit.jpg` (pages, from the `capture-*.js` files).
- Pages captured 27 Dec 2026. The advertised kit was not on the homepage that day. Check again before posting.
- Say "imagine you land here": we do not know where this brand's ad links to.
- Opening: one camera move over an example ads table (numbers are made up, not a real account). The first opening, cursors around a button and then a chart, was replaced because the owner was not sure about it.
- No AI-generated pictures. Rejected on the way: generated shop scenes, and a version with three brands.
