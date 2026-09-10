# Portfolio — Abdullah Al-Tameemi

React 19 + Vite. Bilingual (EN / FI), light and dark theme, no UI framework.

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Where the content lives

Nothing is hardcoded inside components. To change the site, edit these:

| What | File |
|:--|:--|
| Interface text and prose | `src/i18n/translations*.js` |
| Projects | `src/data/projects.json` |
| Education / experience | `src/data/resume.json` |
| Contact rows | `src/data/contact.json` |
| Tech stack chips | `src/data/skills.json` |
| "What I'm good at" rows | `src/data/strengths.json` |
| Email, GitHub, LinkedIn | `src/data/profile.js` |

Every JSON file has an `en` and a `fi` object with the same shape. The
translation files export `{ en: {...}, fi: {...} }` and both halves need the
same keys — a missing Finnish key falls back to English rather than showing the
raw key.

### Adding a project

Append the same object to `en` and `fi` in `src/data/projects.json`. Put the
screenshot in `public/assets/image/` and set `"image": "/assets/image/name.png"`.
Leave `image` as `null` and the card shows the `initials` on a black square
instead. Set `"private": true` and the buttons are replaced by a note.

## Layout and breakpoints

- Above **900px** — the yellow sidebar is fixed on the left, the black icon rail
  sits on the right.
- Below **900px** — the sidebar slides in as a drawer behind the yellow menu
  button, closes on Escape, on a link tap or on a tap outside.
- Below **767px** — the icon rail lies down and becomes a floating dock at the
  bottom of the screen.

Sizes use `clamp()` and grids use `auto-fit` + `minmax()`, so most of the layout
adapts without a media query. All breakpoints are in `src/styles/responsive.css`.

Colours are custom properties in `src/styles/variables.css`; the dark theme is
the same names redefined under `body.dark`.
