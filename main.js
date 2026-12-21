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

// Branches come from data/branches.js
const branches = window.BRANCHES || [];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const arrow = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6"/></svg>';
const mapLink = b => `https://www.google.com/maps/search/${encodeURIComponent(b.map)}`;
const photo = (b, cls = '') => `<img src="${esc(b.photo)}" width="1200" height="900"${cls} alt="Crazy Curry ${esc(b.name)}"${b.focus ? ` style="object-position:50% ${esc(b.focus)}"` : ''}>`;

// Home page: only the branches named in data-branch-teaser. Each one opens on the Branches page.
const teaser = document.querySelector('[data-branch-teaser]');
if (teaser) {
  teaser.innerHTML = teaser.dataset.branchTeaser.split(' ')
    .map(slug => branches.find(b => b.slug === slug)).filter(Boolean)
    .map(b => `<li class="branch">
      <figure>${photo(b, ' loading="lazy"')}</figure>
      <div class="branch-name"><b>${esc(b.name)}</b><span>${esc(b.city)}</span></div>
      <a href="branches.html#${esc(b.slug)}">See this branch<span class="sr">, ${esc(b.name)}</span></a>
    </li>`).join('');
}

// Branches page: pick a name, see the store. On phones the store opens under the name.
const finder = document.querySelector('[data-finder]');
if (finder) {
  const list = finder.querySelector('[data-finder-list]');
  const view = finder.querySelector('[data-finder-view]');
  const search = document.querySelector('[data-branch-search]');
  const empty = document.querySelector('[data-branch-empty]');
  const status = document.querySelector('[data-branch-status]');
  const phone = matchMedia('(max-width: 860px)');
  const panel = document.createElement('div');
  panel.className = 'finder-panel';
  panel.id = 'branch-panel';
  let picked = null;

  const rowOf = slug => list.querySelector(`[data-slug="${CSS.escape(slug)}"]`);
  const place = () => {
    const row = picked && rowOf(picked.slug);
    list.querySelectorAll('.choice').forEach(r => r.setAttribute('aria-pressed', String(r === row)));
    if (!row) panel.remove();
    else if (phone.matches) row.after(panel);
    else view.append(panel);
  };
  const pick = (branch, animate = true) => {
    const changed = branch && branch !== picked;
    picked = branch;
    if (changed) {
      panel.innerHTML = `<figure>${photo(branch, animate ? ' class="wipe"' : '')}</figure>
        <h3>${esc(branch.name)}</h3>
        <p>${esc(branch.address || branch.city)}</p>
        <div class="row"><a class="btn btn-black" href="${mapLink(branch)}" target="_blank" rel="noopener">Get directions ${arrow}<span class="sr"> to ${esc(branch.name)}</span></a></div>
        <div class="todos"><span class="todo">Opening hours: to confirm</span></div>`;
    }
    place();
  };
  const render = () => {
    const q = search.value.trim().toLowerCase();
    const area = document.querySelector('[name="area"]:checked')?.value || '';
    const shown = branches.filter(b => (!area || b.region === area) &&
      (!q || [b.name, b.city, b.address, b.region].join(' ').toLowerCase().includes(q)));
    panel.remove();
    list.innerHTML = [...new Set(shown.map(b => b.region))].map(region => {
      const items = shown.filter(b => b.region === region);
      return `<div class="finder-region"><h2>${esc(region)} <small>${items.length} ${items.length === 1 ? 'branch' : 'branches'}</small></h2>
        ${items.map(b => `<button class="choice" type="button" aria-pressed="false" aria-controls="branch-panel" data-slug="${esc(b.slug)}"><span>${esc(b.name)}</span><small>${esc(b.city)}</small></button>`).join('')}</div>`;
    }).join('');
    empty.hidden = shown.length > 0;
    status.textContent = `${shown.length} ${shown.length === 1 ? 'branch' : 'branches'} shown`;
    pick(shown.includes(picked) ? picked : shown[0] || null, false);
  };
  list.addEventListener('click', e => {
    const row = e.target.closest('.choice');
    if (!row) return;
    const branch = branches.find(b => b.slug === row.dataset.slug);
    const top = row.getBoundingClientRect().top;
    pick(phone.matches && branch === picked ? null : branch);
    // On phones, keep the tapped name where it was when the open store above it closes.
    if (phone.matches) window.scrollBy({ top: row.getBoundingClientRect().top - top, behavior: 'instant' });
  });
  search.addEventListener('input', render);
  document.querySelectorAll('[name="area"]').forEach(r => r.addEventListener('change', render));
  phone.addEventListener('change', place);
  // A link like branches.html#n-domingo opens that branch
  const fromLink = () => {
    const branch = branches.find(b => b.slug === decodeURIComponent(location.hash.slice(1)));
    if (!branch) return false;
    search.value = '';
    const all = document.querySelector('[name="area"][value=""]');
    if (all) all.checked = true;
    picked = null;
    render();
    pick(branch, false);
    (phone.matches ? rowOf(branch.slug) : finder).scrollIntoView({ behavior: 'instant', block: 'start' });
    return true;
  };
  if (!fromLink()) render();
  addEventListener('hashchange', fromLink);
}

// Pickers (franchise formats, job roles): the email subject names what you picked.
document.querySelectorAll('[data-picker]').forEach(picker => {
  const link = picker.querySelector('[data-picker-link]');
  const out = picker.querySelector('[data-picker-out]');
  const update = animate => {
    const value = picker.querySelector('input:checked')?.value;
    if (!value) return;
    const subject = picker.dataset.subject.replace('{pick}', value);
    link.href = `mailto:${picker.dataset.mail}?subject=${encodeURIComponent(subject)}`;
    out.innerHTML = `Your email subject: <b>${esc(subject)}</b>`;
    picker.querySelectorAll('[data-pick]').forEach(img => {
      img.hidden = img.dataset.pick !== value;
      img.classList.toggle('wipe', animate && !img.hidden);
    });
  };
  picker.addEventListener('change', () => update(true));
  update(false);
});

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
