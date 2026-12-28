# Videos made in this style

Add a row for every new video. Keep each script word for word, as it was voiced.

| # | Video | Status | Voice | Length |
|---|---|---|---|---|
| 1 | **1 watch, 5 ways to sell it** | Finished (v2): captions on, frame 2 removed, voice + SFX only | Joe (old voice, 1.1×). Re-voice with Liam to match the style. | 44.2 s |
| 2 | **Jewellery ad research: 48 UK ads, comment "REBUILD"** | Finished (v3): captions synced, beat-snapped graphics, voice + SFX only | **Liam** `TX3LPaxmHKxFdv7VOQHJ`, 1.1× | 43.7 s |
| 3 | **This £5 serum breaks 3 rules of selling online** | 7 frames built, script locked. Voice and render still to do. | Liam (planned) | — |
| 4 | **Sneaker drop: product, then the shoot (no text)** | Finished (v3): 1 product frame in our style, then 5 shoot photos full screen, no voice or captions, SFX only | None (visual-only, asked for by the user) | 9.9 s |
| 5 | **Sneaker chat reel: "I only have this product photo"** | Finished (v2): our style, chat on a realistic iPhone, then 5 shoot photos full screen. SFX only, no music | None | 10.9 s |
| 6 | **3,000+ ads, 0 to the homepage** (Ridge, ad-to-page match) | Finished: captions, voice + SFX only. Script, sources, caption and DM in `ridge/SCRIPT.md` | Liam, 1.1× | 44.6 s |

---

## 1. 1 watch, 5 ways to sell it

**Hook:** "One watch. Five ways to sell it."

**Script (voiced):**
> [confidently] One watch. Five ways to sell it. And every one is backed by research.
> One. Sell who wears it. Photos with a face are thirty-eight percent more likely to get likes.
> Two. Sell the colour. Make the dial the only colour in the frame, because colour can drive up to ninety percent of a first judgement.
> Three. Sell the difference. Show the wrist without it. Losses hit about twice as hard as gains.
> Four. Sell the mood. Match the scene to the dial. People make up their mind about a product in under ninety seconds.
> Five. Sell the craft. Get close, and name the metal. One in five failed purchases came from unclear product info.
> Follow for more watch ad breakdowns. One brand, five angles, every week.

**Caption map:** thirty-eight percent → 38%, ninety percent → 90%, ninety seconds → 90 seconds, one in five → 1 in 5.

**Notes:** the old frame 2 ("Same watch, 5 reasons to buy") was removed because it repeated the hook. The video goes from the hook straight to "One. Sell who wears it."

---

## 2. Jewellery ad research (48 UK ads)

**Hook:** "Two jewellery ads. Guess which one actually sold."

**Script (voiced):**
> [confidently] [upbeat] Two jewellery ads. Guess which one actually sold.
> This one ran for a hundred and twelve days. This one? Switched off after six.
> And that matters, because brands only keep paying for ads that make money.
> So I pulled forty-eight UK jewellery ads from the Ad Library. Most were dead within a week. Only nine kept running.
> And all nine did the same three things.
> One. Open on a face. Products get scrolled past. Faces make you stop.
> Two. Sell a moment, not a discount. A discount gets compared. A moment, you picture yourself in.
> Three. Show the detail up close. Far away looks cheap. Close up looks worth it.
> So we took the six-day ad, and rebuilt it with all three.
> Want yours rebuilt too? Comment "rebuild", and I'll send you the sheet.

**Caption map:** a hundred and twelve days → 112 days, forty-eight → 48, six → 6, nine → 9, six-day → 6-day, rebuild → "REBUILD", uk → UK, ad library → Ad Library.

**Instagram caption:**
> **One jewellery ad ran for 112 days. The other was switched off after 6.** 💍
>
> Brands only keep paying for ads that make them money. So the ads that run the longest tell you what's actually selling.
>
> I pulled 48 UK jewellery ads from the Meta Ad Library. Most were dead within a week. Only 9 kept running, and all 9 did the same 3 things:
>
> 1️⃣ **Open on a face.** Products get scrolled past. Faces make you stop.
> 2️⃣ **Sell a moment, not a discount.** A discount gets compared. A moment, you picture yourself in.
> 3️⃣ **Show the detail up close.** Far away looks cheap. Close up looks worth it.
>
> Then we took the ad that died in 6 days and rebuilt it with all 3.
>
> Want yours rebuilt too? 👇
> Comment **REBUILD** and I'll send you the sheet.
>
> Save this for your next jewellery shoot 📌
>
> #jewelleryads #jewellerybusiness #ukjewellery #jewellerybrand #metaads #facebookads #adcreative #creativestrategy #smallbusinessuk #ecommerceuk

