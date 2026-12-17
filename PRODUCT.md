# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Frontend developers and product designers building chat and agent interfaces, treated as equal audiences. They need to show people what an AI is doing during a wait of a few seconds that has stages, and it has to be accessible by default without extra work from them. Designers pick the loader, size, color and words; developers wire it to a streaming response. Every docs page has to make sense to both.

## Product Purpose

Mulling is a set of small, calm "working on it" animations for AI interfaces. The app tells it what the AI is doing (thinking, searching, writing, done or error) and it cross-fades to match, while screen readers hear each change once. Success means people waiting on an AI can see what stage it's at instead of one generic spinner, and nobody is left out: screen-reader users, people who have reduced motion turned on, and people using forced-colors modes.

## Positioning

State-awareness and accessibility carry equal weight in the core claim. Mulling shows *what* the AI is doing, not just that it's busy, and that state is built to be accessible: one shared announcer per page so loaders never talk over each other, a calm version of every loader for reduced motion, forced-colors support, and WCAG 2.1 AA for everything it draws and announces. It's small (the current size lives in `site/src/data/sizes.json`), has no dependencies, and runs on any stack. Those last points support the claim; they aren't the claim.

## Operating Context

- Used inside chat and agent UIs during AI responses that take a few seconds and move through stages. It's not meant for waits under about a second, known-percentage progress, or page-layout loading (use a progress bar or a skeleton for those).
- Comes as React (`mulling/react`), Vue (`mulling/vue`), the `<mulling-status>` web component, or a single CDN script tag with no build step.
- The docs site (Astro Starlight, served under `/mulling/`) holds guides, a Loaders and playground page, framework pages, an options reference, and a generated API reference.
- Renamed from `thinking-loaders` at 1.0.0 (2026-11-17). The old names keep working until 2.0.

## Capabilities and Constraints

- Twelve loaders (from 1.1): breath, orbit and ember for thinking; murmur, skim and sweep for searching; tide, scribble and coil for writing; blink, pond and hum for other moods. Each has a calm reduced-motion version. Custom loaders are supported.
- States: thinking, searching, writing (working states); done, error (end states). `error` is announced assertively; everything else is polite.
- The 1.0 API is stable. Loader names and their look are part of the stable surface and are fixed. Adding loaders is a minor version.
- The docs site stays on Starlight. Design work customizes Starlight; it doesn't replace it.
- The docs site and the loaders must pass WCAG 2.1 AA (axe) in both light and dark themes. `npm run test:site` enforces this on every page.
- Strict-CSP support (nonce) and per-entry-point bundle-size budgets are enforced by tests.

## Brand Commitments

- Name: "Mulling" in prose; `mulling` only for the package in code.
- VOICE.md is binding for all docs, README and console copy: calm, direct, precise, and clear to both designers and developers. American English, curly quotes in prose, sentence-case headings, numerals with units, no "simply" or "just", and the glossary explanations the first time a term appears on a page.
- Bundle sizes are never typed by hand. They come from `site/src/data/sizes.json`.
- Tagline in use: "Show what the AI is working on, not just that it's busy."

## Evidence on Hand

- The live docs and playground at kelseythejackson.github.io/mulling.
- Screenshot fixtures from the browser tests, and the release screenshots commit.
- The changelog and MIGRATING.md.
- Absent: the README's gallery GIF is still a placeholder. There are no testimonials, adopters, download figures or case studies, so future work must not invent any.

## Product Principles

1. Show the stage, not just the wait. Every state should tell people something true about what the AI is doing.
2. Accessible by default, not by configuration. The safe behavior is the default, and opting out takes a deliberate choice.
3. Calm over clever. Motion and copy should stay steady and unhurried, never alarming or attention-grabbing.
4. Equal footing for designers and developers. Docs, options and names should make sense to both.
5. Precision the reader can check. Real numbers, names and versions, backed by tests.

## Accessibility & Inclusion

WCAG 2.1 AA for everything Mulling draws and announces, and for the docs site in light and dark. The calm version keeps at least 3:1 contrast (WCAG 1.4.11). Loaders follow the system's reduced-motion setting by default, switch to the system text color in forced-colors modes, and support pausing for waits longer than 5 seconds (WCAG 2.2.2). The docs site has a "Pause motion" control in its header.
