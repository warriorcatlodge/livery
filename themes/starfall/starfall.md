# Starfall — Rev D

Derived from the tack room at Starfall Hill Stables and the sky over its hill. Benchmark is the parcel; Starfall is the business that runs on it. Every element traces to leather, hay, show ribbons, a stall door, or the night sky the place is named for. Extend from the same source.

Stylesheet: `starfall.css` (drop-in, both shades). Script: `starfall-sky.js` (the hero sky). Specimen: `specimen.html`.

Set on the root: `data-theme="starfall" data-shade="hayloft|nightcheck"`.

## Tokens

| Role | Hayloft (light) | Night Check (dark) |
|---|---|---|
| ground | `#EAE6D9` | `#11141D` |
| panel | `#F3F0E5` | `#181C28` |
| inset | `#DEDACA` | `#202533` |
| line | `#CDC7B3` | `#2C3244` |
| line strong | `#A39C87` | `#434A60` |
| ink | `#1F2330` | `#E9E6DA` |
| ink label | `#4C5060` | `#A6A9B6` |
| ink annotation | `#6F7280` | `#7F8394` |
| Saddle | `#6D4D37` | `#BF9A78` |
| Kicker | `#90423E` | `#D1847E` |
| Timothy | `#475D38` | `#97AE82` |
| Stall Brass | `#6F5D34` | `#BAA268` |

**Hayloft** is oat straw in loft light: a dry yellow-grey, never white, never Solera's parchment. **Night Check** is the last walk through the barn before bed: the sky over the hill, blue-black. The two shades share one idea: Hayloft's ink is Night Check's ground, so the night is the ink by day and the page by night.

Ink on ground is 12.5:1 (Hayloft) and 14.7:1 (Night Check). Every accent clears 4.5:1 on ground, panel and inset in both shades. Ink annotation is 3.8:1 on Hayloft ground and is annotation only.

The accents are worn, not fresh: leather that has been oiled for years, a ribbon that has hung in the tack room, hay in the loft since August. Rev A's were a notch more saturated and read as too bold on Hayloft. Do not brighten them.

Three fixed sky values serve the hero in both shades and are not shade tokens: sky top `#0C0F17`, sky low `#1D2540`, starlight `#E9E6DA`.

## Accent roles — do not improvise

- **Saddle** (oiled saddle leather): structure, measurement, eyebrows, section rules, the stitch, neutral status.
- **Kicker** (the red ribbon tied in the tail of a horse that kicks): the emphasis color. Risk, cost, overdue, totals, the number that decides something.
- **Timothy** (timothy hay and the pasture it comes from): resolved, paid, sound, signed, recommended.
- **Stall Brass** (the engraved plate on a stall door): the signature plate and the rev mark only. Nowhere else.

Same three-tier ink rule as the other themes: **the faintest tier never labels anything.**

## Type

Rev A used Work Sans and Literata and read as sterile. Rev B goes old world by a touch: a warm display serif, true small caps for labels, and a calligraphic book face. It stops short of Didot or engraver's caps, which Solera's Rev A showed is too traditional.

- **Young Serif** (one weight) — headings and the plate name. A heavy old-style serif, like the lettering on a farm ledger or a painted sign.
- **Alegreya Sans SC** (500/700) — every label, eyebrow, column head, status and button. True small caps, so type labels in Title Case and never add `text-transform: uppercase`.
- **Alegreya Sans** (400/500/700) — table cells, values, form entries. Lining tabular figures.
- **Alegreya** (400/500/700, italic 400) — running prose at 18.5px / 1.6, with old-style figures so numbers sit in the line. Annotations and the hero lede are its italic.

Headings, artifact titles and button labels are Title Case.

Never IBM Plex (day job). Never Inter or Space Grotesk.

```
https://fonts.googleapis.com/css2?family=Young+Serif&family=Alegreya:ital,wght@0,400;0,500;0,700;1,400&family=Alegreya+Sans:wght@400;500;700&family=Alegreya+Sans+SC:wght@500;700&display=swap
```

## Strokes

No lone 1px hairlines. Lines come from a ledger and a harness:

- **Double rule**, thick then thin (`3px double`), under a table head, around the metadata strip, and as the left edge of a callout.
- **Dotted rule** (1.5px) between rows.
- **Stitch** (1.5px dashed, saddle) inside every panel.
- **Bookkeeper's double underline** in kicker beneath a total.
- **Star rule** between sections: the double rule broken at the center by a four-point star. `<hr class="section-rule">`. The same star is available inline as `<i class="star">`.

## Conventions

These are what make it recognizable. Colors alone are not the theme.