---

## 3. This £5 serum breaks 3 rules of selling online

**Hook (headline):** "This £5 serum breaks 3 rules of *selling online.*"

**Frames:** hook (3 red ✕ Rule chips) → Rule one → Rule two → Rule three → recap (✕ Rule 1, 2, 3) → fix → CTA. A "RULES BROKEN" counter fills ✕ by ✕.

**Next:** voice the locked script with Liam (1 take, 1.1×), then run the pipeline in `SKILL.md`. Paste the script here, word for word, once it's voiced.

---

## 4. Sneaker drop: product, then the shoot

**Brief (from the user):** our skill style, one product photo as the first frame, then the photoshoot. No text.

**v1 (rejected):** 20 fast full-bleed cuts of 9 product shots + the shoot. Not our style.

**v2 (rejected: photos as cards):** `shoes/` uses `kit.css`, `engine/anim-engine.js` and `engine/pkg.js`, like the jewellery video.
- F1 dark hook (0–2 s): the hero product photo cut out (`img/p-hero-cut.png`), drop shadow and floor shadow, on a lime glow; slides in and settles.
- F2–F6 (3 beats each, last 4): one photoshoot card per frame (680 × 1209, radius 44), tilt settles, photo pushes in. Scenes: stone, dark, ice, mint, dark. F4 (shoes on feet) gets the lime ring.
- Push-up scene changes, blobs drift and pulse on the beat, frame punch on downbeats. 120 bpm, every cut on a beat.
- Sound: no music. Soft thud on each cut (`score.py … fx`), pop on the product, ding on the ring.

**v3 (current):** F1 stays as above (product cut-out on a dark frame with lime glow and blobs). F2–F6 are the shoot photos **full screen**, straight cuts, a small punch-in on each cut then a slow push. No cards, no ring.

**Departure from the locked style (asked for by the user):** no voice, no captions, no headlines, under 40 s.

**Images:** kept out of the repo (`shoes/.gitignore`). Product photo from the "Sneaker Reel Images" artifact; shoot photos from the user.

---

## 5. Sneaker chat reel: "I only have this product photo"

**Brief (from the user):** the client sends their one product photo, we reply "No problem", then the photoshoot images full screen, fast. Follow our video skill.

**v1 (rejected):** flat full-screen chat, cut to a Drive music track. The chat didn't look right, and music breaks our style.

**v2 (current):** `shoes-chat/` uses `kit.css`, `engine/anim-engine.js` and `engine/pkg.js` (120 bpm, every entrance on the 8th-note grid).
- F1 dark hook (0–5 s): a realistic iPhone (titanium frame, Dynamic Island, glass glare, side buttons, floor shadow, −3° tilt) on a lime glow, with blobs. Inside: a WhatsApp iOS chat built at 390 × 844 pt (light header with green icons, doodle wallpaper, bubble tails, blue ticks).
  - 0.75 s the client's photo arrives (lime ring at 1.25 s); "typing…" in the header; 1.75 s "I only have this product photo".
  - 2.25 s the keyboard comes up, we type "No problem" (keys light up), 3.75 s it sends, 4.25 s the ticks turn blue. The phone straightens and pushes in.
- 5 s: push-up scene change into the shoot. Flowers wall, steps, bench, ledge, then the hold-up shot, full screen, straight cuts every 2 beats, ending on a 2 s hold.
- Sound: no music. Soft thud on each cut, whoosh into the shoot, pop on incoming messages, tick on the ring, typing, a click on send, a shutter on the photo cuts. About −13 LUFS.

**Departure from the locked style (asked for by the user):** no voice, no captions or headlines.

---

## Discount vs Reason ads (Dec 2026)

`versus/`: 14 s, 12 real skincare ads in six pairs, keyword REASON. Made after the owner rejected the Ridge teardown and sent "Direct vs Indirect ads" as the format. The source of that reel was not found in the repos checked, so the format was rebuilt from the video.

**Rejected:** same editing as the reel the owner sent, with different content.

---

## One product, five shots (Dec 2026)

`one-take/`: 28 s, a single endless zoom through the studio's own dog harness shoot. Keyword SHOTS. Lime strap = shopper's question, dark strap = the shot that answers it. Loops.

## 500 clicks. 0 sales. (Dec 2026)

`reel-style/reels/one-click/`: 18.8 s, keyword CHECK. The camera slides across an ads table from 500 link clicks to 0 purchases, then one tap is followed from a real ad to the wrong page and the right one.

## Looks already used (do not repeat)

Sky with ad grid and pairs; dark research scenes with rings and chips; bento cards; collage cut-outs on discs; phone chat; fast full-screen photo cuts; page teardown; one-take zoom; ads-table slide and follow-one-tap.
