# Autopilot

Animated French-language website for bilingual websites and WhatsApp automation services. Built with static HTML, CSS, Anime.js and Three.js; no build step required.

- [Live website](https://benji936.github.io/autopilot/)
- Current design: `mockups/autopilot-flow.html`
- Earlier variations and design notes: `mockups/`

## Local preview

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173/.

## Check pricing animation

```sh
node mockups/tests/pricing-motion.test.cjs
```

## Deployment

GitHub Pages publishes the root of `main`. Push changes to `main` to update the site. The root entry redirects to the current Flow design, keeping its relative asset paths and section links intact. `.nojekyll` disables Jekyll processing.

## Current scope

This is a presentation prototype. Contact details, Hebrew/English translations, and live WhatsApp or booking integrations still need implementation. The service examples are illustrative. No client data or backend is included.
