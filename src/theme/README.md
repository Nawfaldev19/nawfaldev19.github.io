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
2. **A screen size changes the theme first.** If a title is too big on phones, change its token under `@screen Phone`. Add a rule to a component only when its layout changes.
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

`npm run lint` runs `scripts/theme-check.mjs`. It fails on:

- a colour, font, size, space, corner, shadow, easing or layer that isn't from the theme
- a token that doesn't exist, or that nothing uses
- a screen size the theme doesn't have
- text with too little contrast (WCAG AA)
