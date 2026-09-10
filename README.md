<div align="center">

# Portfolio — Abdullah Al-Tameemi

**A bilingual (EN / FI) personal portfolio, built from scratch with React 19 and Vite — no UI framework, no component library.**

<a href="https://abdullah-portfolio-rose.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-000000?style=for-the-badge&logo=vercel&logoColor=white"/></a>
<a href="https://www.linkedin.com/in/abdullah-al-tameemi-b75605325/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/></a>
<a href="mailto:abdullahaltameemi28@gmail.com"><img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white"/></a>

<br/>

<img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black"/>
<img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white"/>
<img src="https://img.shields.io/badge/React%20Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white"/>
<img src="https://img.shields.io/badge/CSS-Custom%20Properties-1572B6?style=flat-square&logo=css3&logoColor=white"/>
<img src="https://img.shields.io/badge/ESLint-9-4B32C3?style=flat-square&logo=eslint&logoColor=white"/>
<img src="https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white"/>

<br/><br/>

<!-- ضع لقطة شاشة للموقع هنا / Add a screenshot of the site here -->
<img src="public/assets/image/preview.png" alt="Portfolio preview" width="90%"/>

</div>

---

## Why this project

I wanted a portfolio that I actually own — no template, no drag-and-drop builder, no CSS framework doing the layout for me. Every component, every breakpoint and every colour token in this repo is written by hand.

Two constraints shaped the architecture:

- **It had to be bilingual.** I'm job-hunting in Finland, so the site speaks English and Finnish, with a single toggle and no duplicated pages.
- **Content had to be editable without touching components.** Adding a project or fixing a typo should be a JSON edit, not a code change.

## Features

| | |
|:--|:--|
| 🌍 **Bilingual (EN / FI)** | One codebase, two languages. Missing Finnish keys fall back to English instead of leaking raw keys to the UI. |
| 🌓 **Light & dark theme** | Same custom-property names redefined under `body.dark` — no duplicated stylesheets. |
| 🧩 **Content-driven** | All copy, projects, skills and contact rows live in JSON. Components stay generic. |
| 📱 **Responsive without media-query sprawl** | `clamp()` for sizing and `auto-fit` + `minmax()` for grids handle most of the layout on their own. |
| 🎨 **Zero UI dependencies** | No Bootstrap, no Tailwind, no MUI. Just CSS custom properties and hand-written layout. |
| 🔒 **Private-project support** | Projects marked `"private": true` render a note instead of dead repo buttons. |

## Tech Stack

<p>
  <img src="https://skillicons.dev/icons?i=react,vite,js,html,css,vercel,git&perline=7"/>
</p>

React 19 · Vite 8 · React Router 7 · React Icons · ESLint 9 · Vanilla CSS

---

## Getting Started

```bash
git clone https://github.com/Abdullah22-22/portfolio.git
cd portfolio
npm install
npm run dev
```

| Script | What it does |
|:--|:--|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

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

Every JSON file has an `en` and a `fi` object with the same shape. The translation files export `{ en: {...}, fi: {...} }` and both halves need the same keys — a missing Finnish key falls back to English rather than showing the raw key.

### Adding a project

Append the same object to `en` and `fi` in `src/data/projects.json`. Put the screenshot in `public/assets/image/` and set `"image": "/assets/image/name.png"`. Leave `image` as `null` and the card shows the initials on a black square instead. Set `"private": true` and the buttons are replaced by a note.

---

## Layout and breakpoints

| Width | Behaviour |
|:--|:--|
| **Above 900px** | The yellow sidebar is fixed on the left, the black icon rail sits on the right. |
| **Below 900px** | The sidebar slides in as a drawer behind the yellow menu button — closes on Escape, on a link tap, or on a tap outside. |
| **Below 767px** | The icon rail lies down and becomes a floating dock at the bottom of the screen. |

Sizes use `clamp()` and grids use `auto-fit` + `minmax()`, so most of the layout adapts without a media query. All breakpoints live in `src/styles/responsive.css`.

## Theming

Colours are custom properties in `src/styles/variables.css`. The dark theme is the same names redefined under `body.dark`, so switching themes never touches component code.

---

<div align="center">

**Built by [Abdullah Al-Tameemi](https://github.com/Abdullah22-22)** · Software Engineering student @ Metropolia UAS, Helsinki

<a href="https://abdullah-portfolio-rose.vercel.app"><img src="https://img.shields.io/badge/Visit%20the%20site-000000?style=for-the-badge&logo=vercel&logoColor=white"/></a>

</div>