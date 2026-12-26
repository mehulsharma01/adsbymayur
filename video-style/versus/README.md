# "X vs Y ads" reel template

Rebuilt from the owner's "Direct vs Indirect ads" reel. Use it when they ask for this kind of video: short, fast, real ads side by side.

- **Hook (0 to 2.5 s):** sky, a wall of 12 real ads, the title card, then one pill line. Frame 0 already shows the wall and title.
- **Six pairs (about 1.2 s each):** dark. Type X on the left, type Y on the right, one plain fact under each. Videos play.
- **End card:** sky, the takeaway in one line, a fan of ads, "Comment KEYWORD".
- **Voice:** Liam, `eleven_v4`, one take, 1.18x. It only names the title, each pair and the ending. No music, no word captions.

## Make a new one
1. Edit `data.js` (words, pairs, keyword). Every fact must be readable in the ad itself.
2. Put the ads in `img/` (not committed): images `a1.jpg`, `b1.jpg` ... at 720x1278; videos as frames `b3_01.jpg` ... at 30 fps. Add the frame count as the fifth value in `data.js`. Also add `sky.jpg` (from `video-system/tools/setup.sh`).
3. Save the voice as `voice.mp3`, put its word start times in `sound.py`, then run `python3 sound.py`. This sets every cut.
4. `node ../engine/render_fast.js "$PWD" "$PWD/silent.mp4"`, then join it with `mix.wav` using ffmpeg.

Open `index.html?play` to watch it in a browser.
