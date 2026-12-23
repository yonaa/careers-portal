# Kalandra careers

Clickable demo (POC) for PT Kalandra Pangan Distribusi, a fictional B2B food-service distributor. Demo data only: company, people and records are invented.

- Live demo: https://claude.ai/artifact/GaQKzr4jZVriZGLFttZiLQ
- Single self-contained page: `index.html` (vanilla JS, no backend, data in localStorage)
- Source: `src/` (head + CSS, embedded fonts, data library, app); `./build.sh` concatenates it into `index.html`
- Test: `node smoke.js` (jsdom integration smoke test; needs `jsdom` resolvable, path set at the top of the file)
- English by default, Bahasa Indonesia toggle; dark and light; mobile layout below 700px

## Spacing

Comfort or Compact, in the same menu as the theme. Compact is the default with a mouse on a wide window; touch screens start on Comfort and phones always use it. Customer, applicant and vendor pages always use Comfort. Test: `node smoke-density.js`.
