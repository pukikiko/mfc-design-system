# MFC Design System — The Salmon Standard

**Version 1.0 · 2026**

A small, opinionated interface language for every MFC application:

- **Headings** are an elegant italic serif: **Instrument Serif Italic**, weight 400.
- **Paragraphs, labels and UI copy** are monospace: **IBM Plex Mono**.
- **Colour** revolves around one anchor, **`#FA8072` (Salmon 500)**, with warm ink/bone neutrals and four quiet functional signals.
- **Surfaces** are frosted glass: translucent fills, backdrop blur, a 1px border and one inner highlight.
- **Gradients** are effectively banned. Depth comes from blur, borders, flat colour blocks and hard offset shadows.
- **Corners** are square. Everywhere. `border-radius: 0`.

Open [`index.html`](index.html) for the interactive field guide and live component specimens. The system is intentionally minimal: one accent, two typefaces, one glass recipe and square edges.

---

## 1. Quick start

```html
<link rel="stylesheet" href="styles/tokens.css">
<link rel="stylesheet" href="styles/main.css">
<!-- plus whatever app styles you write -->
```

```html
<html lang="en" data-theme="ink">   <!-- default: dark -->
<html lang="en" data-theme="paper"> <!-- alternate: light -->
```

Copy `assets/fonts/` alongside your build, keeping `styles/tokens.css` at the same relative depth so the `../assets/fonts/...` URLs resolve. Then use the semantic tokens rather than raw hex values in application code:

```css
.card {
  background: var(--glass-bg-strong);
  border: 1px solid var(--glass-border-strong);
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
  backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
  box-shadow: inset 0 1px 0 var(--glass-highlight), var(--glass-shadow);
  border-radius: var(--radius); /* 0px */
}
```

| File | Purpose |
| --- | --- |
| `index.html` | Interactive field guide and component specimens |
| `styles/tokens.css` | Fonts, raw palette, semantic tokens (Ink + Paper), spacing, motion |
| `styles/main.css` | Entire field guide: base, hero, sections, components, dialog, responsive rules |
| `scripts/app.js` | Theme, navigation, copy-to-clipboard, editable specimen, tabs, dialog, toasts |
| `tokens.json` | Machine-readable token summary |
| `assets/fonts/` | Self-hosted WOFF2 files and their SIL OFL licences |

The guide and its JavaScript are dependency-free. It works over any static server; some clipboard features need a secure context (`https://` or `localhost`), with a fallback for local files.

---

## 2. The four rules

1. **Salmon leads.** `#FA8072` is always the loudest colour on the screen. It owns primary action, focus and brand marks. Nothing else competes with it.
2. **Two voices.** Ideas go in italic serif headings. Explanations go in monospace paragraphs. Never swap their roles.
3. **Glass, not gloss.** Frosted panes only: translucent fill, blur, 1px border, 1px inner highlight. No glossy sheen, no fake bevels, no gradient fills.
4. **Cut every corner.** `border-radius: 0` on every element, including inputs, images, scrollbars, dialogs, badges, checkboxes, radio buttons, toggles and status marks. "Round" status dots are 5–6px squares.

---

## 3. Colour

### Anchor and balance

| Token | Value | Role |
| --- | --- | --- |
| `--salmon-500` | `#FA8072` | The anchor. Primary actions, active states, emphasis, focus origin |
| `--on-accent` | `#1B0B08` | Text and icons placed on salmon |

Recommended balance: **60% Ink** (surfaces and type), **30% Salmon** (action and emphasis), **10% Bone** (breathing room). In practice a mostly dark or paper interface with focused salmon moments feels right; avoid large salmon body-copy areas.

### Raw ramps

**Salmon** — `50 #FFF4F1 · 100 #FFE5DF · 200 #FFC8BD · 300 #FFAA9C · 400 #FD9284 · 500 #FA8072 · 600 #E46657 · 700 #AC4236 · 800 #85342C · 900 #59231D · 950 #2C110D`

**Ink** — `50 #F7F1EE · 100 #EAE1DC · 200 #CFC3BD · 300 #A99B95 · 400 #83756F · 500 #625651 · 600 #463D39 · 700 #2E2725 · 800 #1E1918 · 900 #141110 · 950 #0C0A09`

**Functional** — Moss `#8FA98A` (success), Amber `#E5B567` (warning), Tide `#88B0C8` (info), Ember `#DE5D5A` (danger). Use only for real state. Ember is never a primary action.

The field guide shows six selected steps from each ramp to keep the page quiet; the full 11-step ramps live in `tokens.css` and `tokens.json`.

### Semantic tokens

