(() => {
 const menu = document.querySelector('.cc-menu');
 const nav = document.querySelector('#nav-links');
 if (!menu || !nav) return;
 const mobile = window.matchMedia('(max-width: 900px)');
 function reset() { menu.hidden = !mobile.matches; nav.hidden = mobile.matches; menu.setAttribute('aria-expanded', 'false'); }
 reset(); mobile.addEventListener('change', reset);
 menu.addEventListener('click', () => { nav.hidden = !nav.hidden; menu.setAttribute('aria-expanded', String(!nav.hidden)); });
 document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) { reset(); menu.focus(); }
 });
})();
