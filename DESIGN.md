---
name: Mulling
description: Calm, accessible loaders for AI interfaces, documented as a quiet instrument.
colors:
  # Dark theme (Starlight's default block in site/src/styles/theme.css)
  signal-periwinkle: "#8ea2ff"
  signal-periwinkle-high: "#c2ccff"
  signal-periwinkle-low: "#1a2145"
  instrument-black: "#0a0a0a"
  graphite-surface: "#111111"
  code-well: "#161616"
  hairline: "#262626"
  control-edge: "#6b6b6b"
  muted-text: "#a1a1a1"
  body-text: "#d4d4d4"
  heading-white: "#ffffff"
  done-green: "#3fb950"
  error-red: "#f85149"
  # Light theme (:root[data-theme="light"])
  signal-periwinkle-light: "#3b5bdb"
  signal-periwinkle-high-light: "#2f4ab8"
  signal-periwinkle-low-light: "#e8ecfb"
  paper-white: "#ffffff"
  paper-surface: "#fafafa"
  code-well-light: "#f7f7f7"
  hairline-light: "#eaeaea"
  control-edge-light: "#8a8a8a"
  muted-text-light: "#666666"
  body-text-light: "#262626"
  heading-ink: "#0a0a0a"
  done-green-light: "#1a7f37"
  error-red-light: "#cf222e"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 3.6rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    fontFeature: "\"ss01\""
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
  code:
    fontFamily: "\"Geist Mono\", ui-monospace, monospace"
    fontSize: "0.84rem"
    fontWeight: 400
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  full: "999px"
spacing:
  "2": "2px"
  "4": "4px"
  "6": "6px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "64": "64px"
  "72": "72px"
components:
  button-primary:
    backgroundColor: "{colors.heading-white}"
    textColor: "{colors.instrument-black}"
    rounded: "{rounded.md}"
    height: "2.5rem"
    padding: "0 16px"
  button-primary-small:
    backgroundColor: "{colors.heading-white}"
    textColor: "{colors.instrument-black}"
    rounded: "{rounded.sm}"
    height: "1.5rem"
    padding: "0 12px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.heading-white}"
    rounded: "{rounded.sm}"
    height: "1.5rem"
    padding: "0 12px"
  button-header:
    backgroundColor: "transparent"
    textColor: "{colors.muted-text}"
    rounded: "{rounded.md}"
    height: "2rem"
    padding: "0 12px"
  segmented-option:
    backgroundColor: "transparent"
    textColor: "{colors.muted-text}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
  segmented-option-selected:
    backgroundColor: "{colors.heading-white}"
    textColor: "{colors.instrument-black}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
  select:
    backgroundColor: "{colors.instrument-black}"
    textColor: "{colors.heading-white}"
    rounded: "{rounded.sm}"
    padding: "4px 24px 4px 6px"
  toggle:
    backgroundColor: "transparent"
    textColor: "{colors.muted-text}"
    rounded: "{rounded.md}"
    height: "2rem"
    padding: "0 12px"
  toggle-pressed:
    backgroundColor: "transparent"
    textColor: "{colors.heading-white}"
    rounded: "{rounded.md}"
    height: "2rem"
    padding: "0 12px 0 8px"
  install-block:
    backgroundColor: "{colors.code-well}"
    textColor: "{colors.heading-white}"
    rounded: "{rounded.lg}"
  card:
    backgroundColor: "{colors.instrument-black}"
    rounded: "{rounded.lg}"
  demo-stage:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.signal-periwinkle}"
  code-inline:
    backgroundColor: "{colors.code-well}"
    rounded: "{rounded.sm}"
    padding: "0.05em 0.35em"
---

# Design System: Mulling

## Overview

**Creative North Star: "The Quiet Instrument"**

The docs site works like a well-made measuring instrument: a black or white case, fine hairline graduations, and one colored needle. The page is monochrome so the loaders, which are the only things that move, can be read at a glance. Signal Periwinkle is the needle. It marks the loader, the current page, the focused control and the link, and nothing else gets a hue.

