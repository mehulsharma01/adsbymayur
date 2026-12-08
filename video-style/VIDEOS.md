# Videos made in this style

Add a row for every new video. Keep each script word for word, as it was voiced.

| # | Video | Status | Voice | Length |
|---|---|---|---|---|
| 1 | **1 watch, 5 ways to sell it** | Finished (v2): captions on, frame 2 removed, voice + SFX only | Joe (old voice, 1.1×). Re-voice with Liam to match the style. | 44.2 s |
| 2 | **Jewellery ad research: 48 UK ads, comment "REBUILD"** | Finished (v3): captions synced, beat-snapped graphics, voice + SFX only | **Liam** `TX3LPaxmHKxFdv7VOQHJ`, 1.1× | 43.7 s |
| 3 | **This £5 serum breaks 3 rules of selling online** | 7 frames built, script locked. Voice and render still to do. | Liam (planned) | — |
| 4 | **Sneaker drop: product, then the shoot (no text)** | Finished (v1): 20 beat-cut shots, no voice, no captions, SFX only | None (visual-only, asked for by the user) | 11.6 s |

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

**Brief (from the user):** show the shoes as product first, then the photoshoot, with no text and fast-moving frames.

**Build:** `shoes/` (`index.html` + `anim.js`). Images come from the "Sneaker Reel Images" artifact (9 product shots) and the 5 photoshoot images; they are kept out of the repo (`shoes/.gitignore`).

**Cut list (120 bpm, every cut on a beat or 8th note):**
- 0–2.5 s: hero, side L, side R, top, back on a light stage (1 beat each).
- 2.5–3.5 s: toe, eyelet, heel, sole as cobalt cards (8th notes).
- 3.5–4 s: hero punch-in.
- 4–9 s: white flash into the shoot: flowers wall, steps, bench, ledge, hold-up (2 beats each).
- 9–10 s: recap of the shoot on 8th notes.
- 10–11.6 s: hold on the bench close-up.

**Sound:** no music. Soft thud on every cut (`score.py … fx`), pop on close-ups, shutter on shoot cuts, whoosh into the shoot. Mixed to about −13 LUFS.

**Departure from the locked style (asked for by the user):** no voice, no captions, no headlines, under 40 s.
