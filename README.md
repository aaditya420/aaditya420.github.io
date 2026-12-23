# aaditya420.github.io

Personal portfolio of Aaditya Verma: https://aaditya420.github.io/

The page is a one-minute scroll film. Scroll position is the playhead, and the play button scrolls it for you.
It is a static site with no build step and no dependencies.

| File | What it does |
| --- | --- |
| `index.html` | The scenes and all copy |
| `css/film.css` | Palette, type and the scroll-driven text effects |
| `js/cloud.js` | The WebGL particle cloud and the shapes it morphs between |
| `js/film.js` | Timeline: scenes, wipes, counters, autoplay and seeking |
| `js/actions.js` | Book (Cal.com, loaded on first use), forward, copy email |
| `share-card.jpg` | Preview image for shared links |
| `fonts/` | Anybody and Fraunces Italic, self-hosted (SIL Open Font License 1.1) |
| `Aaditya_Verma_Resume.pdf` | Downloadable resume |

To preview locally: `python3 -m http.server` and open http://localhost:8000.

To change the film, edit a `<section class="scene">` in `index.html`. `data-dur` is its length in screens,
`data-wipe` is how it cuts in, `data-shape` is what the particles form, and each `data-a="start,end"` is when
an element animates within the scene (0 to 1).

The name on the title card is real text until the particles take over, so its size and position are set in two places
that must match: `.name` in `css/film.css` and the `name` case of `place()` in `js/film.js`.

Printing, or opening the page without JavaScript, shows the `.sheet` article in `index.html`. Update it when the film's copy changes.

When a CSS or JS file changes, raise its `?v=` number in `index.html` so phones don't mix old and new files.