Density sits between docs and spec sheet. Type is Geist throughout, set tight at display sizes and roomy in body text (line height 1.7). Structure comes from 1px hairlines and a 4px spacing scale, not from boxes, fills or shadows. Every text color and every control border has a recorded contrast ratio in `theme.css`, and the site must pass axe at WCAG 2.1 AA in light and dark. That rule is part of the look, not a check run afterward.

Controls are precise and restrained. A primary action is the text color inverted, a secondary one is a 3:1 outline, and the chosen option in a segmented group is filled. Nothing decorates. The site rejects the AI-product look of purple gradients, glows and sparkles, and it never adds a second accent color.

**Key Characteristics:**
- Monochrome neutrals with one accent, Signal Periwinkle, in a tuned dark and light value.
- Flat, hairline-structured surfaces; depth comes from tone, not shadow.
- Geist and Geist Mono, with tight negative tracking on headings.
- A strict 4px spacing scale and three control heights (24px, 32px, 40px).
- Every color pairing has a measured contrast ratio; control borders are at least 3:1.
- Motion is brief (0.15–0.2s ease) and collapses to nothing under reduced motion.

## Colors

A neutral grayscale case with one cool periwinkle signal, plus green and red reserved for the done and error marks.

Each token has a dark value (the default) and a light value (the `-light` suffix, or the paired name, such as `paper-white` for `instrument-black`). Components are specified in dark tokens. In light mode each one maps to its light counterpart through Starlight's variables.

### Primary
- **Signal Periwinkle** (`signal-periwinkle` / `signal-periwinkle-light`): the loader color on every demo, the 2px focus ring, the current-page marker in the sidebar (a 1px outline), the selected tab underline, and range and checkbox accents.
- **Signal Periwinkle High** (`signal-periwinkle-high` / `signal-periwinkle-high-light`): link text and hover-revealed actions ("Try it", "Copy" on gallery tiles). Light mode uses it for links at 7.0:1.
- **Signal Periwinkle Low** (`signal-periwinkle-low` / `signal-periwinkle-low-light`): Starlight's low-accent fills, such as asides and badges. Use it sparingly.

### Tertiary (state only)
- **Done Green** (`done-green` / `done-green-light`): only the done check mark, exposed to the library as `--mulling-done`. At least 4.5:1 on page and surface.
- **Error Red** (`error-red` / `error-red-light`): only the error mark, exposed as `--mulling-error`. At least 4.5:1 on page and surface.

### Neutral
- **Instrument Black / Paper White** (`instrument-black` / `paper-white`): the page, nav, sidebar and card backgrounds.
- **Graphite Surface / Paper Surface** (`graphite-surface` / `paper-surface`): demo stages, the active sidebar item in dark mode, and hover fills on tiles.
- **Code Well** (`code-well` / `code-well-light`): code blocks and inline code; the active sidebar item in light mode, where the surface is too close to white.
- **Hairline** (`hairline` / `hairline-light`): decorative 1px borders on cards, dividers, the header, the right sidebar and table rules.
- **Control Edge** (`control-edge` / `control-edge-light`): borders that identify a control (buttons, selects, color inputs, segmented groups, toggles, the paused notice), at 3.7:1 and 3.4:1.
- **Muted Text** (`muted-text` / `muted-text-light`): secondary copy, labels, sidebar group labels and captions, at 7.0:1 and 5.7:1.
- **Body Text** (`body-text` / `body-text-light`): running prose, at 13.6:1 and 15.1:1.
- **Heading White / Heading Ink** (`heading-white` / `heading-ink`): headings, emphasized values, and the fill of inverted primary controls.

### Named Rules
**The One Needle Rule.** Signal Periwinkle is the only hue that decorates. Green and red appear only as the done and error marks. No other accent, gradient or tint may be added.

**The Measured Pair Rule.** No text color or control border ships without a contrast ratio recorded beside it in `theme.css`: at least 4.5:1 for text and 3:1 for control edges, on every surface it sits on, in both themes.

**The Two-Border Rule.** A border that identifies something you can operate uses Control Edge. A border that only groups content uses Hairline. Never swap them.

## Typography

