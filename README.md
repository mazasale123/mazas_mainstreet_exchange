# Main Street Exchange — Website

A redesigned marketing site for **Main Street Exchange & Douglas Parking Center**
(Dunedin, FL) by Mazas Development. Same content & brand as the original
[mazasdevelopment.com/mse](https://mazasdevelopment.com/mse), rebuilt in React +
Vite with motion-driven animations and a cleaner, modern visual system.

## Run it

> Node is installed via nvm. If `node` isn't on your PATH, run
> `source ~/.nvm/nvm.sh` first (or `nvm use`).

```bash
npm install      # one time
npm run dev      # local dev server  -> http://localhost:5173
npm run build    # production build  -> dist/
npm run preview  # preview the build
npm run lint     # eslint
```

## Where everything lives

```
src/
├── App.jsx                  # page composition — the order of sections
├── main.jsx                 # React entry point + global style imports
│
├── data/
│   └── site.js              # ALL TEXT CONTENT — edit copy here
│
├── styles/
│   ├── tokens.css           # brand colors, fonts, spacing (CSS variables)
│   └── global.css           # resets, base typography, page atmosphere/grain
│
├── hooks/
│   └── useActiveSection.js  # highlights the current nav link on scroll
│
└── components/
    ├── layout/              # Navbar (sticky, scroll progress) + Footer
    ├── sections/            # one .jsx + .css per page section
    │   ├── Hero            — "Meet / Stay / Explore" + animated headline
    │   ├── Amenities       — 8 icon cards
    │   ├── Overview        — vision + animated stat counters
    │   ├── Philosophy      — "Championing Dunedin" + benefits (dark)
    │   ├── Phase1          — Douglas Parking + animated allocation bar
    │   ├── Phase2          — Main Street Exchange interactive explorer
    │   ├── Timelines       — animated milestone tracks
    │   ├── Faq             — accordion
    │   └── Contact         — signup form + survey link
    ├── survey/              # popup survey: SurveyModal (wizard) + QuestionField
    ├── ui/                  # reusable bits: Button, Reveal, Counter, SectionHeading
    └── icons/
        └── AmenityIcons.jsx # custom line SVG icon set

context/
└── SurveyContext.jsx        # openSurvey() / closeSurvey() from anywhere
```

## The survey popup

The "Take the Survey" button (navbar) and "Take the community survey" link
(contact section) open an animated multi-step popup that recreates the original
SurveyMonkey survey — all 24 questions, on your own site.

- Questions & step grouping live in `src/data/survey.js` (edit copy here).
- The modal/wizard is `src/components/survey/SurveyModal.jsx`; field rendering
  (text, single/multi choice chips, 1–5 rating rows) is `QuestionField.jsx`.
- It's **front-end only** — collected answers are in the modal's `answers`
  state. Wire the `next()` submit handler in `SurveyModal.jsx` to your form
  service / backend (or post to SurveyMonkey's API) to actually record responses.

## Common edits

| I want to change…              | Edit…                                |
| ------------------------------ | ------------------------------------ |
| Any text, stats, FAQ, timeline | `src/data/site.js`                   |
| Brand colors / fonts           | `src/styles/tokens.css`              |
| Section order                  | `src/App.jsx`                        |
| A specific section's look      | `src/components/sections/<Name>.css` |
| Nav links / survey URL         | `src/data/site.js` (`nav`, `brand`)  |

## Brand system (preserved from original)

- **Orange** `#F47C2A` — primary accent · **Teal** `#35AAA4` — secondary
- **Cream** `#FFFBF4` — page · **Ink** `#14110D` — text/headings
- **Fonts:** Oxanium (display), Nunito Sans (body), Roboto Slab (editorial)

## Notes

- Animations use the [`motion`](https://motion.dev) library; reduced-motion is
  respected via `prefers-reduced-motion`.
- The contact form is front-end only — wire `handleSubmit` in
  `src/components/sections/Contact.jsx` to your form service / backend.
- Social links in the footer are placeholders (`#`) — set real URLs in
  `src/data/site.js`.
