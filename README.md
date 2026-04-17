# RoboAlign-R1 — Anonymous Project Page

A static, single-page academic homepage for the (double-blind) submission:

> **RoboAlign-R1: Distilled Multimodal Reward Alignment for Robot Video World Models**

## Structure

```
.
├── index.html          # main page
├── style.css           # all styles
├── main.js             # tabs / copy BibTeX / nav highlighting
├── .nojekyll           # tell GitHub Pages to skip Jekyll processing
└── static/
    ├── images/         # figures (png)
    ├── videos/         # SWR comparison mp4 clips
    └── pdfs/           # (reserved for paper PDF)
```

## Preview locally

```bash
python -m http.server 8000
# open http://localhost:8000/
```

## Deploy to GitHub Pages

The site is pure static HTML/CSS/JS with no build step. Just push to `main`
and enable Pages (`Settings → Pages → Deploy from a branch → main / root`).

## Anonymity

- Authors listed as `Anonymous Authors`.
- All external link buttons (Paper / arXiv / OpenReview / Code / Models) are
  `#` placeholders — update them only after de-anonymization.
- BibTeX stub cites the anonymous submission.