**Display Font:** Geist (with system-ui, sans-serif)
**Body Font:** Geist (with system-ui, sans-serif)
**Label/Mono Font:** Geist Mono (with ui-monospace, monospace)

**Character:** One grotesque family at every size, self-hosted as variable fonts. It's tightened at the top, open in the body, and the stylistic set ss01 is on everywhere. Mono covers code, technical tags (`css`, `canvas`) and live values.

### Hierarchy
- **Display** (600, clamp(2.4rem, 5vw, 3.6rem), line height 1.04, −0.04em): the landing hero headline only.
- **Headline** (600, 2.5rem, −0.035em): the page title (`h1#_top`).
- **Title** (600, 1.5rem for h2 and 1.25rem for h3, −0.025em): section headings in docs content.
- **Body** (400, 1rem, line height 1.7): prose in a 46rem content column. The landing lede is 1.125rem in Muted Text with a 31rem maximum width.
- **Label** (500, 0.8125rem): controls, sidebar group labels, "On this page", status lines. Captions and tags drop to 0.75rem.
- **Code** (Geist Mono, 0.84rem in blocks, 0.86em inline): code blocks, inline code, install commands, live readouts.

### Named Rules
**The Tight Top Rule.** Headings always carry negative tracking (−0.025em or tighter, −0.04em at display). Body and labels stay at 0.

**The Sentence Case Rule.** Headings and labels are sentence case, never all caps or letter-spaced, as VOICE.md requires.

## Layout

The docs use Starlight's three-column layout (sidebar, content at 46rem, "On this page"), separated by hairlines. Prose (paragraphs and lists) stops at 35rem, about 75 characters a line, while code, demos and tables use the full 46rem. The measure is set in rem, not ch: Geist's wide zero makes ch unreliable. The landing page hides the sidebar on wide screens and widens content to 67.5rem. Its hero is a two-column grid (1.05fr and 1fr, with a 64px gap) that stacks below 56rem.

All gaps, padding and margins come from the 4px scale (`--site-space-*`). Card interiors are 16px; section breaks are 64px. Controls come in three heights (24px, 32px and 40px) with 12px inline padding, or 16px for the largest.

Breakpoints are 30rem (480px, phones), 50rem (800px, wide layout) and 56rem (896px, two-column hero and features). Grids step from four columns to two to one: the features list and the loader gallery drop to two columns at 56rem and 50rem respectively. The playground's control rail (17rem) moves under the stage below 50rem. Long code lines wrap on phones instead of being cut off.

## Elevation & Depth

