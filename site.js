// Shared by index, about, branch and franchise.
document.documentElement.classList.add('js');

// Phone menu: opens from the header button, closes on a link, a tap outside or Esc.
{
  const bar = document.querySelector('.bar'), menuBtn = bar.querySelector('.menu-btn');
  const setMenu = open => { bar.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
  document.addEventListener('click', e => setMenu(!!e.target.closest('.menu-btn') && !bar.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && bar.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
}

// Photo cards settle at their tilt when they scroll into view.
{
  const land = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('landed'); land.unobserve(e.target); }
  }), { threshold: .3 });
  document.querySelectorAll('[data-land]').forEach(el => land.observe(el));
}
