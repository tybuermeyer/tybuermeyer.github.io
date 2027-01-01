/* ==========================================================================
   App — renders the pages described in content.js.
   You shouldn't need to edit this file to add projects or change text.
   Routes use the hash (#/portugtal) so the site works on any static host
   and straight from your computer, with no build step.
   ========================================================================== */
(() => {
  const S = window.SITE;
  const app = document.getElementById("app");
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const href = (to) => "#/" + to;

  /* ---------- Route lookup ---------- */
  function resolve(route) {
    // The home shows every project; "video" and "work" are the same page, filtered.
    if (route === "index" || route === "") return { kind: "home", id: "index", filter: null };
    if (S.galleries[route]) return { kind: "home", id: route, filter: route };
    if (S.projects[route]) return { kind: "project", id: route, data: S.projects[route] };
    if (S.pages[route]) return { kind: "page", id: route, data: S.pages[route] };
    return null;
  }
  const currentRoute = () => decodeURIComponent(location.hash.replace(/^#\/?/, "")) || S.home;

  /* ---------- Pictures (with automatic placeholder) ---------- */
  function picture(src, { alt = "", cls = "fill", label = "" } = {}) {
    if (!src) return placeholder(label);
    return `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" data-label="${esc(label)}">`;
  }
  function placeholder(label = "") {
    return `<div class="fill ph" role="img" aria-label="${esc(label || "Image placeholder")}">${label ? `<span class="ph-label">${esc(label)}</span>` : ""}</div>`;
  }
  // Any image that fails to load becomes a grey box with a cross.
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || img.dataset.failed) return;
    img.dataset.failed = "1";
    const box = document.createElement("div");
    box.className = (img.className || "fill") + " ph";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", img.alt || "Image unavailable");
    if (img.classList.contains("lb-img")) box.style.setProperty("--ratio", img.dataset.ratio || "3 / 2");
    img.replaceWith(box);
  }, true);

  /* ---------- Header / nav ---------- */
  function renderChrome(activeNav) {
    const links = S.nav.map(n => {
      const on = n.to === activeNav;
      // Clicking an active filter (Videographer / Photographer) clears it.
      const onHome = (resolve(currentRoute()) || {}).kind === "home";
      const to = on && onHome && S.galleries[n.to] ? "index" : n.to;
      return `<a href="${href(to)}" class="${on ? "active" : ""}"${on ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`;
    }).join("");
    $("#site-nav").innerHTML = links;
    $("#mobile-links").innerHTML = links;
    const logo = $("#logo");
    logo.textContent = S.logo;
    logo.href = href(S.logoLinksTo);
    $("#footer-text").textContent = S.footer;
    const fn = $(".footer-name"); if (fn) fn.textContent = S.logo;
  }

  // Highlighted videos plus any tiles that have a video in them.
  const filmsIn = (p) => (p.modules || []).flatMap(m => m.type === "row" ? m.items : [m])
    .reduce((n, m) => n + (m.type === "video" ? 1 : m.type === "tiles" ? m.items.filter(t => t.embed || t.file).length : 0), 0);

  /* ---------- Project metadata (shown in the brutalist index) ---------- */
  function meta(p) {
    const photos = (p.modules || []).filter(m => m.type === "grid").reduce((n, m) => n + m.images.length, 0);
    const films = filmsIn(p);
    const kind = p.gallery === "video" ? "Video" : "Photo";
    const count = photos ? photos + " photos" : films ? films + (films > 1 ? " videos" : " video") : "";
    return { kind, count, year: p.year || "" };
  }

  /* ---------- Gallery: a type list (huge stacked titles, cover shown on hover) ---------- */
  function workList(ids, cls) {
    return `<ol class="${cls}">` + ids.map(id => {
      const p = S.projects[id], m = meta(p);
      return `<li><a class="work-row" href="${href(id)}">
          <span class="work-title">${esc(p.title)}</span>${p.year ? `<sup class="work-year">${esc(p.year)}</sup>` : ""}
          <span class="work-thumb" aria-hidden="true">${picture(p.cover, { label: p.title })}</span>
          <span class="visually-hidden">${esc(m.count)}</span>
        </a></li>`;
    }).join("") + `</ol>`;
  }
  function galleryView(g) {
    const ids = g.projects.filter(id => S.projects[id]);
    const years = [...new Set(ids.map(id => S.projects[id].year).filter(Boolean))].sort();
    return `
      <header class="index-head grid-12">
        <h1 class="label-strong">${esc(g.title)}</h1>
        <p class="label">${ids.length} projects</p>
        <p class="label">${esc(years.join("–"))}</p>
      </header>
      ${workList(ids, "work-list")}`;
  }

  /* ---------- Modules ---------- */
  let lightboxSet = [];   // images on the current page, for the lightbox

  const paragraphs = (t) => String(t || "").split(/\n\s*\n/).map(x => `<p>${esc(x.trim())}</p>`).join("");
  const ratioOf = (m) => {
    if (m.w && m.h) return m.w / m.h;
    const [w, h] = String(m.ratio || (m.type === "image" ? "4/5" : "16/9")).split("/").map(Number);
    return w / h;
  };
  // A published video, shown the way it looks in the Instagram feed.
  const icon = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const FEED_ICONS = `<div class="feed-icons" aria-hidden="true">${[
    "M12 20.5S3 15.3 3 9.1A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 9 2.7c0 6.2-9 11.4-9 11.4Z",
    "M20.7 20.7 19.3 16A8.8 8.8 0 1 0 16 19.3Z",
    "M17 3l3.5 3.5L17 10M20 6.500H7.500a3 3 0 0 0-3 3V12M7 21l-3.500-3.500L7 14M4 17.500h12.500a3 3 0 0 0 3-3V12",
    "M21 3.500H3l7 6.800M21 3.500 13 20.500 10 10.300M21 3.500 10 10.300",
    "M19 21l-7-6.500L5 21V3h14Z"].map(icon).join("")}</div>`;
  function feedHTML(m) {
    const p = m.post, r = ratioOf(m);
    const names = p.accounts.map(a => `<b>${esc(a)}</b>`).join(" and ");
    // The feed never shows a video taller than 3:4, so taller ones are cropped the same way.
    return `<div class="feed" style="--r:${r.toFixed(4)};--box:${Math.max(r, .75).toFixed(4)}">
      <div class="feed-head">${p.avatar ? `<img src="${esc(p.avatar)}" alt="">` : ""}<span>${names}</span></div>
      <div class="feed-media">${videoHTML(m)}</div>
      ${FEED_ICONS}
      <p class="feed-caption"><b>${esc(p.accounts[0])}</b> ${esc(p.caption)}</p>
      <p class="feed-date">${esc(p.date)}${p.url ? ` · <a href="${esc(p.url)}" target="_blank" rel="noopener">View on Instagram</a>` : ""}</p>
    </div>`;
  }
  const captionHTML = (m) => `<h2 class="project-title">${esc(m.title)}</h2><div class="project-text">${paragraphs(m.text)}</div>`;
  const isMedia = (m) => !!m && (m.type === "video" || m.type === "image");
  const isTall = (m) => isMedia(m) && ratioOf(m) < 1;

  // The real player sits underneath a full-size still. The still lets clicks through,
  // so one click starts the film with sound; the still then steps out of the way.
  // On touch screens the still only fills in until the player's own cover has loaded.
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  const PLAY = `<span class="play-button"><svg viewBox="0 0 24 24"><path d="M8 5.6v12.8a.9.9 0 0 0 1.37.77l10.4-6.4a.9.9 0 0 0 0-1.54L9.37 4.83A.9.9 0 0 0 8 5.6Z"/></svg></span>`;
  function videoHTML(m) {
    // A video file kept with the site. Nothing downloads until someone presses Play.
    if (m.file) return `<video src="${esc(m.file)}" preload="none" playsinline${m.still ? ` poster="${esc(m.still)}"` : ""} aria-label="${esc(m.label || "Video")}"></video>
      <button type="button" class="still file-play" aria-label="Play ${esc(m.label || "video")}">${m.still ? `<img class="fill" src="${esc(m.still)}" alt="" loading="lazy">` : ""}${PLAY}</button>`;
    if (!m.embed) return placeholder(m.label || "Video");
    const still = m.still
      ? `<div class="still${canHover.matches ? "" : " until-loaded"}" aria-hidden="true"><img class="fill" src="${esc(m.still)}" alt="" fetchpriority="high">${canHover.matches ? PLAY : ""}</div>` : "";
    return `<iframe src="${esc(m.embed)}" title="${esc(m.label || "Video")}" allow="autoplay; fullscreen; picture-in-picture"></iframe>${still}`;
  }
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".file-play");
    if (!btn) return;
    const v = btn.previousElementSibling;
    btn.remove();
    v.controls = true;
    v.play().catch(() => {});   // if the browser refuses, the controls are there to press
    v.focus({ preventScroll: true });
  });
  // Starting one video file pauses the others.
  document.addEventListener("play", (e) => {
    document.querySelectorAll("video").forEach(v => { if (v !== e.target) v.pause(); });
  }, true);
  document.addEventListener("load", (e) => {
    const still = e.target.nextElementSibling;
    if (e.target.tagName === "IFRAME" && still?.classList.contains("until-loaded")) setTimeout(() => still.remove(), 4000);
  }, true);
  // The page loses focus to a player the moment it is clicked or tabbed into.
  window.addEventListener("blur", () => setTimeout(() => {
    const f = document.activeElement;
    if (f && f.tagName === "IFRAME" && f.nextElementSibling?.classList.contains("still")) f.nextElementSibling.remove();
    // Hand focus back once the pointer leaves, so the next video can be noticed too.
    if (f && f.tagName === "IFRAME") f.parentElement.addEventListener("mouseleave", () => f.blur(), { once: true });
  }));

  function photoButton(img) {
    const i = lightboxSet.push(img) - 1;
    return `<button type="button" class="photo" data-lightbox="${i}" aria-label="Open photo ${i + 1}">${picture(img.src, { alt: img.alt || "" })}</button>`;
  }
  // Photos read as a rhythm: one on its own, then two pairs, then one again.
  // A wide photo on its own runs edge to edge; every row is short enough to fit the screen.
  // If that would strand a narrower photo on its own, all the photos form one box instead.
  // `rows` on a grid asks for the box directly, with that many rows.
  function photoRows(images, rowCount) {
    if (rowCount) return photoBox(images, rowCount);
    const beat = [1, 2, 2], rows = [];
    for (let i = 0, b = 0; i < images.length; b++) { const n = beat[b % 3]; rows.push(images.slice(i, i + n)); i += n; }
    if (rows.some(row => row.length === 1 && ratioOf(row[0]) < 1.6)) return photoBox(images);
    return `<div class="photos">` + rows.map(row => {
      const sum = row.reduce((n, p) => n + ratioOf(p), 0);
      if (row.length === 1 && sum >= 1.6) return `<div class="bleed" style="--r:${sum.toFixed(4)}">${photoButton(row[0])}</div>`;
      return `<div class="photo-row" style="--sum:${sum.toFixed(4)};--gaps:${row.length - 1}">`
        + row.map(p => `<div class="photo-cell${ratioOf(p) >= 1.3 ? " wide" : ""}" style="--r:${ratioOf(p).toFixed(4)}">${photoButton(p)}</div>`).join("") + `</div>`;
    }).join("") + `</div>`;
  }

  // The font tucks a few letter pairs together (ro, re, rv, ty) until they touch at
  // this size, so the first letter of each gets a little more room.
  function pageTitle(t) {
    return esc(t).replace(/r(?=[aceoqv])|t(?=y)/g, '<span class="roomy">$&</span>').replace(/\/(?!span)/g, "/<wbr>");
  }

  // One solid box: every row runs the full width, in order, with rows as even in height as possible.
  function photoBox(images, rowCount) {
    const r = images.map(ratioOf), total = r.reduce((a, b) => a + b, 0);
    const count = rowCount || Math.max(1, Math.round(total / 3.3)), ideal = total / count;
    // best[i]: the most even way to lay out the first i photos.
    const best = [{ cost: 0, cuts: [] }];
    for (let i = 1; i <= r.length; i++) {
      for (let j = 0; j < i; j++) {
        const sum = r.slice(j, i).reduce((a, b) => a + b, 0);
        const cost = best[j].cost + Math.log(sum / ideal) ** 2;
        if (!best[i] || cost < best[i].cost) best[i] = { cost, cuts: [...best[j].cuts, [j, i]] };
      }
    }
    return `<div class="photos photo-box">` + best[r.length].cuts.map(([a, b]) => `<div class="photo-row">`
      + images.slice(a, b).map(p => `<div class="photo-cell" style="--r:${ratioOf(p).toFixed(4)}">${photoButton(p)}</div>`).join("") + `</div>`).join("") + `</div>`;
  }

  function moduleHTML(m) {
    switch (m.type) {
      case "text":
        return `<div class="passage">${paragraphs(m.text)}</div>`;
      case "video": {
        const frame = m.post ? feedHTML(m) : `<div class="${isTall(m) ? "tall" : "bleed"}" style="--r:${ratioOf(m).toFixed(4)}">${videoHTML(m)}</div>`;
        if (!m.title) return frame;
        return `<section class="project grid-12 ${isTall(m) || m.post ? "is-tall" : ""}"><div class="project-media">${frame}</div><div class="project-caption">${captionHTML(m)}</div></section>`;
      }
      case "tiles":
        return `<section class="tiles">
          <h2 class="project-title">${esc(m.title || "More videos")}</h2>
          <ul>${m.items.map(t => `<li>
            <div class="tile-media" style="--r:${ratioOf(t).toFixed(4)}">${videoHTML({ ...t, label: t.title })}</div>
            <h3>${esc(t.title)}</h3>${t.text ? `<p class="dim">${esc(t.text)}</p>` : ""}</li>`).join("")}</ul>
        </section>`;
      case "image":
        // `crop` shows only part of the photo on the page; clicking still opens all of it.
        return `<div class="${isTall(m) ? "tall" : "bleed"}" style="--r:${ratioOf(m.crop ? { ratio: m.crop } : m).toFixed(4)}${m.focus ? `;--focus:${esc(m.focus)}` : ""}">${photoButton(m)}</div>`;
      case "grid":
        return photoRows(m.images, m.rows);
      case "form":
        return formHTML();
      default:
        return "";
    }
  }

  /* ---------- Project / page ---------- */
  function projectView(id, p, isProject) {
    lightboxSet = [];
    const list = (p.modules || []).flatMap(m => m.type === "row" ? m.items : [m]);
    const hasGrid = list.some(m => m.type === "grid");
    const m = isProject ? meta(p) : null;
    const rows = m ? [["Type", m.kind], ["Year", p.dates || m.year], ["Contents", m.count]].filter(r => r[1]) : [];

    // Opening screen: title, details and first text; a tall video or photo sits beside them.
    // Text that leads into a wide video next goes at the foot of that same screen.
    let intro = paragraphs(p.description).replace("<p></p>", "");
    while (list[0]?.type === "text") intro += paragraphs(list.shift().text);
    const side = isTall(list[0]) && !list[0].title ? list.shift() : null;
    const leadIn = side && list[0]?.type === "text" && isMedia(list[1]) && !isTall(list[1]) ? list.shift() : null;

    const header = `
      <header class="opener grid-12 ${side ? "has-side" : ""} ${p.tags ? "has-tags" : ""}">
        <div class="opener-title">
          <h1${p.title.length > 20 ? ` class="long"` : ""}>${pageTitle(p.title)}</h1>
          ${rows.length ? `<div class="metas">
            ${rows.map(([k, v]) => `<div class="meta"><span class="label dim">${k}</span><span class="label">${esc(v)}</span></div>`).join("")}
            ${hasGrid ? `<div class="meta"><span class="label dim">View</span><button type="button" class="seq-btn label" data-sequence aria-label="View photos as a sequence">Sequence</button></div>` : ""}
          </div>` : ""}
        </div>
        ${p.tags ? `<div class="tags label"><h2 class="dim">${esc(p.tags.title)}</h2><ul>${p.tags.items.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
        ${intro ? `<div class="intro">${intro}</div>` : ""}
        ${side ? `<div class="opener-media">${moduleHTML(side)}</div>` : ""}
        ${leadIn ? `<div class="lead-in">${paragraphs(leadIn.text)}</div>` : ""}
      </header>`;
    const modules = list.map(moduleHTML).join("");
    const stage = hasGrid ? `
      <div class="sequence" aria-label="Photo sequence">
        <div class="sq-stage"></div>
        <button type="button" class="sq-zone prev" aria-label="Previous photo"></button>
        <button type="button" class="sq-zone next" aria-label="Next photo"></button>
        <div class="sq-counter"></div>
      </div>` : "";
    return `<div class="page-body">` + header + stage + (modules ? `<div class="modules">${modules}</div>` : "") + `</div>` + (isProject ? otherProjects(id, p) : "");
  }

  function otherProjects(id, p) {
    const pool = (S.galleries[p.gallery]?.projects || []).filter(x => x !== id && S.projects[x]);
    if (!pool.length) return "";
    const pick = pool.slice().sort(() => Math.random() - .5).slice(0, 3);
    return `<section class="other-projects grid-12"><h2 class="label dim">More ${p.gallery === "video" ? "video" : "photo"} work</h2>${workList(pick, "work-list small")}</section>`;
  }

  /* ---------- Contact form ---------- */
  function formHTML() {
    return `
      <div class="module module-form">
        <form class="contact-form" novalidate>
          <div class="form-input">
            <label for="f-name">Name *</label>
            <input id="f-name" type="text" name="name" placeholder="Your Name..." autocomplete="name" required>
            <div class="form-error">This field is required</div>
          </div>
          <div class="form-input">
            <label for="f-email">Email Address *</label>
            <input id="f-email" type="email" name="email" placeholder="Your Email Address..." autocomplete="email" required>
            <div class="form-error">This field is required</div>
          </div>
          <div class="form-input">
            <label for="f-message">Message *</label>
            <textarea id="f-message" name="message" placeholder="Your Message..." required></textarea>
            <div class="form-error">This field is required</div>
          </div>
          <button type="submit" class="submit-button">Submit</button>
          <p class="form-note" hidden></p>
        </form>
      </div>`;
  }

  function wireForm(root) {
    const form = $(".contact-form", root);
    if (!form) return;
    const validate = (field) => {
      const wrap = field.closest(".form-input");
      const err = $(".form-error", wrap);
      let msg = "";
      if (!field.value.trim()) msg = "This field is required";
      else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) msg = "Please enter a valid email address";
      err.textContent = msg || err.textContent;
      wrap.classList.toggle("error", !!msg);
      return !msg;
    };
    form.querySelectorAll("input, textarea").forEach(f =>
      f.addEventListener("input", () => f.closest(".form-input").classList.contains("error") && validate(f)));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fields = [...form.querySelectorAll("input, textarea")];
      const ok = fields.map(validate).every(Boolean);
      if (!ok) return;
      const data = Object.fromEntries(new FormData(form));
      const note = $(".form-note", form);
      const { formEndpoint, email, thankYou } = S.contact;
      const done = () => { form.outerHTML = `<div class="form-sent">${esc(thankYou || "Thank you!")}</div>`; };

      if (formEndpoint) {
        const btn = $(".submit-button", form);
        btn.disabled = true;
        try {
          const res = await fetch(formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
          if (!res.ok) throw new Error(res.status);
          done();
        } catch {
          btn.disabled = false;
          note.hidden = false;
          note.textContent = "Sorry, that didn't send. Please try again in a moment.";
        }
      } else if (email) {
        const subject = encodeURIComponent("Portfolio enquiry from " + data.name);
        const body = encodeURIComponent(data.message + "\n\n— " + data.name + " (" + data.email + ")");
        location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        done();
      } else {
        note.hidden = false;
        note.textContent = "This form isn't connected yet. Add an email or form endpoint in js/content.js.";
      }
    });
  }

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  const stage = $(".lightbox-stage", lb);
  const counter = $(".counter", lb);
  let lbIndex = 0, lastFocus = null;

  function showLightbox(i) {
    lbIndex = (i + lightboxSet.length) % lightboxSet.length;
    const img = lightboxSet[lbIndex];
    const ratio = img.w && img.h ? `${img.w} / ${img.h}` : "3 / 2";
    stage.innerHTML = img.src
      ? `<img class="lb-img" src="${esc(img.src)}" alt="${esc(img.alt || "")}" data-ratio="${ratio}">`
      : `<div class="ph" style="--ratio:${ratio}"></div>`;
    counter.textContent = lightboxSet.length > 1 ? `${lbIndex + 1} / ${lightboxSet.length}` : "";
    $(".zone.prev", lb).hidden = $(".zone.next", lb).hidden = lightboxSet.length < 2;
  }
  function openLightbox(i) {
    lastFocus = document.activeElement;
    showLightbox(i);
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    $(".close", lb).focus();
  }
  function closeLightbox() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    lastFocus && lastFocus.focus();
  }
  $(".close", lb).addEventListener("click", closeLightbox);
  $(".zone.prev", lb).addEventListener("click", () => showLightbox(lbIndex - 1));
  $(".zone.next", lb).addEventListener("click", () => showLightbox(lbIndex + 1));
  document.addEventListener("keydown", (e) => {
    if (lb.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
      if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
    } else if (seq && seq.on && !document.body.classList.contains("menu-open")) {
      if (e.key === "ArrowRight") seqGo(1);
      if (e.key === "ArrowLeft") seqGo(-1);
      if (e.key === "Escape") seqMode(false);
    } else if (e.key === "Escape" && document.body.classList.contains("menu-open")) closeMenu();
  });
  // Swipe on phones
  let touchX = null;
  lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showLightbox(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- Light / dark theme ----------
     The inline script in <head> sets data-theme before first paint. */
  function syncThemeButtons() {
    const dark = document.documentElement.dataset.theme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(b => {
      b.textContent = dark ? "Light" : "Dark";
      b.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    });
  }
  document.querySelectorAll("[data-theme-toggle]").forEach(b => b.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    syncThemeButtons();
  }));
  syncThemeButtons();

  /* ---------- Mobile menu ---------- */
  const menu = $("#mobile-nav");
  const openMenu = () => { menu.classList.add("open"); menu.setAttribute("aria-hidden", "false"); document.body.classList.add("menu-open"); $(".close", menu).focus(); };
  const closeMenu = () => { menu.classList.remove("open"); menu.setAttribute("aria-hidden", "true"); document.body.classList.remove("menu-open"); };
  $("#hamburger").addEventListener("click", openMenu);
  $(".close", menu).addEventListener("click", closeMenu);
  menu.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });

  /* ---------- Back to top ---------- */
  $("#back-to-top").addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  /* ---------- Sequence view ----------
     The current photo sits in the middle of the stage (FG of its size).
     Going forward: the next photo grows out of the middle of the current one,
     while the current one grows to fill the stage and darkens into the background.
     Going back plays the same move in reverse. */
  /* Each layer is drawn at its BACKGROUND size (covering the stage) and only ever
     scaled down from there, so photos stay sharp at every frame: no upscaled,
     blurry textures. One image per layer, so there is no cross-fade ghosting.
     Timing, tuned frame by frame:
       every layer — the same gentle ease-in-out over 0.9s, no delay, no overshoot, so the
                     photo and the background start, travel and stop as one
       shade       — darkens on the same curve as the background grows */
  const SEQ = {
    box: [0.68, 0.76],        // centre photo fits inside 68% × 76% of the stage
    tiny: 0.12,               // incoming photo starts at 12% of its centre size
    dur: 900,
    delay: 0,                 // every layer moves together, as one locked unit
    // One gentle ease-in-out for every layer: a soft start that gets going quickly,
    // then a long deceleration to a firm stop. Nothing drifts or overshoots.
    out: "cubic-bezier(.55, 0, .25, 1)",
    land: "cubic-bezier(.55, 0, .25, 1)",
    in: "cubic-bezier(.55, 0, .25, 1)",
    // A photo shrinking away (going back) is quicker and accelerates out,
    // so it's gone before the background settles.
    vanish: "cubic-bezier(.55, 0, .9, .4)",
    vanishDur: 450
  };
  let seq = null;

  function seqLayer(img) {
    const el = document.createElement("div");
    el.className = "sq-layer";
    el._ratio = img && img.w && img.h ? img.w / img.h : 1.5;
    el.innerHTML = (img && img.src
      ? `<img class="sq-img" src="${esc(img.src)}" alt="${esc(img.alt || "")}" decoding="async">`
      : `<div class="sq-img ph"></div>`) + `<div class="sq-shade"></div>`;
    seqSize(el);
    return el;
  }
  // Size a layer to cover the stage; work out the scales for each state.
  function seqSize(el) {
    const W = seq.stage.clientWidth, H = seq.stage.clientHeight, r = el._ratio;
    let fw = W * SEQ.box[0], fh = fw / r;                     // centre size (contain)
    if (fh > H * SEQ.box[1]) { fh = H * SEQ.box[1]; fw = fh * r; }
    const cover = Math.max(W / fw, H / fh);                   // centre → fills stage
    const bw = fw * cover, bh = fh * cover;                   // drawn at this size
    Object.assign(el.style, { width: bw + "px", height: bh + "px", left: (W - bw) / 2 + "px", top: (H - bh) / 2 + "px" });
    const fg = 1 / cover;
    el._s = { bg: 1, fg, tiny: fg * SEQ.tiny, out: 0, gone: 1.06 };
  }
    const SHADE = { bg: 1, fg: 0, tiny: 0, out: 0, gone: 1 };
  function setLook(el, s) {
    el._state = s;
    el.style.transform = `scale(${el._s[s]})`;
    el.querySelector(".sq-shade").style.opacity = SHADE[s];
  }
  function animLook(el, from, to, { ease = SEQ.out, delay = 0, dur = SEQ.dur } = {}) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const D = reduce ? 1 : dur, d = reduce ? 0 : delay;
    const sh = el.querySelector(".sq-shade");
    const anims = [
      el.animate([{ transform: `scale(${el._s[from]})` }, { transform: `scale(${el._s[to]})` }],
        { duration: D, delay: d, easing: ease, fill: "backwards" }),
      sh.animate([{ opacity: SHADE[from] }, { opacity: SHADE[to] }],
        { duration: D, delay: d, easing: ease, fill: "backwards" })
    ];
    setLook(el, to);
    return Promise.all(anims.map(a => a.finished.catch(() => {})));
  }

  function seqFlush() {
    if (!seq) return;
    seq.stage.getAnimations({ subtree: true }).forEach(a => a.finish());
    seq.trash.forEach(el => el.remove());
    seq.trash = [];
  }
  const wrap = (i) => (i + seq.list.length) % seq.list.length;
  // Wait (briefly) for a photo to be decoded so the first frame never hitches.
  const ready = (el) => {
    const img = el.querySelector("img");
    if (!img || !img.decode) return Promise.resolve();
    return Promise.race([img.decode().catch(() => {}), new Promise(r => setTimeout(r, 400))]);
  };

  function seqStart() {
    const { stage, list } = seq;
    stage.innerHTML = "";
    seq.bg = null;
    if (list.length > 1) { seq.bg = seqLayer(list[wrap(seq.i - 1)]); setLook(seq.bg, "bg"); stage.append(seq.bg); }
    seq.fg = seqLayer(list[seq.i]); setLook(seq.fg, "fg"); stage.append(seq.fg);
    seqUpdate();
  }
  function seqUpdate() {
    seq.counter.textContent = `${seq.i + 1} / ${seq.list.length}`;
    [seq.list[wrap(seq.i + 1)], seq.list[wrap(seq.i - 2)]].forEach(img => {
      if (img && img.src) { const im = new Image(); im.src = img.src; im.decode && im.decode().catch(() => {}); }
    });
  }
  async function seqGo(dir) {
    if (!seq || seq.list.length < 2 || seq.loading) return;
    seqFlush();
    const { stage } = seq;
    const target = wrap(seq.i + dir);
    const fresh = seqLayer(seq.list[dir > 0 ? target : wrap(target - 1)]);
    seq.loading = true;
    setLook(fresh, dir > 0 ? "tiny" : "gone");
    dir > 0 ? stage.append(fresh) : stage.prepend(fresh);
    await ready(fresh);
    seq.loading = false;
    if (!fresh.isConnected) return;
    seq.i = target;
    let done;
    if (dir > 0) {
      if (seq.bg) seq.trash.push(seq.bg);
      done = Promise.all([
        animLook(seq.fg, "fg", "bg"),
        animLook(fresh, "tiny", "fg", { ease: SEQ.land, delay: SEQ.delay })
      ]);
      seq.bg = seq.fg; seq.fg = fresh;
    } else {
      seq.trash.push(seq.fg);
      done = Promise.all([
        animLook(seq.fg, "fg", "out", { ease: SEQ.vanish, dur: SEQ.vanishDur }),
        animLook(seq.bg, "bg", "fg", { ease: SEQ.land, delay: SEQ.delay }),
        animLook(fresh, "gone", "bg")
      ]);
      seq.fg = seq.bg; seq.bg = fresh;
    }
    const mine = seq;
    done.then(() => { if (seq === mine) { seq.trash.forEach(el => el.remove()); seq.trash = []; } });
    seqUpdate();
  }
  // Keep the geometry right when the window changes size.
  window.addEventListener("resize", () => {
    if (!seq || !seq.on) return;
    seqFlush();
    seq.stage.querySelectorAll(".sq-layer").forEach(el => { seqSize(el); setLook(el, el._state); });
  });
  function seqMode(on) {
    if (!seq) return;
    seq.on = on;
    seq.body.classList.toggle("is-sequence", on);
    seq.btn.setAttribute("aria-pressed", String(on));
    seq.btn.lastChild.textContent = on ? "Grid" : "Sequence";
    if (on) {
      // Fill the screen below the title: stage height = viewport minus where it starts.
      const top = seq.box.getBoundingClientRect().top + window.scrollY;
      seq.box.style.setProperty("--seq-offset", Math.round(top + 24) + "px");
      seq.i = 0; seqStart();
    } else { seqFlush(); seq.stage.innerHTML = ""; }
  }
  function wireSequence(root) {
    seq = null;
    const btn = $("[data-sequence]", root);
    if (!btn) return;
    const box = $(".sequence", root);
    seq = {
      on: false, i: 0, trash: [], btn, box,
      body: $(".page-body", root), stage: $(".sq-stage", box), counter: $(".sq-counter", box),
      list: lightboxSet.slice()
    };
    btn.addEventListener("click", () => seqMode(!seq.on));
    $(".sq-zone.prev", box).addEventListener("click", () => seqGo(-1));
    $(".sq-zone.next", box).addEventListener("click", () => seqGo(1));
    let x0 = null;
    box.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) { e.preventDefault(); seqGo(dx < 0 ? 1 : -1); }
      x0 = null;
    });
  }

  /* ---------- No widows ----------
     Binds the last two words of every paragraph, heading and title with a
     non-breaking space, so a line never ends with one word on its own. */
  const WIDOW_SEL = "p, h1, h2, h3, .title, .description, .module-text, .date, label, .form-sent";
  function fixWidows(root) {
    root.querySelectorAll(WIDOW_SEL).forEach(el => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let last = null, n;
      while ((n = walker.nextNode())) if (n.nodeValue.trim()) last = n;
      if (!last) return;
      const v = last.nodeValue, trimmed = v.replace(/\s+$/, "");
      const i = trimmed.lastIndexOf(" ");
      if (i > 0 && trimmed.trim().split(/\s+/).length > 1) last.nodeValue = trimmed.slice(0, i) + "\u00A0" + trimmed.slice(i + 1) + v.slice(trimmed.length);
    });
  }

  /* ---------- Home: a plain grid of stills ----------
     One section per type (Video, Photo). Each project is one still with its
     title, what's inside and the year written underneath. */
  const HOME_SECTIONS = [
    { id: "video", label: "Video", unit: "video" },
    { id: "work",  label: "Photo", unit: "photo" }
  ];
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  function stillOf(p) {
    const grid = (p.modules || []).find(m => m.type === "grid");
    return p.homeStill || (grid && grid.images[0] && grid.images[0].src) || p.cover || "";
  }
  function countOf(p, unit) {
    const all = (p.modules || []).flatMap(m => m.type === "row" ? m.items : [m]);
    return unit === "photo"
      ? all.reduce((n, m) => n + (m.type === "grid" ? m.images.length : m.type === "image" ? 1 : 0), 0)
      : filmsIn(p);
  }
  function homeView(filter) {
    const sections = HOME_SECTIONS.filter(s => !filter || s.id === filter).map(s => {
      const items = (S.galleries[s.id]?.projects || []).map(id => ({ id, p: S.projects[id] })).filter(x => x.p);
      if (!items.length) return "";
      const cards = items.map(({ id, p }) => {
        const n = countOf(p, s.unit);
        return `<li><a class="card" href="${href(id)}">
          <div class="card-still"${p.focus ? ` style="--focus:${esc(p.focus)}"` : ""}>${picture(stillOf(p), { alt: "", label: p.title })}</div>
          <h3 class="card-title">${esc(p.title)}</h3>
          <p class="card-meta">${[n ? plural(n, s.unit) : s.label, esc(p.year || "")].filter(Boolean).join(", ")}</p>
        </a></li>`;
      }).join("");
      // The Video and Photo pages carry their own large title, like About and Contact.
      if (filter) return `<div class="page-body"><header class="opener grid-12"><div class="opener-title">
        <h1>${pageTitle(S.galleries[s.id].heading || s.label)}</h1>
        <div class="metas"><p class="meta"><span class="label dim">Contents</span><span class="label">${plural(items.length, "project")}</span></p></div>
      </div></header><ul class="home-grid">${cards}</ul></div>`;
      return `<section class="home-section" aria-labelledby="home-${s.id}">
        <header class="home-head"><h2 id="home-${s.id}">${s.label}</h2><p>${plural(items.length, "project")}</p></header>
        <ul class="home-grid">${cards}</ul>
      </section>`;
    }).join("");
    if (filter) return sections;
    const bio = (S.bio || []).map(line => `<span>${esc(line).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, to) => `<a href="${href(to)}">${t}</a>`)}</span>`).join(" ");
    return `<div class="home"><header class="bio"><h1>${esc(S.logo)}</h1><p>${bio}</p></header>${sections}</div>`;
  }

  /* ---------- Render ---------- */
  function render() {
    const route = currentRoute();
    const r = resolve(route) || resolve(S.home);
    let html, activeNav, title;

    if (r.kind === "home") {
      html = homeView(r.filter);
      activeNav = r.filter;
      title = S.title + (r.filter ? " - " + (S.galleries[r.filter].pageTitle || S.galleries[r.filter].title) : "");
    } else {
      html = projectView(r.id, r.data, r.kind === "project");
      activeNav = r.kind === "project" ? r.data.gallery : r.id;
      // The live site only highlights the nav on gallery pages; we also
      // highlight About/Contact so visitors know where they are.
      title = S.title + " - " + r.data.title;
    }
    document.title = title;
    // The home page carries the name in its bio, so the header leaves it out.
    document.body.classList.toggle("is-home", r.kind === "home" && !r.filter);
    renderChrome(activeNav);
    app.innerHTML = html;
    fixWidows(app);

    app.querySelectorAll("[data-lightbox]").forEach(btn =>
      btn.addEventListener("click", () => openLightbox(+btn.dataset.lightbox)));
    wireForm(app);
    wireSequence(app);
    window.scrollTo(0, 0);
  }

  // Pages swap instantly: nothing on the site fades.
  function navigate() {
    if (lb.classList.contains("open")) closeLightbox();
    render();
  }
  // Home: the small name joins the menu once the very large one has scrolled away.
  const checkName = () => {
    const name = $(".bio h1");
    document.body.classList.toggle("name-gone", !!name && name.getBoundingClientRect().bottom < 60);
  };
  window.addEventListener("scroll", checkName, { passive: true });
  window.addEventListener("hashchange", () => { navigate(); checkName(); });
  navigate();
})();