| Token | Ink (default) | Paper (alternate) | Use |
| --- | --- | --- | --- |
| `--bg` | `#0C0A09` | `#F4EDE9` | Page field |
| `--bg-tint` | `#0A0807` | `#EDE4DF` | Alternating section band |
| `--surface` | `#141110` | `#FBF7F4` | Solid panels and glass fallback |
| `--surface-raised` | `#1E1918` | `#FFFDFC` | Raised solid elements, disabled primary |
| `--text` | `#F7F1EE` | `#181211` | Headings, body copy |
| `--text-muted` | `#B7A9A3` | `#665954` | Supporting copy |
| `--text-faint` | `#948680` | `#71645F` | Metadata, eyebrows, helper text |
| `--accent` | `#FA8072` | `#FA8072` | Primary fills, marks, borders |
| `--accent-text` | `#FD9284` | `#AC4236` | Accent-coloured words and links |
| `--accent-hover` | `#FF978B` | `#FF978B` | Primary hover |
| `--accent-soft` | 14% salmon | 16% salmon | Tag and badge washes |
| `--accent-wash` | 8% salmon | 10% salmon | Row and hover washes |
| `--line` | 13% Bone | 14% Ink | Hairline dividers |
| `--line-strong` | 25% Bone | 28% Ink | Input and control borders |
| `--focus` | `#FFAA9C` | `#AC4236` | Focus outline |

Contrast checks:

- Ink `#1B0B08` on Salmon `#FA8072`: **7.7:1**
- Bone `#F7F1EE` on Ink `#0C0A09`: **17.7:1**
- Salmon 700 `#AC4236` on Paper `#F4EDE9`: **5.1:1**
- Salmon 500 is **not** a body-text colour on Paper. Use `--accent-text`, which resolves to Salmon 700 there.

All colour decisions should reference semantic tokens inside applications. Raw ramp values are for token definitions and swatch displays.

---

## 4. Typography

| Role | Family | Style | Weight | Notes |
| --- | --- | --- | --- | --- |
| Headings H1–H6 | Instrument Serif | Italic | 400 | Tracking `-0.02em` to `-0.03em`; never bold |
| Display / hero | Instrument Serif | Italic | 400 | `clamp(4.25rem, 8.4vw, 8.5rem)`, leading `0.86–0.95` |
| Paragraphs | IBM Plex Mono | Regular | 400 | `15px`, leading `1.72`, measure `52–68ch`, left aligned |
| Labels / eyebrows | IBM Plex Mono | SemiBold | 600 | `11px`, uppercase, tracking `+0.12em` |
| UI controls | IBM Plex Mono | Medium/SemiBold | 500/600 | `9.5–12px`, uppercase where it aids scanning |
| Code | IBM Plex Mono | Regular | 400 | `11–12px`, leading `1.85` |

Scale (`tokens.css`):

- `--text-display`: `clamp(68px, 8.4vw, 136px)` / 0.86 / -0.03em
- `--text-h1`: `clamp(48px, 5vw, 80px)` / 0.95 / -0.02em
- `--text-h2`: `clamp(38px, 3.8vw, 60px)` / 0.98 / -0.02em
- `--text-h3`: `clamp(27px, 2.3vw, 36px)` / 1.04 / -0.01em
- `--text-body`: `15px` / 1.72
- `--text-label`: `11px` / 600 / +0.12em / uppercase

Rules:

- All headings are italic serif. No bold, no synthetic italic, no alternate sans heading font.
- Paragraphs and long-form copy are always monospace.
- Emphasis inside mono copy uses weight 500 or 600, never serif.
- Labels are uppercase mono with tracking. Do not letter-space body copy.
- Never centre paragraphs longer than two lines.

---

## 5. Glass and geometry

Three glass depths are available. Choose the shallowest one that separates the surface from its background.

| Depth | Token/recipe | Typical use |
| --- | --- | --- |
| Quiet | 8px blur, `--glass-bg` | Chips, table headers, quiet metadata |
| House | 20px blur, `--glass-bg-strong` | Default cards, navigation, hero specimen, sidebars |
| Deep | 32px blur, `--glass-bg-heavy` | Dialogs, menus and overlays over busy content |

Glass rules:

- Every pane has a 1px border and a 1px inner top highlight; this edge is what makes it legible.
- Glass always floats **above** content. Never place glass behind long-form body copy.
- Never stack more than two glass panes. If a glass pane sits on another, the lower one must be solid or the upper one must be deep frost.
- Over bright fills, smoke the glass with ink rather than lightening it, so light text keeps contrast (see `.glass-stage` tokens).
- Always ship a fallback for browsers without `backdrop-filter`. The `@supports not (...)` pattern in `main.css` swaps in `--glass-solid`.
- Depth is flat: solid blocks, hairlines, blur and hard offset shadows. **No gradient backgrounds, gradient text, gradient borders or gradient overlays.**
- The page stays flat: no background textures, no noise, no decorative gradients. Surfaces are either `--bg`, `--bg-tint` or a single glass pane.
- Radius is always `0px`. Hard shadows use square offsets: `4px 4px 0` for hover lift, `6–8px` for glass and dialogs.