Flat by default. Structure comes from 1px hairlines and from the step between the page (Instrument Black or Paper White) and the surface (Graphite or Paper Surface). Code blocks have no frame shadow. Only elements that float above the page get a shadow.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 6px 24px rgb(0 0 0 / 0.18)`): the fixed "paused" notice, the one element that sits over the content.

### Named Rules
**The Flat-By-Default Rule.** Nothing in the page flow casts a shadow. Separate things with a hairline or a surface step instead. A shadow means "this floats", so use it only for fixed or overlaid elements.

**The Faint Halo Exception.** The landing hero stage may carry an 8% Signal Periwinkle radial wash behind its loader, so the needle reads as lit. It's the only gradient on the site and must stay at or below that strength.

## Shapes

Gently rounded and consistent: 6px for small controls and inline code, 8px for buttons, toggles and segmented groups, and 12px for cards, demo frames and code blocks. The fully round step (999px) is kept in the scale but no longer used on the landing page. Borders are always 1px solid, except the dashed Hairline on "result" boxes ("You should see this"). Gallery tiles share one outer 12px frame divided by internal hairlines, not separate cards. Focus is a 2px Signal Periwinkle outline offset 2px (1px in tight groups, inset on tiles and tabs).

The loaders keep their own fixed geometry. Their 1.0 shapes are part of the stable API and aren't governed by this file.

## Components

Precise and restrained: controls state what they are with contrast and fill, never ornament.

### Buttons
- **Shape:** 8px radius at 40px tall; 6px at 24px tall.
- **Primary:** an inverted fill (Heading White on Instrument Black, or Heading Ink on Paper White) with 500-weight label text, 0.875rem at large size.
- **Hover / Focus:** hover drops opacity to 0.88; focus shows the 2px Signal Periwinkle ring offset 2px. Disabled is 50% opacity with a default cursor (`aria-disabled`).
- **Ghost:** transparent with a 1px Control Edge border and text-color label. On hover the border lightens to Muted Text.
- **Header control** ("Pause motion"): 32px ghost in Muted Text with an icon. The text turns Heading White on hover.

### Toggles
- **Style:** 32px tall (40px on phones), 8px radius, 1px Control Edge outline, Muted Text label, led by a 6px dot.
- **Pressed:** the dot fills and the label turns Heading White, using `aria-pressed`. Toggles never take a solid fill: on the stage nothing may be brighter than the loader. Used for Autoplay and Calm version. When the system asks for reduced motion, the toggles give way to a visible note under the loader saying the calm version is showing and why: the site never overrides that setting, and never hides the reason in a tooltip.

### Segmented control
- **Style:** a group with an 8px radius and 2px padding inside a 1px Control Edge border, holding 6px-radius options in Muted Text.
- **Selected:** filled with the text color (inverted), well over 3:1 in both themes, so the choice never relies on weight alone. Used for the hero's state switcher and playground options.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** Instrument Black or Paper White; demo stages inside use Graphite Surface.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px Hairline. Linked feature cards strengthen it to Control Edge on hover (0.15s ease).
- **Internal Padding:** 16px. Footer bars inside cards get a top hairline and 12px × 16px padding.

### Inputs / Fields
- **Select:** an Instrument Black field with a 1px Control Edge border and 6px radius, plus a custom 12px chevron in the text color, 6px from the edge. Forced-colors mode falls back to the native arrow.
- **Range / checkbox:** native controls tinted with Signal Periwinkle through `accent-color`.
- **Color input:** 36px × 26px, with a 1px Control Edge border and 6px radius.
- **Focus:** the global 2px Signal Periwinkle ring. **Help text:** 0.75rem Muted Text; warnings use Starlight's orange-high.

### Install line
- **Style:** one 40px row in Code Well with a hairline border and 8px radius: the command in Geist Mono at 0.8125rem, and a ghost Copy button at the end.
- **Rule:** what's shown is exactly what Copy puts on the clipboard. The hero offers one way in (`npm install mulling`), followed by one line for each audience: "Designing? Open the playground · Building? See the code". The no-build script tag lives with the wiring code under "For developers", in HTML / React / Vue tabs; each tab shows the shortest true sample first (a state with its own words, about 10 lines), with the full runnable version behind a "Show the whole page" disclosure. Every snippet there must work when pasted into a blank page; the full one plays its states with its own words for each state (`label-*` attributes, or `labels` in React and Vue) shown on screen and spoken by the loader. The on-screen copy is `aria-hidden`, so screen readers hear each change once.

### Navigation
- **Header:** the 18px logo mark (a solid Signal Periwinkle dot) and a 600-weight title, with a hairline below.
- **Sidebar:** group labels in 0.8125rem 500 Muted Text. The current page gets a surface fill, Heading White 500 text and a full 1px Signal Periwinkle outline. Never a bar down one side.
- **On this page:** the current item is Heading White at weight 500. No bar down one side.
- **Tabs:** 0.8125rem Muted Text; the selected tab turns Heading White with a 2px Signal Periwinkle underline.
- **Mobile:** Starlight's menu; "Pause motion" moves into it.

### Demo stage (signature)
The frame every live loader sits in. It's a 12px card with a Graphite Surface stage tinted Signal Periwinkle (the loader inherits it through `currentColor`), and a head row with a small mono tag (size, state, and "calm" when the reduced-motion version shows) and any toggles. The hero loader is 128px. Below it sits a hairline-topped footer bar holding the state choice and two output rows at the same size and weight: **On screen** (a 16px loader and the status) and **Screen reader** (the words in quotes, then "waits its turn" or "interrupts, because it's an error"). Seen and heard carry equal weight, as the positioning does. A muted hint, "Try Error to see how it interrupts", points to the state where the heard line changes most; it hides, keeping its space, once Error has been seen. Autoplay never plays Error on its own. While the site is paused, Autoplay shows off and is disabled, and the hint line says why ("Motion is paused. “Resume motion” in the header starts it again."). Only one muted line shows under the loader at a time. The stage keeps one height in every state: the heard row reserves two lines, and the tag wraps inside its own space. It's the site's single visual signature: a neutral case with one lit needle. On phones it sits directly after the headline and lede, so the first screen shows the product working.

### Gallery
One hairline-divided frame with a row per AI state (Thinking, Searching, Writing, then Voice and personality). Each row has a 9rem label cell holding the state and the words an app would show at that moment ("Searching 3 sources"), and up to three fixed-width tiles with 88px art centered over centered text. The state's default comes first, marked by an outlined "Default for searching" tag rather than color alone ("Default" on phones, where the row heading names the state). Hover underlines the name as well as filling the tile. The section heading names what the rows show: "A loader for every state". On phones the label becomes a heading row and tiles go two across, with Copy on its own line. Each tile has one action, opening the loader in the playground: "Try it →" shows at rest in Muted Text and turns Signal Periwinkle High on hover or focus, and hover fills the tile with Graphite Surface. Tiles carry no copy buttons; the playground writes the code. On phones each state's three loaders stay in one row of three. The whole tile carries the focus ring through `:has()`.

### Closing row
The page ends on one row: `npm install mulling` with Copy, then MIT license, "Meets WCAG 2.1 AA, tested in light and dark", Quick start and Source on GitHub. It never repeats the hero's buttons. On phones the facts stack, with no separator dots.

### Phone menu
Pause motion, the theme switch and GitHub come first in the phone menu, above the docs links (an override of Starlight's Sidebar), so the way to stop the home page's motion is never below twenty links.

### Phone menu button
Starlight's menu button is restyled as a flat 40px control: Instrument Black or Paper White fill, 1px Control Edge border, 8px radius, no shadow.

## Do's and Don'ts

### Do:
- **Do** use Signal Periwinkle for loaders, focus, links and the current-page marker, and nothing else.
- **Do** record the contrast ratio next to any new color in `theme.css`, and keep text at 4.5:1 or above and control borders at 3:1 or above in both themes.
- **Do** take every gap and padding from the 4px `--site-space-*` scale, and every control height from 24px, 32px or 40px.
- **Do** separate content with 1px hairlines and surface steps, and keep the page flat.
- **Do** show a chosen option by inverting its fill, not only by changing its weight or color.
- **Do** keep transitions at 0.15–0.2s ease, and let the reduced-motion rule flatten them.
- **Do** give every interactive element the 2px Signal Periwinkle focus ring.
- **Do** keep a demo's footprint fixed across its states: reserve space for the longest message instead of letting the page move.
- **Do** keep every state legible in forced-colors mode: a chosen segment or pressed toggle uses the system Highlight color there, and filled buttons carry a transparent border so the system can draw their outline.
- **Do** theme the surfaces the browser draws: text selection in Signal Periwinkle Low, the caret in Signal Periwinkle, scrollbars in the gray ramp.
- **Do** make a control's accessible name start with its visible text ("Copy HTML for Orbit"), so voice-control users can say what they see.

### Don't:
- **Don't** use AI-product decoration: purple gradients, neon glows, sparkles or shimmer. The hero's faint 8% wash is the only gradient allowed.
- **Don't** add a second accent color. Green and red exist only for the done and error marks.
- **Don't** use Hairline for a control border, or Control Edge for a decorative divider.
- **Don't** put shadows on cards, code blocks or anything in the page flow.
- **Don't** set headings or labels in all caps or with positive letter-spacing.
- **Don't** put an eyebrow or kicker label above a heading. Facts like the version and size go in a muted line after the call to action.
- **Don't** lay out a section as a row of same-size feature cards. Show the thing working, or split by audience.
- **Don't** restyle the built-in loaders' shapes. They're fixed by the stable API; new ones are added, never swapped in.
