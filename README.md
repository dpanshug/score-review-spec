# Score, Review, Spec

Slides for my talk **Score, Review, Spec** at AI Coding Summit Berlin.

**Live deck:** https://dpanshug.github.io/score-review-spec/

## Controls

| Key | Action |
|---|---|
| `→` / `Space` / click | next step |
| `←` | previous step |
| `O` or `Esc` | slide overview |
| `F` | fullscreen |
| `G` | jump to slide |
| `B` | black screen (pause) |
| `Shift` + `/` or `F1` | keyboard shortcuts |
| `S` | speaker view (needs the local server below) |

## Run locally

```bash
python3 -m http.server
# open http://localhost:8000
```

The deck is fully offline — reveal.js and all fonts are vendored, so there are no external requests and it works without a network.

The speaker view (`S`) needs to be served over HTTP; opening `index.html` directly from disk disables that one feature.

## Backup

`score-review-spec.pdf` is a static 23-page export of every slide, in case the browser fails on stage.

## Build

[reveal.js](https://revealjs.com) 5.2.0 (MIT), vendored in `vendor/`. No build step, no dependencies.

---

Dipanshu Gupta · [LinkedIn](https://www.linkedin.com/in/dipanshug124) · [X](https://x.com/dipanshug124)

Speaker notes are not included in this public copy.