---

## 6. Component guidelines

- **Buttons:** primary (solid salmon) is limited to one per surface. Secondary is glass, ghost is bordered transparent, danger is outline-only until hover. Height 42px by default, 52px for prominent actions. Labels are uppercase mono 10.5px with `0.1em` tracking. Hover lifts the button 2px with a `4px 4px 0` hard shadow. Disabled primary uses `--surface-raised` with faint text instead of a washed-out salmon.
- **Forms:** 44px fields, glass-tinted fill, 1px `--line-strong` border, 13px padding, square corners. Focus switches the border to salmon. Checkboxes are 16px squares with a check; radios are squares with an 8px inner square; toggles are 42×22px rectangles with a square knob. Labels are 9.5px uppercase mono above the field.
- **Feedback:** tags are 26px rectangles, never pills. Status is a 6px square plus text. Alerts use a 3px coloured left border and a 24px square icon frame. Progress bars are single flat fills, 8px high.
- **Tabs / navigation:** active tabs use a 2px salmon underline and a subtle glass fill. The header is a single glass bar; on small screens its links collapse into a glass menu sheet. Navigation stays flat and quiet: no pills, no breadcrumb ornaments.
- **Tables:** uppercase 9.5px mono headers, 11px mono cells, hairline row dividers, salmon-tinted row hover, right-aligned icon actions. Tables scroll horizontally rather than collapsing, and become keyboard-focusable regions when they do.
- **Dialogs:** native `<dialog>`, 32px blur, scrim = ink at 66% with 6px blur, 1px edge, 8px salmon hard offset, square corners. Escape, backdrop click and Cancel close.
- **Toasts:** bottom-right stack (full-width on mobile), deep glass fill, 3px coloured left border, square status mark, auto-dismiss after 3 seconds, `role="status"` live region.
- **Icons:** 24px grid, 1.75px stroke, square caps and miter joins, no circular glyphs. A filled square denotes presence or active state.

The field guide deliberately shows a small core kit: buttons, form controls, feedback, tabs, a data table, a dialog and toasts. Add new components sparingly and only if they follow the four rules.

---

## 7. Accessibility and motion

- Use the supplied `:focus-visible` ring: 2px `--focus`, 3px offset. On salmon surfaces use Ink for the ring (see `.adopt`).
- Keep body text at AA contrast or better; use the semantic table above. `--text-muted` and `--text-faint` both clear 4.5:1 on their intended backgrounds.
- Interactive controls are real `<button>`, `<a>`, `<input>`, `<select>` and `<dialog>` elements. The tab widget implements arrow, Home and End keys; the menu closes on Escape and outside click.
- Editable specimens keep native text-editing behaviour.
- All scroll-reveal motion is skipped under `prefers-reduced-motion: reduce`; animations collapse to 0.01ms.
- Touch targets are at least 32px for compact controls and 42–52px for primary actions.
- Content remains usable without backdrop blur via the solid fallbacks.

---

## 8. Do / don't

| Do | Don't |
| --- | --- |
| Use `#FA8072` for primary action and identity | Introduce a second saturated brand colour |
| Set all headings in Instrument Serif Italic 400 | Bold headings or use serif for paragraphs |
| Set body copy in IBM Plex Mono with max 68ch | Set long paragraphs in a proportional or serif face |
| Use flat fills, blur, hairlines and hard shadows | Use gradient washes, glossy highlights or bevels |
| Keep every corner at 0px, including radio and check controls | Use pills, circles, rounded images or round scrollbars |
| Use salmon as a surface or accent border | Use `#FA8072` as body text on Paper (use `--accent-text`) |
| Smoke glass with ink when it floats over bright fills | Stack three or more glass layers |
| Label icon-only buttons for assistive tech | Rely on colour alone to communicate state |

---

## 9. Fonts and credits

- **Instrument Serif** — © 2022 The Instrument Serif Project Authors, SIL Open Font License 1.1 (`assets/fonts/OFL-InstrumentSerif.txt`).
- **IBM Plex Mono** — © 2017 IBM Corp., SIL Open Font License 1.1 (`assets/fonts/OFL-IBMPlexMono.txt`).

Both families are self-hosted from `assets/fonts/`. No third-party network requests are needed at runtime.
