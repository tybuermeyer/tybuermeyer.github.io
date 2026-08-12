# How to fill out project.json

Each field, explained:

- **title** — Project name, shown on the grid and project page.
- **year** — A number, e.g. 2026.
- **medium** — Must be exactly one of: "video", "photo", or "hybrid".
  This controls which filter (Photo / Video / All) the project shows up under.
  Use "hybrid" if the project has both a video and a photo gallery.
- **category** — Free text, e.g. "Documentary", "Commercial", "Travel", "Sports".
  Shown as a small label on the project card. Make up your own categories freely.
- **role** — Your role(s), e.g. "Director, Editor" or "Cinematographer, Photographer".
- **description** — 1-2 sentences. Keep it short — this appears on the project page.
- **thumbnail** — Filename of the image used on the Work grid (must sit in this same folder).
- **hero** — Filename of the large image at the top of the project page.
  If the project is video-first, this is what shows before the video loads,
  or you can skip straight to the video (see below).
- **video** — A Vimeo or YouTube EMBED link (not the regular watch link).
  For Vimeo: https://player.vimeo.com/video/XXXXXXX
  For YouTube: https://www.youtube.com/embed/XXXXXXX
  Leave this as an empty string "" for photo-only projects.
- **gallery** — A list of image filenames (all in this same folder) shown below
  the video/hero as production stills. Leave as an empty list [] if none.
- **featured** — true or false. Featured projects appear on the homepage.

# Steps to add a new project

1. Copy this whole "_template" folder and rename the copy — use lowercase words
   separated by dashes, e.g. "spring-break-2027".
2. Drop your images (and thumbnail/hero) into that new folder.
3. Open project.json inside it and fill out the fields above.
4. Open /projects/manifest.json and add your new folder's name to the list.
5. Commit/push. The Work grid and homepage update automatically — no other
   file needs to be touched.
