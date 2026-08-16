# ORBITAL — Make Earth observable.

Cinematic multi-page SPA for a fictional Earth-observation company.  
Hash-based routing, Three.js interactive constellation, Lenis smooth scroll, GSAP ScrollTrigger reveals, search, contact forms, telemetry dashboard, spectral viewer, and more.

## Project structure

```
orbital/
├── index.html          # Shell + navigation + footer + search overlay
├── css/
│   ├── styles.css      # Full design system & component styles
│   └── fixes.css       # Overlap / mobile / a11y / canvas hardening
├── js/
│   ├── gl.js           # Three.js Earth + constellation scene
│   └── app.js          # Routing, page templates, interactions, Lenis/GSAP
└── README.md
```

## Quick start

```bash
cd orbital
python3 -m http.server 8080
# or: npx serve .
```

Open **http://localhost:8080**.

Navigate via the top menu or hash routes:

| Route              | Page              |
|--------------------|-------------------|
| `#/`               | Home              |
| `#/platform`       | Platform          |
| `#/constellation`  | Live constellation (Three.js) |
| `#/solutions`      | Solutions         |
| `#/technology`     | Technology        |
| `#/data`           | Data & API        |
| `#/missions`       | Missions          |
| `#/company`        | Company           |
| `#/insights`       | Insights          |
| `#/article/:slug`  | Article           |
| `#/contact`        | Contact           |
| `#/status`         | System status     |
| `#/security`       | Security          |
| `#/careers`        | Careers           |

## Key technical notes

- **Three.js** scene lives in `js/gl.js` and is only initialised when `#earthCanvas` is present (Constellation page). Cleaned up on route change via `destroyEarth()`.
- **Lenis** provides smooth scrolling; GSAP ScrollTrigger is synced to it.
- **Hash routing** keeps the experience a true SPA without a build step.
- All imagery is external (demo). For production, host assets locally.
- This is a design study / fictional company — no real satellites or claims.

## Browser support

Modern evergreen browsers with WebGL. Reduced-motion preferences are respected for CSS animations.

## License

Design study — free for learning and portfolio use.
'''
