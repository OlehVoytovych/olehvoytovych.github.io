# olehvoytovych.github.io

Proof page for Oleh Voytovych's CV: the AI systems on the CV, shown as flows, screens and chat replays.

- Static site (Astro). `npm run dev` · `npm run build` (build + page checks) · `npm run preview`
- Every figure on the page must be in `src/data/facts.mjs`, exactly once; `scripts/check-page.mjs` also scans for forbidden words and private data. The deploy fails on any finding.
- Screens use a demo company with made-up data. Chat replays are real exchanges, shortened and anonymised.
