# Theme

The whole look of the site. See it live at `/theme/` (run the site and open that address; it isn't linked anywhere).

| File | What it holds |
| --- | --- |
| `tokens.css` | Every value: colours, type, space, corners, shadows, motion, layers, and what changes per screen size |
| `fonts.css` | The three self-hosted fonts |
| `components/*.css` | One file per part of the site. Phone and tablet rules sit beside the part they change |
| `parse.ts` | Reads `tokens.css` for the `/theme/` page, the CV file and the check |
| `theme-page.css` | Frames around the samples on `/theme/`. Not loaded anywhere else |

`src/styles/site.css` lists the files in order. `src/pages/Theme.tsx` is the page.

## Rules

1. **Components use roles, never raw colours.** `var(--color-accent)`, not `var(--ember-700)` and not `#c2410c`.
2. **A screen size changes the theme first.** If a title is too big on phones, change its token under `@screen Phone`. Add a rule to a component only when its layout changes, at a size listed under `@edge` in `tokens.css`.
3. **New tokens need a role and a note.** The note is the text people read on `/theme/`.
4. **New components go on `/theme/`,** using the real component.
5. **True one-offs say why:** `margin-left: -380px; /* one-off: half the glow's width, to centre it */`

## Common changes

| To do this | Change this |
| --- | --- |
| Try another accent colour | `--ember-700` and `--ember-800` for text, `--ember-400` for dark surfaces, the lighter embers and `--wave-*` for the glow |
| Make everything rounder or squarer | The `--radius-*` group |
| Loosen or tighten the page | `--space-section` on home, `--space-chapter` on the CV and case studies |
| Change the fonts | `fonts.css`, then `--font-sans`, `--font-serif` or `--font-mono` |
| Slow down or speed up | The `--time-*` group |

After changing colours or fonts, run `node scripts/cv.mjs` to print the CV file again.

## The check

`npm run lint` runs `scripts/theme-check.mjs`. It reads every stylesheet, and the styles written in components and scripts. It fails on:

- a colour, font, text size, weight, line height, letter spacing, space, corner, shadow, time, easing or layer that isn't from the theme
- a raw colour token (`--ember-700`) used outside `tokens.css`
- a token that doesn't exist, that nothing uses, or that has no note
- a screen size with no `@edge` note
- text under 12px
- too little contrast (WCAG AA) in any of the colour pairs listed in `parse.ts`; add a pair when you put text on a new surface
- a colour role that isn't for text used as a text colour

The rules live in `scripts/theme-rules.mjs`, and `scripts/theme-check.test.mjs` proves each one with a real mistake. Add a case there when you add a rule.

Widths, heights, positions and percentages are free: they are drawing, not theme.
