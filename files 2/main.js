// Mobile menu
const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Highlight active nav link on scroll
const sections = ['home', 'product', 'about', 'contact'].map(id => document.getElementById(id));
const navAnchors = links.querySelectorAll('a');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  let current = 'home';
  sections.forEach(s => { if (s.offsetTop <= y) current = s.id; });
  navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
});

// Contact form (Formspree)
const form = document.getElementById('contactForm');
const ok = document.getElementById('formSuccess');
const err = document.getElementById('formError');
form.addEventListener('submit', async e => {
  e.preventDefault();
  ok.hidden = err.hidden = true;
  let valid = true;
  form.querySelectorAll('[required]').forEach(f => {
    const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle('invalid', bad);
    if (bad) valid = false;
  });
  if (!valid) { err.hidden = false; return; }
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (res.ok) { ok.hidden = false; form.reset(); } else { err.hidden = false; }
  } catch { err.hidden = false; }
});
