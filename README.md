# Ty Buermeyer — Portfolio

A replica of tybuermeyer.myportfolio.com (Adobe Portfolio) as a plain HTML/CSS/JS site. No build step.

## Editing
**Everything is in `js/content.js`:** text, projects, photos, videos, nav, footer, contact settings. You don't need to touch the other files.

- **Add a project:** copy a project block in `projects`, give it a new key (that's its URL, `#/key`), then add the key to `galleries.work.projects` or `galleries.video.projects`.
- **Image:** set `src` to a URL or a local path like `images/photo.jpg`. Leave it `""` to show a grey placeholder box with a cross. A broken image also turns into the placeholder.
- **Home page crop:** `focus` picks which part of a project's picture the home page keeps, for example `"top"` or `"50% 88%"`. `homeStill` uses a different picture on the home page only.
- **Video:** set `embed` to a YouTube (`https://www.youtube.com/embed/ID`) or Vimeo (`https://player.vimeo.com/video/ID`) URL. `ratio` is `"16/9"` or `"9/16"`.
- **Cropping a photo on a page:** give an `image` a `crop` such as `"16/9"` and a `focus` such as `"50% 60%"`. Clicking it still opens the whole photo. About is the example.
- **Video file:** set `file` instead of `embed` to play a video kept in this folder, such as `assets/video/sacm/homecoming-parade.mp4`. Export at 1080p first; GitHub refuses files over 100 MB.
- **Video still:** `still` is the picture shown before someone presses Play. Leave it out and the player shows straight away.
- **Several videos in one job:** give each highlighted video a `title` and `text`, and put the rest in `{ type: "tiles", title: "...", items: [ ... ] }`. JMU SACM is the example.
- **Posted videos:** add `post: { avatar, accounts, caption, date, url }` to a video to show it the way it looks in the Instagram feed. Use it only for work that was really posted, with the real details.
- **List at the top of a project:** `tags: { title, items }`. `dates` replaces the year on the project page.
- **Page layout:** list `modules` in reading order; the page arranges itself. The title, list and description sit in three columns at the top. Wide videos run edge to edge with their title and text underneath; tall or posted videos sit on the left with their text beside them. Everything is sized to fit the screen.
- **Look:** colours, font and spacing are variables at the top of `css/styles.css`.

## Run it
- Open `index.html` in a browser, or
- `python3 -m http.server` in this folder, then go to http://localhost:8000

Deploy by dragging the folder onto Netlify, or using GitHub Pages or Vercel.

## Do this before closing the Adobe account
1. **Images** still load from Adobe's CDN. Download them into `/images` and update the paths.
2. **Videos** play through Adobe's player. Upload them to YouTube or Vimeo and replace the `adobeVideo("…")` values.
3. **Contact form:** set `contact.formEndpoint` (for example a free Formspree URL) or `contact.email`. Until one is set, the form says it isn't connected.
4. **Font:** the original uses an Adobe Fonts Franklin Gothic. This replica uses Libre Franklin from Google Fonts. If you have an Adobe Fonts kit, add its family name first in `--font`.

## Typos copied from the live site
"lense" and "Center of Multicultural Centers" are kept as they are on the live site. Fix them in `content.js`.
