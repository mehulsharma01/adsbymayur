# One-take zoom reel

One camera move, no cuts. Each shopper question sends the camera into a point on the product, and the next shot is inside it. At the end it pulls back out through every shot to a board, then dives in again so the reel loops.

- **Lime strap:** the shopper's question. **Dark strap:** the shot that answers it. Straps are stitched like the harness and are fixed in the scene, so the camera flies past them.
- **Ring:** marks the dive point and follows the product.

## Files
- `data.js`: words, times, dive points, tags. `anim.js`: camera, openings, straps.
- `track.py` writes `track.js` (needs opencv-python-headless). `sound.py` writes `mix.wav`.
- `node render.js x 0,5,7.6` gives stills. `node render.js "$PWD/silent.mp4"` renders the video (fast moves are drawn up to nine times and averaged).
- Clips go in `v/1` to `v/5` as 1080x1920 JPEG frames (not committed).

Do not reuse this look for the next reel by default. The owner wants every reel to have its own style (26 Dec 2026).