**Saddle stitch.** Every panel is a leather patch: a firm 1.5px edge with a 4px radius, and a row of saddle stitching 5px inside it on all four sides. (Toolpath has a top-right bracket and Benchmark a top-left tick. Starfall has neither.)

**Starfall hero.** The hero is night in both shades: a sky gradient, a seeded star field, three meteors falling on one radiant toward the lower left, and the hill cut from the page ground so the page rises into the sky. A three-board fence runs along the crest from mid-hill off the right edge, in silhouette. `starfall-sky.js` draws it as SVG into `<div class="sky" aria-hidden="true">`. Nothing moves. The seed is fixed, so every artifact shows the same sky; change it only on purpose. Three meteors, never more: more is a screensaver.

**Stall card rows.** Key and value on a dotted ledger line, as on the card hung on a stall door: `<dl class="stall">`. Use for any key/value content. Totals take the kicker double underline and kicker text.

**Tail-ribbon status.** Status is a small forked ribbon plus text, never color alone: `Due 01-15`, `Paid`, `Vet Hold`, in small caps. Saddle is neutral, kicker is risk, timothy is settled.

**Horseshoe list.** `<ul class="shod">` sets bullets as horseshoes in saddle, heels up. The shoe is drawn to real proportions (about as wide as long, widest just above the toe, branches closing toward the heels, web thinner at the heels) and ships as the `--shoe` mask, so it scales with the text at 0.74em. Do not rebuild it from borders: Rev C's border-radius U read as a cup, not a shoe. `<i class="shoe">` is the same mark inline. Use it for ordinary lists in prose; numbered steps stay numbered.

**Show rosette.** `<span class="rosette" role="img" aria-label="Recommended">` is a pleated rosette with two tails, timothy by default. It marks the one pick on a page: the recommended option, the best in class. One per page at most, or it stops meaning first place.

**Heights in hands.** A horse's height is written in hands, `15.2 hh`. The digit after the point is inches, 0 to 3, so `15.2` is fifteen hands two inches and `15.5` does not exist. Never convert to a decimal.

**Callouts carry a double left rule**, kicker for risk and timothy for a recommendation. Never centered, never a rounded card.

**Controls.** A button (`.btn`) is a small engraved plate: small-caps label, saddle border with an inner engraved line; `.btn.primary` is filled saddle. A field (`.field`) is a blank on a paper form: a small-caps label over one ruled line, no box, and the line turns to a kicker double rule on focus. Checkboxes take saddle.

**Print.** Hayloft is the usual shade because the business's documents end up on paper. `@media print` swaps the ground to white, keeps the accents, and keeps the hero's night. Add `.no-print` to controls.

## The signature — stall plate

Every Starfall artifact ends with a stall plate: a rectangle with a 2px stall-brass border, an engraved inner line, and a slotted screw at each end, on the inset ground. Three engraved lines centered — `Starfall Hill Stables` as the small-caps label, the document's name in Young Serif, and `Licking County · Ohio`. Beside it, the same four cells the other themes use, set between double rules:

| PROJECT | REV | DATE | DRAWN |
|---|---|---|---|
| project name | letter, in stall brass | ISO `YYYY-MM-DD` | `JDC` |

Bump the rev letter on meaningful revisions within a conversation. Never omit the plate. The business abbreviation is `SHS`; use it in eyebrows, not on the plate.

## Accessibility

Status uses a ribbon plus a label. Focus-visible rings in kicker on all interactive elements. The shade toggle carries `aria-label`. The sky is `aria-hidden` and static, so reduced motion needs no special case there; `prefers-reduced-motion` disables transitions. Three-state theming on `data-shade` as in Benchmark: `[data-theme="starfall"]` defines Hayloft, `@media (prefers-color-scheme:dark)` guarded as `:not([data-shade="hayloft"])` defines Night Check, and `[data-shade="nightcheck"]` defines it again so the toggle wins both directions.

## Revisions

- **Rev A** — first cut: Work Sans and Literata, single hairlines, stitch on the panel's top edge only.
- **Rev B** — Jeff: not distinctive enough, Hayloft colors a bit bold, strokes, fonts and controls too sterile; go old world by a touch and desaturate one notch. Accents desaturated by about a third in both shades. Type moved to Young Serif, Alegreya and Alegreya Sans with true small caps. Double, dotted and star rules replace hairlines. Stitching runs all the way round the panel. Buttons and form fields defined.
- **Rev C** — Jeff: a few more equine flourishes. Added the board fence on the hill, horseshoe list bullets and the show rosette. Nothing else changed.
- **Rev D** — Jeff: the horseshoe bullets were the wrong proportion and curvature. Redrawn as a path from a real shoe's shape.
