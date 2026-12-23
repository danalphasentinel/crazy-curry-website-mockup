// Shared by index, about, branch and franchise.
document.documentElement.classList.add('js');

// Photo cards settle at their tilt when they scroll into view.
{
  const land = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('landed'); land.unobserve(e.target); }
  }), { threshold: .3 });
  document.querySelectorAll('[data-land]').forEach(el => land.observe(el));
}
