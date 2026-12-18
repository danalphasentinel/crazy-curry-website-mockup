// Crazy Curry · Website V2 · small, plain JavaScript
document.documentElement.classList.add('js');

// Rolling button labels: wrap each label so CSS can roll it.
document.querySelectorAll('.roll').forEach(roll => {
  const inner = document.createElement('span');
  inner.className = 'roll-in';
  inner.textContent = roll.textContent;
  roll.textContent = '';
  roll.append(inner);
});

// Header: show the logo pill once the big hero logo has scrolled away.
const head = document.querySelector('[data-head]');
const hero = document.querySelector('[data-hero]');
if (head && hero && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    head.classList.toggle('past-hero', !entry.isIntersecting);
  }, { rootMargin: '-30% 0px 0px 0px' }).observe(hero);
}

// Phone menu
const menuBtn = document.querySelector('[data-menu-btn]');
const menu = document.querySelector('[data-menu]');
if (menuBtn && menu) {
  const setOpen = open => {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.head-nav')) setOpen(false); });
}

// Photo cards land at their tilt when they scroll into view.
const landers = document.querySelectorAll('[data-land]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('landed');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.35 });
  landers.forEach(el => io.observe(el));
} else {
  landers.forEach(el => el.classList.add('landed'));
}

// Branches: built from data/branches.js, grouped by region, with search.
const list = document.querySelector('[data-branch-list]');
const search = document.querySelector('[data-branch-search]');
const empty = document.querySelector('[data-branch-empty]');
const branches = window.BRANCHES || [];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const arrow = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6"/></svg>';

function renderBranches(query = '') {
  if (!list) return;
  const q = query.trim().toLowerCase();
  const shown = branches.filter(b => !q || [b.name, b.city, b.address, b.region].join(' ').toLowerCase().includes(q));
  const regions = [...new Set(shown.map(b => b.region))];
  list.innerHTML = regions.map(region => {
    const items = shown.filter(b => b.region === region);
    return `<div class="region">
      <h3>${esc(region)} <small>${items.length} ${items.length === 1 ? 'branch' : 'branches'}</small></h3>
      <ul class="branch-grid">${items.map(b => `
        <li class="branch">
          <figure><img src="${esc(b.photo)}" width="800" height="600" loading="lazy" alt="Crazy Curry ${esc(b.name)}"${b.focus ? ` style="object-position:50% ${esc(b.focus)}"` : ''}></figure>
          <div class="branch-name"><b>${esc(b.name)}</b><span>${esc(b.city)}</span></div>
          <a href="https://www.google.com/maps/search/${encodeURIComponent(b.map)}" target="_blank" rel="noopener">Get directions ${arrow}</a>
        </li>`).join('')}
      </ul>
    </div>`;
  }).join('');
  if (empty) empty.hidden = shown.length > 0;
}
renderBranches();
search?.addEventListener('input', () => renderBranches(search.value));

// Inigo video in a dialog
const dialog = document.querySelector('[data-video]');
const video = dialog?.querySelector('video');
document.querySelectorAll('[data-video-open]').forEach(btn => btn.addEventListener('click', () => {
  if (!dialog) return;
  dialog.showModal();
  // If the dialog was closed while the video was still loading, stop it once it starts.
  video?.play().then(() => { if (!dialog.open) video.pause(); }).catch(() => {});
}));
// Pause whenever the dialog stops being open (Esc, close button, backdrop). Watching the
// "open" attribute works even where the dialog "close" event is late or missing.
if (dialog && video) {
  new MutationObserver(() => { if (!dialog.open) video.pause(); })
    .observe(dialog, { attributes: true, attributeFilter: ['open'] });
  video.addEventListener('playing', () => { if (!dialog.open) video.pause(); });
}
dialog?.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

// Footer year
const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();
