<p align="center">
  <img src="assets/readme-banner.svg" alt="MFC Design System — Soft colour. Sharp edges. Salmon 500, italic serif headings, monospace copy and square corners." width="100%">
</p>

# MFC Design System — The Salmon Standard

**Version 1.2 · 2026**

[Field guide](index.html) · [tokens.css](styles/tokens.css) · [tokens.json](tokens.json) · [Guidelines](#contents)

A small, opinionated interface language for every MFC application:

- **Headings** are an elegant italic serif: **Instrument Serif Italic**, weight 400.
- **Paragraphs, labels and UI copy** are monospace: **IBM Plex Mono**.
- **Colour** revolves around one anchor, **`#FA8072` (Salmon 500)**, with warm ink/bone neutrals and four quiet functional signals.
- **Surfaces** are frosted glass: translucent fills, backdrop blur, a 1px border and one inner highlight.
- **Gradients** are effectively banned. Depth comes from blur, borders, flat colour blocks and traditional soft shadows.
- **Corners** are square. Everywhere. `border-radius: 0`.
- **Motion** is state-only: short reveals, 2% button scale hovers, drawn bars and one-time figure count-ups — never ambient loops.
- **House extensions.** Slash-hatch progress, braille loading, square keycaps, mono section trails, metric strips, fact grids and calm empty states live here in Salmon Standard materials.

Open [`index.html`](index.html) for the interactive field guide, live component specimens and the reference dashboard (`06 Dashboard`). The system is intentionally minimal: one accent, two typefaces, one glass recipe, square edges and soft elevation.

---

## At a glance

| Area | Standard |
| --- | --- |
| **Anchor colour** | `#FA8072` — Salmon 500, balanced 60 / 30 / 10 with Ink and Bone |
| **Themes** | Ink (default dark) and Paper (light), driven by semantic tokens |
| **Display type** | Instrument Serif Italic, weight 400 — never bold |
| **Body type** | IBM Plex Mono, 400 / 500 / 600 — paragraphs, labels and controls |
| **Geometry** | `border-radius: 0` everywhere, 4px spacing grid, soft drop shadows |
| **Surfaces** | Three frosted-glass depths with solid fallbacks |
| **House extensions** | Hatch progress, braille loading, square keycaps, section trails, metric strips, fact grids, empty states |
| **Runtime** | Plain HTML, CSS and vanilla JavaScript — no dependencies, no build step |

## Field guide map

| Section | What lives there |
| --- | --- |
| **01 Foundations** | The four rules and how the interface expresses them |
| **02 Colour** | Salmon anchor, ratio bar, six-step ramps and copyable swatches |
| **03 Typography** | Editable type specimen, scale and typography rules |
| **04 Material** | Three glass depths over a live backdrop and the CSS recipe |
| **05 Components** | Buttons, forms, feedback, tabs, table, readouts, icons and ornaments |
| **06 Dashboard** | Reference composition with chrome strip, metrics, queue and state cards |

## Contents

- [At a glance](#at-a-glance)
- [Field guide map](#field-guide-map)
- [1. Quick start](#1-quick-start)
- [2. The four rules](#2-the-four-rules)
- [3. Colour](#3-colour)
- [4. Typography](#4-typography)
- [5. Glass and geometry](#5-glass-and-geometry)
- [6. Component guidelines](#6-component-guidelines)
- [7. Dashboard guidelines](#7-dashboard-guidelines)
- [8. Accessibility and motion](#8-accessibility-and-motion)
- [9. Do and don't](#9-do-and-dont)
- [10. Browser support](#10-browser-support)
- [11. Repository layout](#11-repository-layout)
- [12. Version notes](#12-version-notes)
- [13. Contributing](#13-contributing)
- [14. Fonts, credits and license](#14-fonts-credits-and-license)

---

## 1. Quick start

The field guide is a single static page — no build step, no framework, no dependencies.

### Preview the field guide

Clone the repository and either open [`index.html`](index.html) directly or serve it locally:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Serving over `localhost` also enables the clipboard features; they fall back gracefully when the page is opened from `file://`.

### Use the system in an app

1. **Copy the styles and fonts.** Keep the folder shape so the `../assets/fonts/...` URLs in `tokens.css` resolve:

   ```text
   styles/tokens.css
   styles/main.css
   assets/fonts/...
   ```

2. **Link the stylesheets** in your document head:

   ```html
   <link rel="stylesheet" href="styles/tokens.css">
   <link rel="stylesheet" href="styles/main.css">
   <!-- plus whatever app styles you write -->
   ```

3. **Pick a theme** on the root element. Ink is the default dark theme; Paper is the light alternate:

   ```html
   <html lang="en" data-theme="ink">   <!-- default: dark -->
   <html lang="en" data-theme="paper"> <!-- alternate: light -->
   ```

4. **Style with semantic tokens** rather than raw hex values:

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

Every component reads from the semantic layer, so switching `data-theme` between `ink` and `paper` changes the whole interface without touching component styles. The field guide also persists the choice in `localStorage` under `mfc-theme` and applies it before first paint.

### Field guide shortcuts

| Key | Action |
| --- | --- |
| `T` | Toggle Ink / Paper theme (ignored while typing) |
| `/` | Focus the dashboard filter |
| `←` `→` `Home` `End` | Move between tabs |
| `Esc` | Close a dialog or menu, or clear the dashboard filter |

### Files

| File | Purpose |
| --- | --- |
| [`index.html`](index.html) | Interactive field guide, component specimens, icon & graphics sheet and reference dashboard |
| [`styles/tokens.css`](styles/tokens.css) | Fonts, raw palette, semantic tokens (Ink + Paper), spacing, shadows, motion |
| [`styles/main.css`](styles/main.css) | Entire field guide: base, hero, sections, components, dashboard, dialog, responsive rules |
| [`scripts/app.js`](scripts/app.js) | Theme, shortcuts, navigation, copy-to-clipboard, editable specimen, tabs, dashboard filter, dialog, toasts, count-ups |
| [`tokens.json`](tokens.json) | Machine-readable token summary, including soft shadows and borrowed elements |
| [`assets/fonts/`](assets/fonts) | Self-hosted WOFF2 files and their SIL OFL licences |
| [`assets/readme-banner.svg`](assets/readme-banner.svg) | README banner graphic drawn from the same palette and type rules |

The guide and its JavaScript are dependency-free. It works over any static server; some clipboard features need a secure context (`https://` or `localhost`), with a fallback for local files.

---

## 2. The four rules

1. **Salmon leads.** `#FA8072` is always the loudest colour on the screen. It owns primary action, focus and brand marks. Nothing else competes with it.
2. **Two voices.** Ideas go in italic serif headings. Explanations go in monospace paragraphs. Figures in readouts share the serif voice; labels and captions stay mono. Never swap their roles.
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
- Large figures in readouts use Instrument Serif Italic with `tabular-nums`; their labels and captions stay mono.
- Emphasis inside mono copy uses weight 500 or 600, never serif.
- Labels are uppercase mono with tracking. Do not letter-space body copy.
- Section kickers pair a serif italic Roman numeral with a short hairline rule before the uppercase mono label.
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
- Depth is flat: solid blocks, hairlines, blur and soft shadows. **No gradient backgrounds, gradient text, gradient borders or gradient overlays.**
- The page stays flat: no background textures, no noise, no decorative gradients. Surfaces are either `--bg`, `--bg-tint` or a single glass pane.
- Radius is always `0px`. Elevation uses traditional, blurred drop shadows: `--shadow-lift-sm` for small marks, `--shadow-lift` for hover lift, `--shadow-lift-lg` for large panes and dialogs. Never use hard-offset (0-blur) block shadows, and never tint a shadow salmon.

---

## 6. Component guidelines

- **Buttons:** primary (solid salmon) is limited to one per surface. Secondary is glass, ghost is bordered transparent, danger is outline-only until hover. Height 42px by default, 52px for prominent actions, 34px (`btn--sm`) for dense dashboard toolbars. Labels are uppercase mono 10.5px with `0.1em` tracking. Hover grows the button 2% with a soft `--shadow-lift` shadow; pressed returns it flat. Disabled primary uses `--surface-raised` with faint text instead of a washed-out salmon.
- **Forms:** 44px fields, glass-tinted fill, 1px `--line-strong` border, 13px padding, square corners. Focus switches the border to salmon. Checkboxes are 16px squares with a check; radios are squares with an 8px inner square; toggles are 42×22px rectangles with a square knob. Labels are 9.5px uppercase mono above the field.
- **Feedback:** tags are 26px rectangles, never pills. Status is a 6px square plus text. Alerts use a 3px coloured left border and a 24px square icon frame. Progress uses the hatch track below.
- **Hatch progress:** the track is a row of real `/` monospace glyphs, never a gradient fill. Completed slashes use `--accent`, pending/held work uses `--warning`, remainder uses `--line-strong`. `value` and `max` share units; `pendingValue` is held work, not completion. `value = null` fills the track and crawls one character per cycle (paused under reduced motion). Square corners, `role="progressbar"`, and unknown work omits `aria-valuenow`.
- **Braille loading:** a pure-CSS spinner steps the ten braille frames in a 1em window. Pair it with visible text; it freezes on one frame under reduced motion. Never use a circular CSS spinner.
- **Keycaps:** `Kbd` is a square 22px (18px compact) mono key with a 1px border, field fill and inset highlight. Group keys with 4px gaps. Show the shortcut next to the action or in a dashboard shortcuts rail; never shape keys as pills.
- **Readouts:** a metric strip is a joined row of 3–4 square cells separated by 1px hairlines. Only the lead cell inverts to salmon with `--on-accent` text. Label is uppercase mono, figure is Instrument Serif Italic with `tabular-nums`, caption is faint mono. Fact grids are definition lists in square hairline boxes. No chart without a readable figure.
- **Empty states:** lead with a small square mark, an italic serif line, one mono sentence and at most one action. Calm is the point; never fill empty space with illustration noise.
- **Tabs / navigation:** active tabs use a 2px salmon underline and a subtle glass fill. The header is a single glass bar; on small screens its links collapse into a glass menu sheet. Navigation stays flat and quiet: no pills, no breadcrumb ornaments. Use square keycaps for real keyboard hints beside the control they operate.
- **Tables:** uppercase 9.5px mono headers, 11px mono cells, hairline row dividers, salmon-tinted row hover, right-aligned icon actions. Tables scroll horizontally rather than collapsing, and become keyboard-focusable regions when they do.
- **Dialogs:** native `<dialog>`, 32px blur, scrim = ink at 66% with 6px blur, 1px edge, soft `--shadow-lift-lg` elevation, square corners. Escape, backdrop click and Cancel close.
- **Toasts:** bottom-right stack (full-width on mobile), deep glass fill, 3px coloured left border, square status mark, auto-dismiss after 3 seconds, `role="status"` live region.
- **Icons:** 24px grid, 1.75px stroke, square caps and miter joins, no circular glyphs. A filled square denotes presence or active state. The sprite covers arrows, open, check, close, plus/minus, copy, download/upload, share, grid, alert, info, search, filter, sliders, columns, layers, server, clock, calendar, code, terminal, link, lock, edit, trash and expand. Icons are always paired with visible text or an accessible label; decorative icons are `aria-hidden`.
- **Graphics:** four small editorial ornaments reuse existing materials and nothing else: `.ornament-rule` (hairline + three squares), `.seal` (square monogram), `.glyph-plate` (salmon Aa slab) and `.crop-marks` (four corner brackets). Use them as punctuation — one ornament per viewport, always `aria-hidden`, never as decorative noise.

The field guide deliberately shows a small core kit: buttons, form controls, feedback (including hatch progress and braille loading), tabs with keycap hints, readouts, an icon & graphics sheet, a data table, a dialog, toasts and a reference dashboard. Add new components sparingly and only if they follow the four rules.

### Signature extensions

The house kit extends beyond the core controls in four ways, all dependency-free and cut in our own tokens (0px radius, one salmon accent, IBM Plex Mono, flat fills, soft shadows):

- **Hatch progress** — a monospace `/` track with completed, pending and unknown states.
- **Braille loading** — a pure-CSS ten-frame stepped spinner.
- **Keycaps and trails** — square `Kbd` keys and the `// A > B` mono section trail.
- **Readouts and states** — joined metric strips, fact grids and left-aligned empty states.

House rules keep out:

- animated gradient travelling-edge buttons (gradients are banned),
- dithered/noise textures and hatch backgrounds made from CSS gradients (the page stays flat, so our hatch is literal monospace type),
- rounded chip/keycap geometry and extra saturated brand colours (one accent, square corners).

Sentence-case table overrides are also rejected; our mono labels and table headers stay uppercase.

### Icons & graphics

The sprite at the top of `index.html` is the single source for the house icon set. Every glyph sits on a 24px grid with 1.75px stroke, square caps and miter joins; circular shapes are banned, so even the magnifier lens is a square. When adding a glyph, match those rules and add a labelled tile to the **G Icons & graphics** panel.

The graphic ornaments are tiny utility classes:

| Class | Recipe | Use |
| --- | --- | --- |
| `.ornament-rule` | Hairline — three 5px squares — hairline | Footer and section punctuation |
| `.seal` | 1px salmon square with italic serif monogram | Brand or empty-state mark |
| `.glyph-plate` | Salmon slab with italic serif `Aa` | Hero and specimen art |
| `.crop-marks` | Four 10px L-brackets on a hairline frame | Framing a specimen or image |

All four are `aria-hidden`, square and flat. They are the only decorative additions permitted; do not turn them into textures, gradients or background patterns.

## 7. Dashboard guidelines

The **06 Dashboard** section of `index.html` is the reference composition for any MFC console. It uses only tokens and kit components — no one-off styles.

### Anatomy

1. **Chrome strip.** `// Workspace > Overview` trail on the left; one status line (square mark + text) and a mono sync readout on the right, closed by a hairline. Keep it chrome, not content.
2. **Title block.** Short italic serif title, a one-line mono lede, then actions aligned to the baseline. At most one primary button on the whole dashboard surface; everything else is ghost or glass.
3. **Metric strip.** 3–4 joined KPI cells. Only the first (lead) cell inverts to salmon. Each cell has an uppercase mono label, an italic serif figure and a faint mono caption that names the unit or comparison. Never abbreviate into cryptic labels.
4. **Workspace row.** A 2:1 grid: the wide column holds the work queue (table, list or workflow); the narrower rail holds system status, keyboard shortcuts and secondary detail. Cards butt to 1px hairlines on solid or field fills inside one solid frame — no nested glass.
5. **State cards.** Show rollout/pending work with hatch progress, loading with the braille spinner plus hatch or skeleton, and a calm empty state with a single action.
6. **Feedback.** Toasts confirm async actions; alerts stay inline for issues. Never show both for the same event.

### Rules for intuitive dashboards

- Read top-left to bottom-right: status → KPIs → work queue → detail. Put the single most important figure in the lead cell.
- Cap the strip at four metrics; move secondary numbers into tables or fact grids.
- Pair every status colour with a square mark and a word. Colour alone never communicates state.
- Keep tables scannable: uppercase mono headers, 11px mono cells, hairline row dividers, salmon-tinted hover, right-aligned icon actions and horizontal scroll with keyboard focus.
- Design all four async states before the happy path: loading (spinner/hatch), pending (warning sliver), empty (mark + line + one action), error (alert/tone).
- Make shortcuts real and quiet: `/` focuses the dashboard filter, `T` toggles the theme, `← → Home End` move tabs, `Esc` closes dialogs or clears the filter. Show them as square keycaps in the rail; never hide essential actions behind tooltip-only trivia.
- Copy leads with the decision: "No open incidents", "2 pending", "Synced 2 min ago". Prefer sentence-like labels over jargon.
- Density: 34px compact controls (`btn--sm`) in toolbars, 42px default actions, 52px hero actions; 16–20px card padding; 12–14px grid gaps; 32px minimum touch targets.
- Modal dialogs are for consequential confirmation only; routine dashboard work happens inline.
- Motion is state-only: no animated gradients, no ambient loops. Everything stops under `prefers-reduced-motion: reduce`.
- Mobile: metrics wrap to 2×2 then 1 column, the workspace row stacks main before rail, tables scroll horizontally and the filter goes full width.

### Don't

- Don't put two salmon fills in one row or use salmon for status — use the functional signals.
- Don't stack glass panes or place glass behind long-form copy.
- Don't round cards, pills, keycaps or progress tracks.
- Don't build charts or hatch patterns from CSS gradients, and don't add decorative noise.
- Don't hide labels behind icon-only controls without an accessible name.
- Don't animate a second loading signal on a surface that already states its status in words.

### Ship checklist

- [ ] One primary action, one lead metric, one clear next step.
- [ ] The page is understandable in five seconds from figures and captions alone.
- [ ] Loading, pending, empty and error states are all present.
- [ ] Every status has square mark + text; contrast clears AA in both Ink and Paper.
- [ ] Keyboard: `/`, `T`, tab arrows, `Home/End`, `Esc` all work and are visible as keycaps where shown.
- [ ] Zero radius, no gradients, no hard-offset shadows, no nested glass.

---

## 8. Accessibility and motion

- Use the supplied `:focus-visible` ring: 2px `--focus`, 3px offset. On salmon surfaces use Ink for the ring (see `.adopt`).
- Keep body text at AA contrast or better; use the semantic table above. `--text-muted` and `--text-faint` both clear 4.5:1 on their intended backgrounds.
- Interactive controls are real `<button>`, `<a>`, `<input>`, `<select>` and `<dialog>` elements. The tab widget implements arrow, Home and End keys; the menu closes on Escape and outside click.
- The dashboard filter is a labelled text field; `/` focuses it outside other inputs, Escape clears or blurs it, and the visible count is announced through `aria-live="polite"`.
- The theme shortcut `T` is ignored while typing in an input, textarea, select or editable specimen.
- Decorative keycap hints, icon-sheet glyphs, graphic ornaments and hatch/spinner glyph layers are `aria-hidden`; the real keyboard behaviour and `role="progressbar"` values carry the accessible name and state. Unknown progress omits `aria-valuenow`.
- Editable specimens keep native text-editing behaviour.
- All scroll-reveal motion is skipped under `prefers-reduced-motion: reduce`; animations collapse to 0.01ms and delays drop to 0ms. The braille spinner freezes on its first frame and hatch crawls stop.
- Simple motion is part of the field guide: sections fade and rise on scroll; swatch grids, glass cards and dashboard cards cascade in 40–70ms steps; the colour-ratio bar draws left to right; section hairlines draw from the left; metric figures count up once when revealed; tab panels fade and rise on switch. Under reduced motion, reveals render at once and counters keep their final values.
- Touch targets are at least 32px for compact controls (34px `btn--sm`) and 42–52px for primary actions.
- Content remains usable without backdrop blur via the solid fallbacks.

---

## 9. Do and don't

| Do | Don't |
| --- | --- |
| Use `#FA8072` for primary action and identity | Introduce a second saturated brand colour |
| Set all headings in Instrument Serif Italic 400 | Bold headings or use serif for paragraphs |
| Set body copy in IBM Plex Mono with max 68ch | Set long paragraphs in a proportional or serif face |
| Use flat fills, blur, hairlines and soft shadows | Use gradient washes, glossy highlights, bevels or hard offset shadows |
| Keep every corner at 0px, including radio and check controls | Use pills, circles, rounded images or round scrollbars |
| Use salmon as a surface or accent border | Use `#FA8072` as body text on Paper (use `--accent-text`) |
| Smoke glass with ink when it floats over bright fills | Stack three or more glass layers |
| Build hatch progress from monospace glyphs and square keycaps from borders | Fake hatch textures with gradients or use pill keycaps |
| Label icon-only buttons for assistive tech | Rely on colour alone to communicate state |

---

## 10. Browser support

- Built for current Chromium, Firefox and Safari; no legacy Internet Explorer support.
- **Frosted glass:** browsers with `backdrop-filter` get the real blur; the `@supports not (...)` rules swap in solid fallbacks automatically.
- **Dialog:** the modal demo uses native `<dialog>` and guards `showModal()` before wiring it up.
- **Reveals and count-ups:** `IntersectionObserver` drives scroll reveals and metric figures. Without it, content renders immediately and figures keep their final values.
- **Clipboard:** copy actions use the async Clipboard API on secure contexts and fall back to a selection-based copy for local files.
- **No third-party runtime requests:** the two typefaces are self-hosted and the page ships zero dependencies.

---

## 11. Repository layout

```text
mfc-design-system/
├── index.html              # Interactive field guide and reference dashboard
├── tokens.json             # Machine-readable token summary
├── README.md               # Guidelines and documentation
├── styles/
│   ├── tokens.css          # Fonts, palette, semantic tokens, spacing, shadows, motion
│   └── main.css            # Field guide layout and component styles
├── scripts/
│   └── app.js              # Theme, navigation, copy, tabs, filter, dialog, toasts, count-ups
└── assets/
    ├── readme-banner.svg   # README hero graphic
    └── fonts/              # Self-hosted WOFF2 files and SIL OFL licence texts
```

---

## 12. Version notes

### 1.2 — current

- Soft, traditional drop shadows replace hard elevation; hover feedback uses a 2% scale.
- Signature extensions: hatch progress, braille loading, square keycaps, section trails, metric strips, fact grids and calm empty states.
- House icon set on a 24px grid plus four editorial graphic ornaments.
- Reference dashboard with chrome strip, metric strip, filterable queue, rollout states and shortcuts rail.
- Subtle field-guide motion: staggered reveals, drawn ratio bar and section rules, tab-panel transitions and one-time metric count-ups.
- Ink and Paper themes, token JSON export and a polished interactive field guide.

### 1.0

- Initial Salmon Standard: palette, type system, glass recipes, square geometry and core controls.

---

## 13. Contributing

- Keep changes inside the four rules: one salmon anchor, italic serif headings, monospace copy, square corners, no gradients and no hard-offset shadows.
- Update tokens and field guide together: `styles/tokens.css`, `styles/main.css`, `tokens.json` and `index.html` should agree.
- Stay dependency-free. New interactions should work from plain CSS and vanilla JavaScript and degrade gracefully without JavaScript or `backdrop-filter`.
- Motion must stay state-only and collapse under `prefers-reduced-motion: reduce`.
- Before opening a pull request, preview `index.html` in both Ink and Paper at desktop and narrow widths, and check keyboard focus, contrast and reduced-motion behaviour.

---

## 14. Fonts, credits and license

- **Instrument Serif** — © 2022 The Instrument Serif Project Authors, SIL Open Font License 1.1 (`assets/fonts/OFL-InstrumentSerif.txt`).
- **IBM Plex Mono** — © 2017 IBM Corp., SIL Open Font License 1.1 (`assets/fonts/OFL-IBMPlexMono.txt`).

Both families are self-hosted from `assets/fonts/`. No third-party network requests are needed at runtime.

**License:** The bundled typefaces are licensed under SIL Open Font License 1.1 — see the corresponding files in `assets/fonts/` for the full texts. No license has been declared for the repository's own code and documentation.
