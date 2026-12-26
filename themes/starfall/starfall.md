# Starfall — Rev A

Derived from the tack room at Starfall Hill Stables and the sky over its hill. Benchmark is the parcel; Starfall is the business that runs on it. Every element traces to leather, hay, show ribbons, a stall door, or the night sky the place is named for. Extend from the same source.

Stylesheet: `starfall.css` (drop-in, both shades). Script: `starfall-sky.js` (the hero sky). Specimen: `specimen.html`.

Set on the root: `data-theme="starfall" data-shade="hayloft|nightcheck"`.

## Tokens

| Role | Hayloft (light) | Night Check (dark) |
|---|---|---|
| ground | `#ECE7D6` | `#11141D` |
| panel | `#F5F1E4` | `#181C28` |
| inset | `#E0DAC6` | `#202533` |
| line | `#CFC8B1` | `#2C3244` |
| line strong | `#A9A188` | `#434A60` |
| ink | `#1B2030` | `#E9E6DA` |
| ink label | `#4C5060` | `#A6A9B6` |
| ink annotation | `#6F7280` | `#7F8394` |
| Saddle | `#7A4A2A` | `#CF9A68` |
| Kicker | `#A3302B` | `#E5746A` |
| Timothy | `#456530` | `#96B878` |
| Stall Brass | `#7D6226` | `#CDAA55` |

**Hayloft** is oat straw in loft light: a dry yellow-grey, never white, never Solera's parchment. **Night Check** is the last walk through the barn before bed: the sky over the hill, blue-black. The two shades share one idea: Hayloft's ink is Night Check's ground, so the night is the ink by day and the page by night.

Ink on ground is 13.1:1 (Hayloft) and 14.7:1 (Night Check). Every accent clears 4.5:1 on ground and panel in both shades. Ink annotation is 3.9:1 on Hayloft ground and is annotation only.

Three fixed sky values serve the hero in both shades and are not shade tokens: sky top `#0C0F17`, sky low `#1D2540`, starlight `#E9E6DA`.

## Accent roles — do not improvise

- **Saddle** (oiled saddle leather): structure, measurement, eyebrows, section rules, the stitch, neutral status.
- **Kicker** (the red ribbon tied in the tail of a horse that kicks): the emphasis color. Risk, cost, overdue, totals, the number that decides something.
- **Timothy** (timothy hay and the pasture it comes from): resolved, paid, sound, signed, recommended.
- **Stall Brass** (the engraved plate on a stall door): the signature plate and the rev mark only. Nowhere else.

Same three-tier ink rule as the other themes: **the faintest tier never labels anything.**

## Type

Two faces. Solera's Rev A taught that period type reads as too traditional, so the stable feel comes from the materials, not the letters.

- **Work Sans** (500/600/700) — headings, labels, tables, data, eyebrows, tabular figures. Clean and sturdy, with true tabular numerals for ledgers and invoices.
- **Literata** (400/600) — running prose at 17px / 1.65. Agreements, waivers and barn rules are long and get printed; this is a book face built for that.

Headings, artifact titles and button labels are Title Case. Labels and eyebrows are uppercase and tracked.

Never IBM Plex (day job). Never Inter or Space Grotesk.

```
https://fonts.googleapis.com/css2?family=Work+Sans:wght@500;600;700&family=Literata:opsz,wght@7..72,400;7..72,600&display=swap
```

## Conventions

These are what make it recognizable. Colors alone are not the theme.

**Saddle stitch.** Every panel carries a dashed saddle line 5px inside its top edge: the stitch row along a strap. Top edge only, square corners. (Toolpath has a top-right bracket and Benchmark a top-left tick. Starfall has neither.)

**Starfall hero.** The hero is night in both shades: a sky gradient, a seeded star field, three meteors falling on one radiant toward the lower left, and the hill cut from the page ground so the page rises into the sky. `starfall-sky.js` draws it as SVG into `<div class="sky" aria-hidden="true">`. Nothing moves. The seed is fixed, so every artifact shows the same sky; change it only on purpose. Three meteors, never more: more is a screensaver.

**Stall card rows.** Key and value on a ruled line, as on the card hung on a stall door: `<dl class="stall">`. Use for any key/value content. Totals take a kicker rule and kicker text.

**Tail-ribbon status.** Status is a small forked ribbon plus text, never color alone: `DUE 01-15`, `PAID`, `VET HOLD`. Saddle is neutral, kicker is risk, timothy is settled.

**Heights in hands.** A horse's height is written in hands, `15.2 hh`. The digit after the point is inches, 0 to 3, so `15.2` is fifteen hands two inches and `15.5` does not exist. Never convert to a decimal.

**Callouts carry a 3px left rule**, kicker for risk and timothy for a recommendation. Never centered, never a rounded card.

**Print.** Hayloft is the usual shade because the business's documents end up on paper. `@media print` swaps the ground to white, keeps the accents, and keeps the hero's night. Add `.no-print` to controls.

## The signature — stall plate

Every Starfall artifact ends with a stall plate: a rectangle with a 2px stall-brass border and a slotted screw at each end, on the inset ground. Three engraved lines centered — `STARFALL HILL STABLES` as the uppercase label, the document's name in Work Sans 700, and `LICKING COUNTY · OHIO`. Beside it, the same four-cell strip the other themes use:

| PROJECT | REV | DATE | DRAWN |
|---|---|---|---|
| project name | letter, in stall brass | ISO `YYYY-MM-DD` | `JDC` |

Bump the rev letter on meaningful revisions within a conversation. Never omit the plate. The business abbreviation is `SHS`; use it in eyebrows, not on the plate.

## Accessibility

Status uses a ribbon plus a label. Focus-visible rings in kicker on all interactive elements. The shade toggle carries `aria-label`. The sky is `aria-hidden` and static, so reduced motion needs no special case there; `prefers-reduced-motion` disables transitions. Three-state theming on `data-shade` as in Benchmark: `[data-theme="starfall"]` defines Hayloft, `@media (prefers-color-scheme:dark)` guarded as `:not([data-shade="hayloft"])` defines Night Check, and `[data-shade="nightcheck"]` defines it again so the toggle wins both directions.
