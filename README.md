# Ty Buermeyer — Portfolio Website

A simple, static portfolio site. No build tools, no server, no database —
just HTML, CSS, and a little JavaScript. Everything is designed so future-you
can maintain this for years without relearning how it works.

---

## How to run it locally (to preview changes before uploading)

This site loads `config.json` and project data using `fetch()`, which most
browsers block when you just double-click an HTML file. You need a tiny local
server instead. Easiest option if you have Python installed (most computers do):

1. Open a terminal in this project folder.
2. Run: `python3 -m http.server`
3. Open `http://localhost:8000` in your browser.

No Python? VS Code's free "Live Server" extension does the same thing with one click.

---

## How to add a new project

1. Duplicate the folder `projects/_template` and rename the copy — use
   lowercase words separated by dashes, e.g. `projects/spring-break-2027`.
2. Put your images inside that new folder (thumbnail, hero, gallery stills).
3. Open `project.json` inside it and fill out the fields. Full instructions
   are in `projects/_template/HOW_TO_ADD_A_PROJECT.md`.
4. Open `projects/manifest.json` and add your new folder's name to the list.
5. Upload/commit the changes. The homepage and Work page update automatically —
   you never touch index.html or work.html for this.

## How to remove a project

1. Delete that project's folder from `/projects/`.
2. Remove its name from `projects/manifest.json`.
3. Upload/commit.

## How to change your name, bio, contact info, or socials

Open `config.json` at the top level of the project. Everything editable
lives here:

- `name`, `title` — shown in the nav and homepage
- `email`, `instagram`, `linkedin` — used across the site's contact links
- `about.bio`, `about.education`, `about.skills` — the About page
- `homepage_reel_video` — the Vimeo embed link for your homepage showreel

Save the file and re-upload it. No other file needs to change.

## How to change colors

Still in `config.json`, under `"colors"`:

```json
"colors": {
  "background": "#000000",
  "text": "#ffffff",
  "text_muted": "#8a8a8a",
  "accent": "#c1502b"
}
```

Change any hex value and the whole site updates — colors are read from this
one place and applied everywhere.

## How to change fonts

Open `assets/css/style.css`. Near the top, look for:

```css
.display { font-family: 'Bebas Neue', 'Inter', sans-serif; }
```

and the Google Fonts link in the `<head>` of each HTML page. Swap in a
different font name in both places to change it site-wide. fonts.google.com
has free fonts you can browse and copy the same way.

## How to change the navigation

Nav labels (Work / About / Contact) come from `config.json` under `"nav"`.
To add a whole new page (rare), you'd duplicate an existing HTML file like
`about.html`, change its content, and add a link to it in the `<nav>` section
of every page.

## How to replace the homepage reel

1. Upload your reel to Vimeo (free) as an unlisted or public video.
2. Copy its embed link — looks like `https://player.vimeo.com/video/123456789`.
3. Paste it into `config.json` under `"homepage_reel_video"`.

## How to deploy updates

This site is hosted on GitHub Pages directly from this repository. Any file
you upload/commit to the `main` branch goes live automatically within about
a minute — there's no separate "deploy" step.

## Where images and videos go

- Project images live inside that project's own folder under `/projects/`.
- Videos are never uploaded directly to this site — they're hosted on Vimeo
  or YouTube and just embedded via a link in `project.json`. This keeps the
  site fast and avoids GitHub's file size limits.
- An optional About page photo can go in `/assets/img/` and be referenced
  in `config.json` under `about.photo`.

---

## Project structure

```
/
├── index.html          Homepage
├── work.html            Work grid (filterable by Photo/Video)
├── project.html          Template for every individual project page
├── about.html            About page
├── contact.html          Contact page
├── config.json            Single source of truth: name, bio, colors, socials
├── /projects/
│   ├── manifest.json       List of every project folder — add new projects here
│   ├── _template/           Copy this folder to start a new project
│   └── your-project-name/
│       ├── project.json      That project's title, year, description, etc.
│       └── (your images)
├── /assets/
│   ├── css/style.css        All visual styling
│   └── js/
│       ├── site.js            Applies config.json across every page
│       └── projects.js        Loads and renders project data
└── README.md              This file
```

## Technologies used (and why)

- **Plain HTML/CSS/JS** — no framework, nothing to go out of date or need
  updating for years.
- **GitHub Pages** — free static hosting, deploys automatically on upload.
- **JSON project files** — no database, no CMS login, fully portable. You can
  move this whole folder to any other static host (Cloudflare Pages, Netlify,
  your own server) with zero rewriting.
