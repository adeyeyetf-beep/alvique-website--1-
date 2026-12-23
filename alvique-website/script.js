const $ = s => document.querySelector(s);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');

// Theme (remembered when storage is available)
let saved; try { saved = localStorage.getItem('theme'); } catch {}
root.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
$('#theme').onclick = () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = t;
  try { localStorage.setItem('theme', t); } catch {}
};

// Mobile menu
const nav = $('#nav'), menu = $('#menu');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.closest('a')) setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Scroll progress and back-to-top
addEventListener('scroll', () => {
  const max = root.scrollHeight - innerHeight;
  $('#progress').style.width = (max ? scrollY / max * 100 : 0) + '%';
  $('#up').classList.toggle('show', scrollY > 600);
}, { passive: true });

// Layered hero cards follow the pointer
const stack = $('.stack');
if (!calm) $('.hero').addEventListener('pointermove', e => {
  stack.style.setProperty('--x', e.clientX / innerWidth - .5);
  stack.style.setProperty('--y', e.clientY / innerHeight - .5);
});

// Network background
const canvas = $('#net'), ctx = canvas.getContext('2d');
let dots = [];
function size() {
  canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
  dots = Array.from({ length: Math.min(70, canvas.width / 18 | 0) }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    dx: Math.random() - .5, dy: Math.random() - .5 }));
  draw();
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = ctx.strokeStyle = '#fff';
  dots.forEach((a, i) => {
    ctx.fillRect(a.x, a.y, 3, 3);
    dots.slice(i + 1).forEach(b => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 110) { ctx.globalAlpha = 1 - d / 110; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.globalAlpha = 1; }
    });
  });
}
function tick() {
  dots.forEach(p => {
    p.x += p.dx * .5; p.y += p.dy * .5;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  draw(); requestAnimationFrame(tick);
}
addEventListener('resize', size); size(); if (!calm) tick();

// Budget planner
const inputs = ['spend', 'cpc', 'rate'].map(id => $('#' + id));
let summary = '';
function plan() {
  const [spend, cpc, rate] = inputs.map(i => +i.value);
  inputs.forEach(i => i.parentElement.querySelector('output').textContent =
    (i.dataset.pre || '') + (+i.value).toLocaleString('en-US') + (i.dataset.suf || ''));
  const visits = Math.round(spend / cpc), leads = Math.round(visits * rate / 100);
  $('#visits').textContent = visits.toLocaleString('en-US');
  $('#leads').textContent = leads.toLocaleString('en-US');
  $('#cpl').textContent = leads ? '$' + (spend / leads).toFixed(2) : 'n/a';
  summary = `My plan: $${spend} per month, $${cpc} per click, ${rate}% enquiry rate (about ${leads} leads).`;
}
inputs.forEach(i => i.oninput = plan); plan();
$('#use').onclick = () => {
  const box = $('[name=message]');
  box.value = summary; $('#contact').scrollIntoView(); box.focus({ preventScroll: true });
};

// Contact form
const form = $('#form'), status = $('#status');
form.onsubmit = async e => {
  e.preventDefault();
  const button = form.querySelector('button');
  button.disabled = true; status.textContent = 'Sending…';
  try {
    const res = await fetch('https://formsubmit.co/ajax/alvique@gmail.com', {
      method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
    const data = await res.json();
    if (!res.ok || String(data.success) !== 'true') throw new Error();
    form.reset(); status.textContent = 'Enquiry sent. We will reply by email.';
  } catch {
    status.innerHTML = 'Your enquiry was not sent. <a href="mailto:alvique@gmail.com">Email alvique@gmail.com</a> instead.';
  }
  button.disabled = false;
};
$('#year').textContent = new Date().getFullYear();
