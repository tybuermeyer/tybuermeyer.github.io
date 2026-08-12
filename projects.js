// projects.js — reads /projects/manifest.json, fetches each project.json,
// and renders them as cards. Both index.html (featured only) and work.html
// (full grid with filtering) use these same functions.

async function loadAllProjects() {
  const manifestRes = await fetch('/projects/manifest.json');
  const slugs = await manifestRes.json();

  const projects = await Promise.all(slugs.map(async (slug) => {
    const res = await fetch(`/projects/${slug}/project.json`);
    const data = await res.json();
    return { slug, ...data };
  }));

  // Newest first.
  return projects.sort((a, b) => b.year - a.year);
}

function projectCardHTML(project) {
  return `
    <a href="/project.html?slug=${project.slug}" class="project-card" data-medium="${project.medium}">
      <div class="project-card-thumb">
        <img src="/projects/${project.slug}/${project.thumbnail}" alt="${project.title}" loading="lazy">
      </div>
      <div class="project-card-meta">
        <span class="project-card-title">${project.title}</span>
        <span class="project-card-sub mono">${project.year} · ${project.category}</span>
      </div>
    </a>
  `;
}

function renderGrid(container, projects) {
  container.innerHTML = projects.map(projectCardHTML).join('');
}

// Used on the homepage: only projects marked "featured": true.
async function renderFeaturedGrid() {
  const el = document.getElementById('featured-grid');
  if (!el) return;
  const projects = await loadAllProjects();
  renderGrid(el, projects.filter(p => p.featured));
}

// Used on project.html: reads ?slug= from the URL and renders that one project.
async function renderProjectPage() {
  const container = document.getElementById('project-page');
  if (!container) return;

  const slug = new URLSearchParams(window.location.search).get('slug');
  if (!slug) {
    container.innerHTML = '<p>Project not found.</p>';
    return;
  }

  const res = await fetch(`/projects/${slug}/project.json`);
  if (!res.ok) {
    container.innerHTML = '<p>Project not found.</p>';
    return;
  }
  const project = await res.json();

  document.title = `${project.title} — Ty Buermeyer`;

  const heroHTML = project.video
    ? `<iframe src="${project.video}" allow="autoplay; fullscreen" allowfullscreen title="${project.title}"></iframe>`
    : `<img src="/projects/${slug}/${project.hero}" alt="${project.title}">`;

  const galleryHTML = (project.gallery || [])
    .map(img => `<img src="/projects/${slug}/${img}" alt="${project.title} still" loading="lazy">`)
    .join('');

  container.innerHTML = `
    <div class="project-hero">${heroHTML}</div>
    <div class="wrap">
      <a href="/work.html" class="back-link">&larr; Back to work</a>
      <div class="project-header">
        <h1 class="display">${project.title}</h1>
        <div class="meta mono">
          <span>${project.year}</span>
          <span>${project.category}</span>
        </div>
      </div>
      <div class="project-body">
        <p>${project.description}</p>
        <p class="project-role">${project.role}</p>
      </div>
      ${galleryHTML ? `<div class="project-gallery">${galleryHTML}</div>` : ''}
    </div>
  `;
}

async function renderWorkGrid() {
  const el = document.getElementById('work-grid');
  if (!el) return;
  const projects = await loadAllProjects();
  renderGrid(el, projects);

  const pills = document.querySelectorAll('.filter-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;
      const cards = el.querySelectorAll('.project-card');
      cards.forEach(card => {
        const medium = card.dataset.medium;
        const show = filter === 'all' || medium === filter || medium === 'hybrid';
        card.style.display = show ? '' : 'none';
      });
    });
  });
}
