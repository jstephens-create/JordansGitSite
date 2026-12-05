# Jordan Stephens — Technology, Data Systems & Engineering

**Live portfolio:** <https://jstephens-create.github.io/portfolio2.0/>

A static, GitHub Pages portfolio presenting Jordan Stephens' engineering and manufacturing background, professional profile, and selected technology work.

## Selected projects

**OKai — Incident Decision Intelligence** is presented through an interactive browser-based demonstration hosted at <https://jstephens-create.github.io/Jetinfo/>. The public demonstration uses a JavaScript interface and a synthetic incident dataset. The portfolio separately labels the conceptual analytical architecture, which maps event-log processing, validation and transformation, storage, metric calculation, interactive visualization, and decision support.

**LEVEL UP / 060 — Interactive Audiovisual Experience** celebrates i.c.stars Chicago Cycle 60 through member profiles, a collective network, and a soundtrack-synchronized timeline. The live browser-based prototype is at <https://jstephens-create.github.io/sounds-icstars/>.

**TO DESIGN — Planetary Responsibility** is an interactive single-page experience exploring design, creative strengths, career possibilities, and practical action. The live website is at <https://jstephens-create.github.io/to-design/>.

## Local development

Any static file server can preview the site. Python's built-in server is one option and is not used in production:

```bash
python -m http.server 8000
```

Open <http://127.0.0.1:8000/>. Opening `index.html` from disk does not work because browsers block script modules on `file://`.

## Technologies and deployment

The portfolio uses semantic HTML, CSS, and JavaScript ES modules, with no framework, build step, backend, or runtime dependency. GitHub Pages serves the files directly from the repository root.

## Project structure

```text
index.html                         Portfolio content and project architecture
css/site.css                       Visual system and responsive layouts
js/main.js                         Progressive enhancement entry point
js/nav.js                          Section ticker and scroll spy
js/audit.js                        Optional content audit (?audit)
assets/documents/                  Updated technical résumé
assets/img/                        Profile photograph and project screenshot
assets/img/projects/okai-demo.png  Genuine screenshot of the live OKai demo
assets/img/projects/level-up-demo.png  Genuine screenshot of the LEVEL UP experience
assets/img/projects/to-design-demo.png  Genuine screenshot of the TO DESIGN website
assets/svg/                        Static Willis Tower drawing
```
