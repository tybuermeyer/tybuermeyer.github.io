// site.js — loads config.json once and applies it across the page.
// This is the ONLY file that reads config.json. Edit config.json, not this file,
// to change your name, colors, socials, or nav labels.

async function loadConfig() {
  const res = await fetch('/config.json');
  return res.json();
}

function applyConfig(config) {
  const root = document.documentElement;
  root.style.setProperty('--bg', config.colors.background);
  root.style.setProperty('--text', config.colors.text);
  root.style.setProperty('--text-muted', config.colors.text_muted);
  root.style.setProperty('--accent', config.colors.accent);

  document.querySelectorAll('[data-config="name"]').forEach(el => el.textContent = config.name);
  document.querySelectorAll('[data-config="title"]').forEach(el => el.textContent = config.title);
  document.querySelectorAll('[data-config="email"]').forEach(el => {
    el.textContent = config.email;
    el.href = `mailto:${config.email}`;
  });
  document.querySelectorAll('[data-config="instagram"]').forEach(el => { el.href = config.instagram; });
  if (config.linkedin) {
    document.querySelectorAll('[data-config="linkedin"]').forEach(el => { el.href = config.linkedin; });
  }
  document.querySelectorAll('[data-config="nav-work"]').forEach(el => el.textContent = config.nav.work);
  document.querySelectorAll('[data-config="nav-about"]').forEach(el => el.textContent = config.nav.about);
  document.querySelectorAll('[data-config="nav-contact"]').forEach(el => el.textContent = config.nav.contact);

  const reel = document.querySelector('[data-config="homepage-reel"]');
  if (reel && config.homepage_reel_video) {
    reel.src = `${config.homepage_reel_video}?autoplay=1&loop=1&muted=1&background=1`;
  }
}

// Minimal scroll-reveal: fades elements in once as they enter the viewport.
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(item => observer.observe(item));
}

loadConfig().then(applyConfig).catch(err => console.error('Failed to load config.json', err));
initScrollReveal();
