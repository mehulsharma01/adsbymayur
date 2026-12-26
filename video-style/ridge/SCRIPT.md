# Ridge: 3,000+ ads, 0 to the homepage

**Voice script (as voiced, Liam, one take, 368 credits)**

> Three thousand ads. Not one goes to the homepage. This is Ridge. They sell wallets. And if you get clicks, but no sales, copy this. Look at their homepage. Wallets. Power banks. Luggage. Rings. You clicked for one thing. Now you have to go find it. So six in ten of their ads open a dedicated page instead. Like this one. The ad says: your carry-on isn't too small. It's full of air. Now watch the page. One. The headline finishes the thought. Pack smarter, not lighter. Two. It proves it in three photos. Pack. Pump. Close. Three. One product. One price. One button. So tonight, tap your own ad. If the first screen doesn't match it, fix that before you spend more. Comment PAGE, and I'll send you the checklist.

**Sources**
- 3,482 ads, 0 to the homepage, 2,098 (60%) to `/pages/` landing pages, and the ad line of 28 Nov: Meta Ad Library via Motion, 30 Nov 2026 (`content-calendar/reel-01-ridge-ad-library-decoded.md`, branch `claude/instagram-reel-analysis-dzw2wg`). Not re-pulled since.
- Homepage and landing page (ridge.com/pages/vacuum-packing-set-lp): captured 26 Dec 2026. $89, was $119.
- The ad card is a redraw: real ad copy, photo from ridge.com. The clicks/sales chart is marked EXAMPLE.

**Caption**

> 3,482 ads. Not one goes to the homepage.
>
> If you get clicks but no sales, check this before you touch the ad:
> 1. Does the first line repeat the ad's idea?
> 2. Does it prove it, in photos?
> 3. One product, one price, one button?
>
> Comment PAGE and I'll send you the checklist.
>
> Data: Meta Ad Library via Motion, 30 Nov 2026. Independent breakdown, not affiliated with Ridge.

**DM for "PAGE"**

> Open your best ad on your phone and tap it. Then check:
> ☐ The first line repeats the ad's idea
> ☐ Same product and same photo style as the ad
> ☐ Proof comes before the price
> ☐ One product, one price, one button
> ☐ No pop-up before they've read the first screen
> Any box empty? Fix the page before you spend more. Want me to look? Send me the ad link and the page link.

**Rebuild:** images are not in git (they belong to Ridge). Capture both pages at 390×844 ×3, cut them to the names used in `build.py`, put them in `img/`, then run `python3 build.py` and the pipeline in `../SKILL.md`. `../engine/render_fast.js` renders with four browsers at once.
