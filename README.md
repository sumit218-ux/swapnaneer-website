# Swapnaneer website (concept)

Concept website for the Swapnaneer apartments in Bally, Howrah, made for the builder's review. It is not the official project page. Plain HTML, no build step.

- `index.html` and `style.css`: the page. The project details are in `const SITE={...}` near the bottom.
- `fonts/`: Philosopher for headings, Figtree for text, IBM Plex Mono inside the drawings (all open licence)
- `scene.js`: the 3D model
- `film3/`: the night flight that plays as you scroll, 241 frames packed in one file (`l.bin` wide screens, `p.bin` phones)
- `drawings/`: flat drawings, as DXF for AutoCAD and as `drawings.json` for the page
- `media/`: images and the two walkthrough videos, rendered in Blender
- `_headers`: asks search engines not to list the site

On Cloudflare Pages, leave the build command empty and set the output directory to `/`.

## Before removing the concept notice

1. Get the builder's written approval.
2. Fill in `SITE`: builder, address, full WBRERA number, WhatsApp number, possession date.
3. Replace the concept images, drawings and layout with the approved ones.
4. Remove the concept strip and footer notice, the `robots` tag in `index.html`, and the `X-Robots-Tag` line in `_headers`.

## Design rules

- Sizes, colours and spacing are the variables at the top of `style.css`. Use those, not new values.
- Gold is only for things people can press. One gold button per screen.
- Headings say what the section is. Captions over the night flight are the one place for mood.
- Motion only where it shows something: the night flight, the day and night circle, the room opening, the plan being drawn.
